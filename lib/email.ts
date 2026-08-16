import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/constants";
import type { ContactFormValues } from "@/lib/validations";

/**
 * Lazily creates a Gmail SMTP transporter using an App Password.
 * Docs: https://support.google.com/mail/answer/185833
 */
function getTransporter() {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    throw new Error(
      "Missing GMAIL_USER / GMAIL_APP_PASSWORD environment variables. See .env.example."
    );
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass },
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Sends the contact form submission straight to the site owner's inbox. */
export async function sendContactEmail(values: Omit<ContactFormValues, "company_website">) {
  const transporter = getTransporter();
  const to = process.env.GMAIL_USER || siteConfig.email;

  await transporter.sendMail({
    from: `"${siteConfig.name} — Portfolio" <${process.env.GMAIL_USER}>`,
    to,
    replyTo: `"${values.name}" <${values.email}>`,
    subject: `[Portfolio] ${values.subject}`,
    text: [
      `New message from your portfolio contact form`,
      ``,
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Subject: ${values.subject}`,
      ``,
      values.message,
    ].join("\n"),
    html: `
      <div style="font-family: -apple-system, Segoe UI, Roboto, sans-serif; max-width: 560px; margin: 0 auto;">
        <h2 style="margin-bottom:4px;">New portfolio contact message</h2>
        <p style="color:#666; margin-top:0;">Sent from ${siteConfig.url}/contact</p>
        <table style="width:100%; border-collapse: collapse; margin: 16px 0;">
          <tr>
            <td style="padding:8px 0; color:#666; width:90px;">Name</td>
            <td style="padding:8px 0;"><strong>${escapeHtml(values.name)}</strong></td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#666;">Email</td>
            <td style="padding:8px 0;"><a href="mailto:${escapeHtml(values.email)}">${escapeHtml(values.email)}</a></td>
          </tr>
          <tr>
            <td style="padding:8px 0; color:#666;">Subject</td>
            <td style="padding:8px 0;">${escapeHtml(values.subject)}</td>
          </tr>
        </table>
        <div style="padding:16px; background:#f5f5f7; border-radius:12px; white-space:pre-wrap; line-height:1.6;">
          ${escapeHtml(values.message)}
        </div>
      </div>
    `,
  });
}
