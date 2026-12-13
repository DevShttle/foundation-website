import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const phoneSchema = z.string().trim().min(7).max(30);
const optionalShortText = z.string().trim().max(300).optional().default("");

const schemas = {
  contact: z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(320),
    phone: optionalShortText,
    subject: z.string().trim().min(2).max(150),
    message: z.string().trim().min(10).max(5000),
    consent: z.literal(true),
  }),
  grievance: z.object({
    name: optionalShortText,
    contactDetails: optionalShortText,
    relationship: z.string().trim().min(2).max(150),
    category: z.string().trim().min(2).max(150),
    description: z.string().trim().min(20).max(10000),
    incidentDate: optionalShortText,
    responseMethod: optionalShortText,
    consent: z.literal(true),
  }),
  partner: z.object({
    organizationName: z.string().trim().min(2).max(200),
    contactPerson: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(320),
    phone: phoneSchema,
    partnershipType: z.string().trim().min(2).max(200),
    proposal: z.string().trim().min(20).max(5000),
  }),
  volunteer: z.object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(320),
    phone: phoneSchema,
    areasOfInterest: z.string().trim().min(2).max(300),
    availability: z.string().trim().min(2).max(300),
    message: z.string().trim().max(2000).optional().default(""),
  }),
  internship: z.object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(320),
    phone: phoneSchema,
    institution: z.string().trim().min(2).max(200),
    course: z.string().trim().min(2).max(200),
    year: z.string().trim().min(1).max(100),
    internshipArea: z.string().trim().min(2).max(200),
    duration: z.string().trim().min(1).max(100),
    startDate: z.string().trim().min(1).max(40),
    statement: z.string().trim().min(10).max(5000),
    consent: z.literal(true),
  }),
  donationReceipt: z.object({
    donorName: z.string().trim().min(2).max(100),
    donorEmail: z.string().trim().email().max(320),
    donorPhone: phoneSchema,
    donorReference: optionalShortText,
    paymentMode: z.enum(["upi", "neft", "cheque"]),
    amount: z.number().int().positive().max(100000000),
  }),
  newsletter: z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(320),
    consent: z.literal(true),
  }),
} as const;

type FormType = keyof typeof schemas;
type Submission = Record<string, string | number | boolean>;

const formDetails: Record<Exclude<FormType, "newsletter">, { title: string; subject: string; replyField?: string }> = {
  contact: { title: "Contact message", subject: "Website contact message", replyField: "email" },
  grievance: { title: "Confidential grievance", subject: "Confidential website grievance", replyField: "contactDetails" },
  partner: { title: "Partnership inquiry", subject: "Website partnership inquiry", replyField: "email" },
  volunteer: { title: "Volunteer application", subject: "Website volunteer application", replyField: "email" },
  internship: { title: "Internship application", subject: "Website internship application", replyField: "email" },
  donationReceipt: { title: "Donation receipt request", subject: "Website donation receipt request", replyField: "donorEmail" },
};

const labels: Record<string, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone / WhatsApp",
  subject: "Subject",
  message: "Message",
  consent: "Consent confirmed",
  contactDetails: "Contact details",
  relationship: "Relationship to the Foundation",
  category: "Category",
  description: "Detailed description",
  incidentDate: "Incident date",
  responseMethod: "Preferred response method",
  organizationName: "Organization",
  contactPerson: "Contact person",
  partnershipType: "Partnership type",
  proposal: "Proposal",
  fullName: "Full name",
  areasOfInterest: "Areas of interest",
  availability: "Availability",
  institution: "Institution",
  course: "Course / degree",
  year: "Year / semester",
  internshipArea: "Internship area",
  duration: "Duration",
  startDate: "Preferred start date",
  statement: "Statement of interest",
  donorName: "Donor name",
  donorEmail: "Donor email",
  donorPhone: "Donor phone / WhatsApp",
  donorReference: "Transaction ID / UTR",
  paymentMode: "Payment method",
  amount: "Amount (INR)",
};

