import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validations";
import { sendContactEmail } from "@/lib/email";

// Very small in-memory rate limiter: max 5 submissions / 10 minutes per IP.
// Fine for a low-traffic portfolio; swap for Upstash/Redis if you need
// something that survives serverless cold starts / multiple instances.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string) {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  hits.set(ip, timestamps);
  return timestamps.length > MAX_REQUESTS;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid form data." },
        { status: 400 }
      );
    }

    // Honeypot tripped — silently report success so bots don't learn to
    // adapt, but never actually send an email.
    if (parsed.data.company_website) {
      return NextResponse.json({ success: true });
    }

    const { name, email, subject, message } = parsed.data;
    await sendContactEmail({ name, email, subject, message });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[contact] failed to send email:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to send your message. Please try again or email me directly.",
      },
      { status: 500 }
    );
  }
}
