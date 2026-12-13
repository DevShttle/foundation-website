"use client";
import React from "react";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Upload, CheckCircle2, Send } from "lucide-react";
import { submitWebsiteForm } from "@/lib/website-forms";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Name is required." }),
  email: z.string().email({ message: "Enter a valid email address." }),
  phone: z.string().trim().regex(/^[+0-9()\-\s]{10,20}$/, { message: "Enter a valid phone number." }),
  institution: z.string().min(2, { message: "Institution is required." }),
  course: z.string().min(2, { message: "Course details are required." }),
  year: z.string().min(1, { message: "Year or semester is required." }),
  internshipArea: z.string().min(2, { message: "Please specify the internship area." }),
  duration: z.string().min(1, { message: "Duration is required." }),
  startDate: z.string().min(1, { message: "Start date is required." }),
  statement: z.string().min(10, { message: "Please write a short statement of interest." }),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must consent to the privacy policy.",
  }),
});

export default function InternshipPage() {
  const [files, setFiles] = React.useState<{ resume?: File; auth?: File; portfolio?: File }>({});
  const [submission, setSubmission] = React.useState<{ state: "idle" | "sending" | "success" | "error"; message: string }>({ state: "idle", message: "" });

  const handleFileChange = (key: "resume" | "auth" | "portfolio", e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFiles((prev) => ({ ...prev, [key]: e.target.files![0] }));
    }
  };

  const removeFile = (key: "resume" | "auth" | "portfolio", e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFiles((prev) => ({ ...prev, [key]: undefined }));
  };

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      institution: "",
      course: "",
      year: "",
      internshipArea: "",
      duration: "",
      startDate: "",
      statement: "",
      consent: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!files.resume || !files.auth) {
      setSubmission({ state: "error", message: "Please attach both your resume and authorization letter." });
      return;
    }

    const selectedFiles = [files.resume, files.auth, files.portfolio].filter((file): file is File => Boolean(file));
    if (selectedFiles.some((file) => file.size > 3 * 1024 * 1024) || selectedFiles.reduce((total, file) => total + file.size, 0) > 4 * 1024 * 1024) {
      setSubmission({ state: "error", message: "Each file must be 3 MB or smaller and all attachments together must be 4 MB or smaller." });
      return;
    }

    setSubmission({ state: "sending", message: "Sending your internship application…" });
    try {
      const result = await submitWebsiteForm("internship", values, [
        { field: "resume", file: files.resume },
        { field: "authorization", file: files.auth },
        ...(files.portfolio ? [{ field: "portfolio", file: files.portfolio }] : []),
      ]);
      setSubmission({ state: "success", message: result.message });
      setFiles({});
      form.reset();
    } catch (error) {
      setSubmission({ state: "error", message: error instanceof Error ? error.message : "We could not send your application." });
    }
  }

  return (
    <div className="bg-[#f2eee4] min-h-screen pb-12 lg:pb-16">
      {/* Hero */}
      <section className="bg-brand-green text-white py-12 lg:py-16 relative overflow-hidden">
        <Image src="/images/headers/header-join-us.png" alt="Internship" fill className="object-cover z-0 opacity-20 mix-blend-luminosity" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gold/10 rounded-l-[200px] pointer-events-none z-0" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold mb-6 border-b border-brand-gold/30 pb-2">
            Join Us
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl mb-6">
            Internship Application
          </h1>
          <p className="text-lg text-brand-sage max-w-2xl mx-auto">
            Gain real-world experience while contributing to meaningful community development in Kishanganj.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-16 max-w-4xl">
        <div className="bg-white p-8 lg:p-12 rounded-xl shadow-sm border border-brand-sage/50">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

              {submission.state !== "idle" && (
                <p role={submission.state === "error" ? "alert" : "status"} className={`rounded-lg p-4 text-sm font-medium ${submission.state === "error" ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}`}>
                  {submission.state === "success" ? `${submission.message} We will contact you after reviewing your application.` : submission.message}
                </p>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wider font-bold text-brand-green">Full Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your full name" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wider font-bold text-brand-green">Email Address *</FormLabel>
                      <FormControl>
                        <Input type="email" autoComplete="email" placeholder="Enter your email address" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wider font-bold text-brand-green">Mobile / WhatsApp *</FormLabel>
                      <FormControl>
                        <Input type="tel" inputMode="tel" autoComplete="tel" placeholder="Enter your phone number" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="institution"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wider font-bold text-brand-green">Institution *</FormLabel>
                      <FormControl>
                        <Input placeholder="College or University" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="course"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wider font-bold text-brand-green">Course / Degree *</FormLabel>
                      <FormControl>
                        <Input placeholder="E.g. B.A. Sociology" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="year"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wider font-bold text-brand-green">Year or Semester *</FormLabel>
                      <FormControl>
                        <Input placeholder="E.g. 3rd Year" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="internshipArea"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs uppercase tracking-wider font-bold text-brand-green">Internship Area *</FormLabel>
                      <FormControl>
                        <Input placeholder="E.g. Education, Data Entry, Media" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="duration"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider font-bold text-brand-green">Duration *</FormLabel>
                        <FormControl>
                          <Input placeholder="E.g. 3 Months" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="startDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-wider font-bold text-brand-green">Start Date *</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              {/* File Uploads (Interactive UI) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                {/* Resume / CV */}
                <label htmlFor="resume-upload" className="border-2 border-dashed border-brand-sage hover:border-brand-green rounded-xl p-6 flex flex-col items-center justify-center text-center bg-brand-ivory/50 hover:bg-brand-sage/20 transition-all cursor-pointer relative group">
                  {files.resume ? (
                    <>
                      <CheckCircle2 size={26} className="text-emerald-600 mb-2" />
                      <span className="text-xs font-bold text-brand-green block mb-1 truncate max-w-[180px]">{files.resume.name}</span>
                      <span className="text-[10px] text-gray-500 mb-2">{(files.resume.size / (1024 * 1024)).toFixed(2)} MB</span>
                      <button onClick={(e) => removeFile("resume", e)} className="text-[10px] text-red-500 underline font-semibold hover:text-red-700">Remove file</button>
                    </>
                  ) : (
                    <>
                      <Upload size={24} className="text-brand-clay mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold text-brand-green block mb-1">Resume / CV *</span>
                      <span className="text-xs text-gray-500">PDF or DOC, max 3 MB</span>
                    </>
                  )}
                  <input id="resume-upload" type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => handleFileChange("resume", e)} />
                </label>

                {/* Authorization Letter */}
                <label htmlFor="auth-upload" className="border-2 border-dashed border-brand-sage hover:border-brand-green rounded-xl p-6 flex flex-col items-center justify-center text-center bg-brand-ivory/50 hover:bg-brand-sage/20 transition-all cursor-pointer relative group">
                  {files.auth ? (
                    <>
                      <CheckCircle2 size={26} className="text-emerald-600 mb-2" />
                      <span className="text-xs font-bold text-brand-green block mb-1 truncate max-w-[180px]">{files.auth.name}</span>
                      <span className="text-[10px] text-gray-500 mb-2">{(files.auth.size / (1024 * 1024)).toFixed(2)} MB</span>
                      <button onClick={(e) => removeFile("auth", e)} className="text-[10px] text-red-500 underline font-semibold hover:text-red-700">Remove file</button>
                    </>
                  ) : (
                    <>
                      <Upload size={24} className="text-brand-clay mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold text-brand-green block mb-1">Authorization Letter *</span>
                      <span className="text-xs text-gray-500">From institution, max 3 MB</span>
                    </>
                  )}
                  <input id="auth-upload" type="file" accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" className="hidden" onChange={(e) => handleFileChange("auth", e)} />
                </label>

                {/* Portfolio */}
                <label htmlFor="portfolio-upload" className="border-2 border-dashed border-brand-sage hover:border-brand-green rounded-xl p-6 flex flex-col items-center justify-center text-center bg-brand-ivory/50 hover:bg-brand-sage/20 transition-all cursor-pointer relative group">
                  {files.portfolio ? (
                    <>
                      <CheckCircle2 size={26} className="text-emerald-600 mb-2" />
                      <span className="text-xs font-bold text-brand-green block mb-1 truncate max-w-[180px]">{files.portfolio.name}</span>
                      <span className="text-[10px] text-gray-500 mb-2">{(files.portfolio.size / (1024 * 1024)).toFixed(2)} MB</span>
                      <button onClick={(e) => removeFile("portfolio", e)} className="text-[10px] text-red-500 underline font-semibold hover:text-red-700">Remove file</button>
                    </>
                  ) : (
                    <>
                      <Upload size={24} className="text-brand-clay mb-2 group-hover:scale-110 transition-transform" />
                      <span className="text-xs font-bold text-brand-green block mb-1">Portfolio (Optional)</span>
                      <span className="text-xs text-gray-500">PDF, DOC or ZIP, max 3 MB</span>
                    </>
                  )}
                  <input id="portfolio-upload" type="file" accept=".pdf,.zip,.doc,.docx" className="hidden" onChange={(e) => handleFileChange("portfolio", e)} />
                </label>
              </div>

              <FormField
                control={form.control}
                name="statement"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-xs uppercase tracking-wider font-bold text-brand-green">Statement of Interest *</FormLabel>
                    <FormControl>
                      <textarea
                        {...field}
                        className="flex min-h-[120px] w-full rounded-md border border-brand-sage bg-brand-ivory px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
                        placeholder="Why do you want to intern with Islah Foundation and what do you hope to achieve?"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="consent"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-brand-sage p-4 bg-brand-ivory/50">
                    <FormControl>
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={field.onChange}
                        className="accent-brand-green w-4 h-4 mt-0.5"
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel className="text-sm font-medium text-brand-charcoal">
                        Consent & Privacy Policy
                      </FormLabel>
                      <FormDescription className="text-xs text-gray-500">
                        I agree that the information provided is accurate and consent to Islah Foundation processing my data for the purpose of this application.
                      </FormDescription>
                    </div>
                  </FormItem>
                )}
              />

              <p className="text-sm text-gray-500">Attachments may total up to 4 MB.</p>

              <Button type="submit" disabled={submission.state === "sending"} className="bg-brand-green hover:bg-[#083F33] text-white rounded font-bold uppercase tracking-widest text-xs py-6 px-8 flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60">
                <Send size={16} aria-hidden="true" /> {submission.state === "sending" ? "Submitting…" : "Submit Application"}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
