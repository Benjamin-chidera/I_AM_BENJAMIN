import type { VercelRequest, VercelResponse } from "@vercel/node";
import { render } from "@react-email/components";
import { Resend } from "resend";
import { OwnerNotificationEmail } from "../emails/OwnerNotificationEmail";
import { VisitorAutoReplyEmail } from "../emails/VisitorAutoReplyEmail";

interface ContactPayload {
  name: string;
  email: string;
  message: string;
  website?: string;
}

const DEFAULT_FROM_EMAIL = "Benjamin Chidera <onboarding@resend.dev>";
const DEFAULT_TO_EMAIL = "discoverbenix@gmail.com";
const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 3000;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipSubmissionWindow = new Map<string, number[]>();

const isValidEmail = (value: string): boolean => {
  if (value.length > MAX_EMAIL_LENGTH) {
    return false;
  }
  const atIndex = value.indexOf("@");
  if (atIndex <= 0 || atIndex !== value.lastIndexOf("@")) {
    return false;
  }
  const domain = value.slice(atIndex + 1);
  if (!domain.includes(".") || domain.startsWith(".") || domain.endsWith(".")) {
    return false;
  }
  return !/\s/.test(value);
};

const isRateLimited = (clientIp: string, now: number): boolean => {
  const existing = ipSubmissionWindow.get(clientIp) ?? [];
  const recent = existing.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissionWindow.set(clientIp, recent);
    return true;
  }
  recent.push(now);
  ipSubmissionWindow.set(clientIp, recent);
  return false;
};

const parsePayload = (body: unknown): ContactPayload | null => {
  if (!body || typeof body !== "object") {
    return null;
  }
  const record = body as Record<string, unknown>;
  if (
    typeof record.name !== "string" ||
    typeof record.email !== "string" ||
    typeof record.message !== "string"
  ) {
    return null;
  }

  return {
    name: record.name.trim(),
    email: record.email.trim().toLowerCase(),
    message: record.message.trim(),
    website: typeof record.website === "string" ? record.website.trim() : "",
  };
};

export const validateContactPayload = (
  payload: ContactPayload | null
): string | null => {
  if (!payload) {
    return "Invalid request payload.";
  }
  if (
    payload.name.length < MIN_NAME_LENGTH ||
    payload.name.length > MAX_NAME_LENGTH
  ) {
    return `Name must be between ${MIN_NAME_LENGTH} and ${MAX_NAME_LENGTH} characters.`;
  }
  if (!isValidEmail(payload.email)) {
    return "Please enter a valid email address.";
  }
  if (
    payload.message.length < MIN_MESSAGE_LENGTH ||
    payload.message.length > MAX_MESSAGE_LENGTH
  ) {
    return `Message must be between ${MIN_MESSAGE_LENGTH} and ${MAX_MESSAGE_LENGTH} characters.`;
  }
  return null;
};

export default async function handler(
  request: VercelRequest,
  response: VercelResponse
) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const payload = parsePayload(request.body);

  // Silent success when hidden honeypot field is filled by bots
  if (payload?.website) {
    return response.status(200).json({ ok: true });
  }

  const validationError = validateContactPayload(payload);
  if (validationError || !payload) {
    return response
      .status(400)
      .json({ error: validationError ?? "Invalid input." });
  }

  const forwardedHeader = request.headers["x-forwarded-for"];
  const rawIp = Array.isArray(forwardedHeader)
    ? forwardedHeader[0]
    : forwardedHeader;
  const clientIp = rawIp ? rawIp.split(",")[0].trim() : "unknown";

  if (isRateLimited(clientIp, Date.now())) {
    return response.status(429).json({
      error: "Too many messages sent recently. Please try again in a few minutes.",
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return response.status(503).json({
      error: "Contact service is not configured yet. Please email discoverbenix@gmail.com directly.",
    });
  }

  const fromEmail = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const ownerEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  const resend = new Resend(apiKey);
  const receivedAt = new Date().toUTCString();

  try {
    const ownerHtml = await render(
      OwnerNotificationEmail({
        name: payload.name,
        email: payload.email,
        message: payload.message,
        receivedAt,
      })
    );

    const ownerText = [
      `New portfolio message from ${payload.name} <${payload.email}>`,
      `Received: ${receivedAt}`,
      "",
      payload.message,
    ].join("\n");

    const ownerResult = await resend.emails.send({
      from: fromEmail,
      to: ownerEmail,
      replyTo: payload.email,
      subject: `[Portfolio] New message from ${payload.name}`,
      html: ownerHtml,
      text: ownerText,
    });

    if (ownerResult.error) {
      return response.status(502).json({
        error: "Unable to deliver your message right now. Please try again shortly.",
      });
    }

    // Attempt visitor confirmation auto-reply; requires a verified domain on Resend for external recipients
    let autoReplySent = false;
    try {
      const autoReplyHtml = await render(
        VisitorAutoReplyEmail({
          name: payload.name,
          message: payload.message,
        })
      );

      const autoReplyText = [
        `Hi ${payload.name},`,
        "",
        "Thanks for reaching out via discoverbenix.com. Your message landed directly in my inbox and I'll reply personally within 24-48 hours (UK time).",
        "",
        "Your message:",
        payload.message,
        "",
        "Best,",
        "Benjamin Benjamin Chidera",
        "Software & AI Engineer | https://discoverbenix.com",
      ].join("\n");

      const replyResult = await resend.emails.send({
        from: fromEmail,
        to: payload.email,
        replyTo: ownerEmail,
        subject: "Got your note — Benjamin Chidera",
        html: autoReplyHtml,
        text: autoReplyText,
      });

      autoReplySent = !replyResult.error;
    } catch {
      // Do not fail the visitor's submission if auto-reply is blocked by Resend sandbox domain rules
      autoReplySent = false;
    }

    return response.status(200).json({ ok: true, autoReplySent });
  } catch {
    return response.status(500).json({
      error: "Something went wrong sending your message. Please email discoverbenix@gmail.com directly.",
    });
  }
}
