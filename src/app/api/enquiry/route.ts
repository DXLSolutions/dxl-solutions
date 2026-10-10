import { NextResponse } from "next/server";
import {
  BUDGET_OPTIONS,
  EMAIL_PATTERN,
  LIMITS,
  PHONE_PATTERN,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  labelFor,
} from "@/lib/enquiry";
import { site } from "@/lib/site";

// Mirrors dxl.academy's /api/interest: hand validation, honeypot,
// time to submit check, best effort rate limit, then delivery to the DXL Hub
// webhook and/or a Resend email. The submission counts as delivered if
// either destination accepts it.

const MIN_ELAPSED_MS = 2500;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

interface Enquiry {
  name: string;
  company: string;
  email: string;
  phone: string;
  services: string[];
  budget: string;
  timeline: string;
  message: string;
  page: string;
  utm: Record<string, string>;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function parse(body: Record<string, unknown>): Enquiry | null {
  const name = str(body.name);
  const company = str(body.company);
  const email = str(body.email).toLowerCase();
  const phone = str(body.phone);
  const message = str(body.message);
  const budget = str(body.budget);
  const timeline = str(body.timeline);
  const services = Array.isArray(body.services) ? [...new Set(body.services.map(str))] : [];

  const ok =
    name.length > 0 &&
    name.length <= LIMITS.name &&
    company.length <= LIMITS.company &&
    email.length <= LIMITS.email &&
    EMAIL_PATTERN.test(email) &&
    phone.length <= LIMITS.phone &&
    (phone === "" || PHONE_PATTERN.test(phone)) &&
    services.length > 0 &&
    services.every((s) => SERVICE_OPTIONS.some((o) => o.value === s)) &&
    BUDGET_OPTIONS.some((o) => o.value === budget) &&
    TIMELINE_OPTIONS.some((o) => o.value === timeline) &&
    message.length >= LIMITS.messageMin &&
    message.length <= LIMITS.message;
  if (!ok) return null;

  const utm: Record<string, string> = {};
  const rawUtm = body.utm && typeof body.utm === "object" ? (body.utm as Record<string, unknown>) : {};
  for (const k of UTM_KEYS) {
    const v = str(rawUtm[k]).slice(0, 200);
    if (v) utm[k] = v;
  }

  return { name, company, email, phone, services, budget, timeline, message, page: str(body.page).slice(0, 300), utm };
}

const submissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  // Per instance only (not shared across serverless instances), but cheap
  // insurance against a single script hammering a low volume form.
  const now = Date.now();
  const hits = (submissions.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  hits.push(now);
  submissions.set(ip, hits);
  if (submissions.size > 5000) submissions.clear();
  return hits.length > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many enquiries from this connection. Please wait a few minutes and try again." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never see or fill "website". Report success so
  // bots learn nothing, and drop the submission.
  if (str(body.website).length > 0) return NextResponse.json({ ok: true });

  // Time to submit: anything faster than a person could type is dropped.
  if (typeof body.elapsedMs === "number" && body.elapsedMs < MIN_ELAPSED_MS) {
    return NextResponse.json({ ok: true });
  }

  const enquiry = parse(body);
  if (!enquiry) {
    return NextResponse.json({ error: "Some details are missing or invalid. Please check the form." }, { status: 400 });
  }

  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  const webhookSecret = process.env.LEADS_WEBHOOK_SECRET;
  const resendApiKey = process.env.RESEND_API_KEY;
  const notify = (process.env.ENQUIRY_TO ?? "")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);

  if (!webhookUrl && !(resendApiKey && notify.length)) {
    console.warn("[enquiry] No LEADS_WEBHOOK_URL or RESEND_API_KEY/ENQUIRY_TO configured. Enquiry not delivered:", enquiry);
    return NextResponse.json(
      { error: `Our form is not connected yet. Please email us at ${site.email}.` },
      { status: 503 }
    );
  }

  const submittedAt = new Date().toISOString();
  const serviceLabels = enquiry.services.map((s) => labelFor(SERVICE_OPTIONS, s));
  const budgetLabel = labelFor(BUDGET_OPTIONS, enquiry.budget);
  const timelineLabel = labelFor(TIMELINE_OPTIONS, enquiry.timeline);
  const summary = [
    `Company: ${enquiry.company || "not given"}`,
    `Services: ${serviceLabels.join(", ")}`,
    `Budget: ${budgetLabel}`,
    `Timeline: ${timelineLabel}`,
    "",
    enquiry.message,
  ].join("\n");

  const deliveries: Promise<boolean>[] = [];

  if (webhookUrl) {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (webhookSecret) {
      headers["x-webhook-secret"] = webhookSecret;
      // The DXL Hub's /api/leads authorises with a Bearer token.
      headers.Authorization = `Bearer ${webhookSecret}`;
    }
    deliveries.push(
      fetch(webhookUrl, {
        method: "POST",
        headers,
        signal: AbortSignal.timeout(10_000),
        // Same core shape as dxl.academy (name, email, phone, track, message,
        // source, submittedAt) so the Hub stores it without changes; the
        // extra fields are kept in the Hub's raw column.
        body: JSON.stringify({
          name: enquiry.name,
          email: enquiry.email,
          phone: enquiry.phone || undefined,
          track: `solutions: ${enquiry.services.join(", ")}`,
          message: summary,
          source: "dxl-solutions",
          submittedAt,
          company: enquiry.company || undefined,
          services: enquiry.services,
          budget: enquiry.budget,
          timeline: enquiry.timeline,
          enquiry: enquiry.message,
          page: enquiry.page || undefined,
          utm: enquiry.utm,
        }),
      })
        .then((res) => {
          if (!res.ok) console.error("[enquiry] webhook responded with", res.status);
          return res.ok;
        })
        .catch((err) => {
          console.error("[enquiry] failed to reach webhook:", err);
          return false;
        })
    );
  }

  if (resendApiKey && notify.length) {
    deliveries.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${resendApiKey}` },
        signal: AbortSignal.timeout(10_000),
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "DXL Solutions <onboarding@resend.dev>",
          to: notify,
          reply_to: enquiry.email,
          subject: `New enquiry: ${enquiry.name}${enquiry.company ? ` (${enquiry.company})` : ""}, ${serviceLabels.join(", ")}`,
          text: [
            `Name: ${enquiry.name}`,
            `Email: ${enquiry.email}`,
            `Phone or WhatsApp: ${enquiry.phone || "not given"}`,
            summary,
            "",
            `Page: ${enquiry.page || "unknown"}`,
            `UTM: ${Object.entries(enquiry.utm).map(([k, v]) => `${k}=${v}`).join(", ") || "none"}`,
            `Submitted: ${submittedAt}`,
          ].join("\n"),
        }),
      })
        .then(async (res) => {
          if (!res.ok) console.error("[enquiry] Resend responded with", res.status, await res.text().catch(() => ""));
          return res.ok;
        })
        .catch((err) => {
          console.error("[enquiry] failed to reach Resend:", err);
          return false;
        })
    );
  }

  const results = await Promise.all(deliveries);
  if (!results.some(Boolean)) {
    return NextResponse.json(
      { error: `We could not send your enquiry just now. Please try again shortly or email ${site.email}.` },
      { status: 502 }
    );
  }
  return NextResponse.json({ ok: true });
}