const allowedFileFields: Partial<Record<FormType, string[]>> = {
  grievance: ["supportingFile"],
  internship: ["resume", "authorization", "portfolio"],
};

const allowedExtensions = new Set(["pdf", "jpg", "jpeg", "png", "doc", "docx", "zip"]);
const maxFileBytes = 3 * 1024 * 1024;
const maxTotalFileBytes = 4 * 1024 * 1024;
const rateWindowMs = 15 * 60 * 1000;
const maxRequestsPerWindow = 8;

type RateEntry = { count: number; resetAt: number };
const globalForForms = globalThis as typeof globalThis & { islahFormRateLimits?: Map<string, RateEntry> };
const rateLimits = globalForForms.islahFormRateLimits ?? new Map<string, RateEntry>();
globalForForms.islahFormRateLimits = rateLimits;

function jsonError(message: string, status: number) {
  return NextResponse.json({ ok: false, message }, { status });
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    return new URL(origin).host === request.headers.get("host");
  } catch {
    return false;
  }
}

function isRateLimited(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const key = forwardedFor || request.headers.get("x-real-ip") || "unknown";
  const now = Date.now();
  const current = rateLimits.get(key);

  if (!current || current.resetAt <= now) {
    rateLimits.set(key, { count: 1, resetAt: now + rateWindowMs });
    return false;
  }

  current.count += 1;
  return current.count > maxRequestsPerWindow;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function displayValue(value: string | number | boolean) {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (value === "") return "Not provided";
  return String(value);
}

function submissionText(title: string, reference: string, data: Submission) {
  const rows = Object.entries(data).map(([key, value]) => `${labels[key] ?? key}: ${displayValue(value)}`);
  return [`${title} received through islahfoundation.in`, `Reference: ${reference}`, "", ...rows].join("\n");
}

function submissionHtml(title: string, reference: string, data: Submission) {
  const rows = Object.entries(data)
    .map(([key, value]) => {
      const safeValue = escapeHtml(displayValue(value)).replaceAll("\n", "<br />");
      return `<tr><th style="padding:10px;text-align:left;vertical-align:top;border-bottom:1px solid #e5e7eb">${escapeHtml(labels[key] ?? key)}</th><td style="padding:10px;border-bottom:1px solid #e5e7eb">${safeValue}</td></tr>`;
    })
    .join("");

  return `<div style="font-family:Arial,sans-serif;color:#24332f"><h2>${escapeHtml(title)}</h2><p><strong>Reference:</strong> ${escapeHtml(reference)}</p><table style="width:100%;border-collapse:collapse">${rows}</table><p style="margin-top:20px;color:#667085">Submitted through islahfoundation.in</p></div>`;
}

async function addNewsletterContact(apiKey: string, data: z.infer<typeof schemas.newsletter>) {
  const [firstName, ...lastNameParts] = data.name.split(/\s+/);
  const segmentId = process.env.RESEND_NEWSLETTER_SEGMENT_ID?.trim();
  const body: Record<string, unknown> = {
    email: data.email,
    first_name: firstName,
    last_name: lastNameParts.join(" "),
    unsubscribed: false,
  };

  if (segmentId) body.segments = [{ id: segmentId }];

  const response = await fetch("https://api.resend.com/contacts", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (response.ok || response.status === 409) return;
  throw new Error("newsletter_delivery_failed");
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) return jsonError("This submission origin is not allowed.", 403);
  if (isRateLimited(request)) return jsonError("Too many submissions. Please wait a few minutes and try again.", 429);

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return jsonError("Online submission is temporarily unavailable. Please email islahfoundation.ngo@gmail.com.", 503);
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonError("The submitted form could not be read.", 400);
  }

  const typeValue = formData.get("type");
  if (typeof typeValue !== "string" || !(typeValue in schemas)) {
    return jsonError("Unknown form type.", 400);
  }
  const type = typeValue as FormType;

  const payloadValue = formData.get("payload");
  if (typeof payloadValue !== "string" || payloadValue.length > 20000) {
    return jsonError("The submitted form is invalid.", 400);
  }

  let rawPayload: unknown;
  try {
    rawPayload = JSON.parse(payloadValue);
  } catch {
    return jsonError("The submitted form is invalid.", 400);
  }

  const parsed = schemas[type].safeParse(rawPayload);
  if (!parsed.success) {
    return jsonError("Please review the form fields and try again.", 400);
  }

  if (type === "newsletter") {
    try {
      await addNewsletterContact(apiKey, parsed.data as z.infer<typeof schemas.newsletter>);
      return NextResponse.json({ ok: true, message: "You are subscribed to Foundation updates." });
    } catch {
      return jsonError("We could not save your subscription. Please try again or email us.", 502);
    }
  }

  const permittedFields = allowedFileFields[type] ?? [];
  const attachments: Array<{ filename: string; content: string }> = [];
  let totalFileBytes = 0;

  for (const [field, value] of formData.entries()) {
    if (!(value instanceof File)) continue;
    if (!permittedFields.includes(field)) return jsonError("This form contains an unsupported attachment.", 400);
    if (!value.name || value.size === 0) continue;

    const extension = value.name.split(".").pop()?.toLowerCase() ?? "";
    totalFileBytes += value.size;
    if (!allowedExtensions.has(extension) || value.size > maxFileBytes || totalFileBytes > maxTotalFileBytes) {
      return jsonError("Attachments must use an allowed format and total no more than 4 MB.", 400);
    }

    attachments.push({
      filename: value.name.replace(/[^a-zA-Z0-9._ -]/g, "_"),
      content: Buffer.from(await value.arrayBuffer()).toString("base64"),
    });
  }

  if (type === "internship") {
    const submittedFields = new Set(
      [...formData.entries()].filter((entry): entry is [string, File] => entry[1] instanceof File && entry[1].size > 0).map(([field]) => field),
    );
    if (!submittedFields.has("resume") || !submittedFields.has("authorization")) {
      return jsonError("Please attach both your resume and authorization letter.", 400);
    }
  }

  const from = process.env.FORM_FROM_EMAIL?.trim();
  const to = process.env.FORM_TO_EMAIL?.trim() || "islahfoundation.ngo@gmail.com";
  if (!from) {
    return jsonError("Online submission is temporarily unavailable. Please email islahfoundation.ngo@gmail.com.", 503);
  }

  const referencePrefix = type === "grievance" ? "GRV" : "WEB";
  const reference = `${referencePrefix}-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${randomUUID().slice(0, 8).toUpperCase()}`;
  const details = formDetails[type];
  const submission = parsed.data as Submission;
  const possibleReplyTo = details.replyField ? submission[details.replyField] : undefined;
  const replyTo = typeof possibleReplyTo === "string" && z.string().email().safeParse(possibleReplyTo).success
    ? possibleReplyTo
    : undefined;

  const emailPayload: Record<string, unknown> = {
    from,
    to: [to],
    subject: `${details.subject} — ${reference}`,
    text: submissionText(details.title, reference, submission),
    html: submissionHtml(details.title, reference, submission),
    attachments,
    tags: [{ name: "form_type", value: type }],
  };
  if (replyTo) emailPayload.reply_to = replyTo;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": reference,
      },
      body: JSON.stringify(emailPayload),
      cache: "no-store",
    });

    if (!response.ok) {
      return jsonError("We could not deliver your submission. Please try again or email islahfoundation.ngo@gmail.com.", 502);
    }

    return NextResponse.json({
      ok: true,
      message: "Your submission was delivered to Islah Foundation.",
      reference,
    });
  } catch {
    return jsonError("We could not deliver your submission. Please try again or email islahfoundation.ngo@gmail.com.", 502);
  }
}
