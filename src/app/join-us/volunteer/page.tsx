"use client";
import React, { useState } from "react";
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
import { BookOpen, CheckCircle2, Laptop, MessageCircle, Send, Users } from "lucide-react";
import { submitWebsiteForm } from "@/lib/website-forms";

const formSchema = z.object({
  fullName: z.string().trim().min(2, { message: "Name must be at least 2 characters." }).max(100),
  email: z.string().trim().email({ message: "Enter a valid email address." }),
  phone: z.string().trim().regex(/^[+0-9()\-\s]{10,20}$/, { message: "Enter a valid phone number." }),
  areasOfInterest: z.string().trim().min(2, { message: "Please specify your areas of interest." }).max(150),
  availability: z.string().trim().min(2, { message: "Please tell us when you are available." }).max(150),
  message: z.string().trim().max(1000, { message: "Message must be 1,000 characters or fewer." }).optional(),
});

export default function VolunteerPage() {
  const [submission, setSubmission] = useState<{ state: "idle" | "sending" | "success" | "error"; message: string }>({ state: "idle", message: "" });
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      areasOfInterest: "",
      availability: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setSubmission({ state: "sending", message: "Sending your volunteer application…" });
    try {
      const result = await submitWebsiteForm("volunteer", values);
      setSubmission({ state: "success", message: result.message });
      form.reset();
    } catch (error) {
      setSubmission({ state: "error", message: error instanceof Error ? error.message : "We could not send your application." });
    }
  }

  const whatsappUrl = `https://wa.me/918757619741?text=${encodeURIComponent("Hello Islah Foundation, I am interested in volunteering with Islah Foundation / Islah Academy. Please share the next steps and available volunteer roles.")}`;

  return (
    <div className="bg-[#f2eee4] min-h-screen pb-12 lg:pb-16">
      {/* Hero */}
      <section className="bg-brand-green text-white py-12 lg:py-16 relative overflow-hidden">
        <Image src="/images/headers/header-join-us.png" alt="Volunteer" fill className="object-cover z-0 opacity-30 mix-blend-luminosity" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <span className="inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold mb-6 border-b border-brand-gold/30 pb-2">
            Join Us
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl mb-6">Become a Volunteer</h1>
          <p className="text-lg text-brand-sage max-w-2xl mx-auto">
            Support students through teaching, mentoring, practical skills and professional guidance—online or in person at Islah Academy.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 mt-16 max-w-4xl">
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-brand-sage/50 bg-white p-5">
            <BookOpen className="mb-3 text-brand-green" size={24} aria-hidden="true" />
            <h2 className="mb-2 font-bold text-brand-green">Teaching Support</h2>
            <p className="text-sm leading-relaxed text-gray-600">Academic classes, doubt solving, board preparation and supervised study support.</p>
          </div>
          <div className="rounded-xl border border-brand-sage/50 bg-white p-5">
            <Users className="mb-3 text-brand-green" size={24} aria-hidden="true" />
            <h2 className="mb-2 font-bold text-brand-green">Mentoring & Guidance</h2>
            <p className="text-sm leading-relaxed text-gray-600">Career awareness, study habits, confidence building and exposure to opportunities.</p>
          </div>
          <div className="rounded-xl border border-brand-sage/50 bg-white p-5">
            <Laptop className="mb-3 text-brand-green" size={24} aria-hidden="true" />
            <h2 className="mb-2 font-bold text-brand-green">Skills & Digital Learning</h2>
            <p className="text-sm leading-relaxed text-gray-600">Computer basics, spoken English, communication and practical learning sessions.</p>
          </div>
        </div>

        <div className="bg-white p-8 lg:p-12 rounded-xl shadow-sm border border-brand-sage/50">
          <div className="mb-8">
            <h2 className="font-serif text-3xl text-brand-green">Volunteer Interest Form</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Complete the details below and your application will be delivered directly to the Islah Foundation team.
            </p>
          </div>

          {submission.state === "success" && (
            <div className="mb-8 rounded-xl border border-emerald-200 bg-emerald-50 p-5" role="status">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-600" size={22} aria-hidden="true" />
                <div>
                  <h3 className="font-bold text-brand-green">Application submitted</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">
                    {submission.message} The team will review your interest and contact you using the details you provided.
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-brand-green px-5 text-sm font-bold text-brand-green hover:bg-brand-green hover:text-white">
                      <MessageCircle size={16} aria-hidden="true" /> Ask on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {submission.state === "error" && (
                <p role="alert" className="rounded-lg bg-red-50 p-4 text-sm font-medium text-red-700">{submission.message}</p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-bold text-brand-green">Full Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your full name" autoComplete="name" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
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
                      <FormLabel className="text-sm font-bold text-brand-green">Email Address *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your email" type="email" autoComplete="email" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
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
                      <FormLabel className="text-sm font-bold text-brand-green">Mobile / WhatsApp Number *</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter your phone number" type="tel" inputMode="tel" autoComplete="tel" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="areasOfInterest"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-bold text-brand-green">Areas of Interest *</FormLabel>
                      <FormControl>
                        <Input placeholder="E.g. Teaching, Mentoring, Design" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                      </FormControl>
                      <FormDescription className="text-sm">
                        For example: teaching, mentoring, digital skills, design or fundraising.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="availability"
                  render={({ field }) => (
                    <FormItem className="md:col-span-2">
                      <FormLabel className="text-sm font-bold text-brand-green">Availability *</FormLabel>
                      <FormControl>
                        <Input placeholder="E.g. Saturdays, evenings, or 2 hours per week online" {...field} className="bg-brand-ivory border-brand-sage focus-visible:ring-brand-green" />
                      </FormControl>
                      <FormDescription className="text-sm">Include your preferred days, times and whether you can volunteer online or in person.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-bold text-brand-green">Message (Optional)</FormLabel>
                    <FormControl>
                      <textarea
                        {...field}
                        className="flex min-h-[120px] w-full rounded-md border border-brand-sage bg-brand-ivory px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Tell us a little bit about why you want to volunteer..."
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={submission.state === "sending"} className="bg-brand-green hover:bg-[#083F33] text-white rounded-lg font-bold text-sm py-6 px-8 flex items-center gap-2 disabled:cursor-not-allowed disabled:opacity-60">
                <Send size={17} aria-hidden="true" /> {submission.state === "sending" ? "Submitting…" : "Submit Application"}
              </Button>

              <div className="flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xl text-sm leading-relaxed text-gray-500">
                  Your application is sent to the Foundation&apos;s designated inbox. It is not published on the website.
                </p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-brand-green px-5 text-sm font-bold text-brand-green hover:bg-brand-green hover:text-white">
                  <MessageCircle size={16} aria-hidden="true" /> Ask on WhatsApp
                </a>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
