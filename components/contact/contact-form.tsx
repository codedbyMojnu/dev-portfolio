"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { Loader2, Send } from "lucide-react";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";
import { cn } from "@/lib/utils";

type FormState = "idle" | "submitting" | "success";

const fieldClasses =
  "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});

  async function handleSubmit(formData: FormData) {
    const values = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      subject: String(formData.get("subject") || ""),
      message: String(formData.get("message") || ""),
      company_website: String(formData.get("company_website") || ""),
    };

    const parsed = contactFormSchema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactFormValues;
        fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setErrors({});
    setState("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setState("success");
      toast.success("Message sent — I'll reply within a day or two!");
    } catch (error) {
      setState("idle");
      toast.error(error instanceof Error ? error.message : "Failed to send message.");
    }
  }

  if (state === "success") {
    return (
      <div className="card-surface flex flex-col items-center gap-3 p-10 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/15 text-success">
          <Send className="h-5 w-5" />
        </div>
        <h3 className="font-display text-lg font-bold">Message sent!</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Thanks for reaching out — your message landed straight in my inbox
          and I&apos;ll get back to you soon.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-2 text-sm font-semibold text-primary hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="card-surface space-y-5 p-6 sm:p-8" noValidate>
      {/* Honeypot — hidden from real users, bots tend to fill every field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input
          type="text"
          id="company_website"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            className={cn(fieldClasses, errors.name && "border-red-500/70")}
          />
          {errors.name && <p className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className={cn(fieldClasses, errors.email && "border-red-500/70")}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          placeholder="Project inquiry, collaboration, job opportunity..."
          className={cn(fieldClasses, errors.subject && "border-red-500/70")}
        />
        {errors.subject && <p className="mt-1.5 text-xs text-red-500">{errors.subject}</p>}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Tell me a bit about your project or opportunity..."
          className={cn(fieldClasses, "resize-none", errors.message && "border-red-500/70")}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
      </div>

      <button type="submit" disabled={state === "submitting"} className="btn-primary w-full">
        {state === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send message
          </>
        )}
      </button>
    </form>
  );
}
