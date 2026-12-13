export type WebsiteFormType =
  | "contact"
  | "grievance"
  | "partner"
  | "volunteer"
  | "internship"
  | "donationReceipt"
  | "newsletter";

export interface WebsiteFormResult {
  ok: true;
  message: string;
  reference?: string;
}

export interface WebsiteFormFile {
  field: string;
  file: File;
}

export async function submitWebsiteForm(
  type: WebsiteFormType,
  payload: Record<string, unknown>,
  files: WebsiteFormFile[] = [],
): Promise<WebsiteFormResult> {
  const body = new FormData();
  body.set("type", type);
  body.set("payload", JSON.stringify(payload));

  for (const attachment of files) {
    body.append(attachment.field, attachment.file, attachment.file.name);
  }

  const response = await fetch("/api/forms", {
    method: "POST",
    body,
    headers: { Accept: "application/json" },
  });

  const result = (await response.json().catch(() => null)) as
    | WebsiteFormResult
    | { message?: string }
    | null;

  if (!response.ok || !result || !("ok" in result) || result.ok !== true) {
    throw new Error(
      result && "message" in result && result.message
        ? result.message
        : "We could not send your submission. Please try again.",
    );
  }

  return result;
}
