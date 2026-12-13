import { Resend } from "resend";

const MAX_BODY_BYTES = 10_000;
const RATE_LIMIT = 5;
const RATE_WINDOW_SECONDS = 60 * 60;
const localRequests = new Map();

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function clean(value, maxLength) {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLength)
    : "";
}

async function isRateLimited(ip) {
  const { UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env;
  const key = `portfolio-contact:${ip}`;

  // Upstash provides a shared counter across serverless instances when configured.
  if (UPSTASH_REDIS_REST_URL && UPSTASH_REDIS_REST_TOKEN) {
    const response = await fetch(`${UPSTASH_REDIS_REST_URL.replace(/\/$/, "")}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${UPSTASH_REDIS_REST_TOKEN}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, RATE_WINDOW_SECONDS, "NX"],
      ]),
    });
    if (!response.ok) throw new Error("Rate limit service unavailable");
    const results = await response.json();
    if (results.some((result) => result.error)) throw new Error("Rate limit service unavailable");
    return Number(results[0]?.result) > RATE_LIMIT;
  }

  // Best-effort fallback for local development. Configure Upstash for shared production limits.
  const now = Date.now();
  const existing = localRequests.get(key);
  if (!existing || now - existing.startedAt >= RATE_WINDOW_SECONDS * 1000) {
    localRequests.set(key, { startedAt: now, count: 1 });
    return false;
  }
  existing.count += 1;
  return existing.count > RATE_LIMIT;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const contentLength = Number(req.headers["content-length"] || 0);
  if (contentLength > MAX_BODY_BYTES) return res.status(413).json({ error: "Request is too large." });

  let body = req.body;
  if (typeof body === "string") {
    if (Buffer.byteLength(body, "utf8") > MAX_BODY_BYTES) return res.status(413).json({ error: "Request is too large." });
    try { body = JSON.parse(body); } catch { return res.status(400).json({ error: "Invalid request." }); }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return res.status(400).json({ error: "Invalid request." });
  if (Buffer.byteLength(JSON.stringify(body), "utf8") > MAX_BODY_BYTES) return res.status(413).json({ error: "Request is too large." });

  // Discard honeypot submissions with a success response so bots cannot use the endpoint for probing.
  if (clean(body.company_website, 200)) return res.status(200).json({ ok: true });

  const email = clean(body.email, 254).toLowerCase();
  const website = clean(body.website_url, 500);
  const goal = clean(body.primary_goal, 200);
  const platform = clean(body.platform, 200);
  const message = clean(body.message, 3000);

  if (!email || !website || !goal || !platform) return res.status(400).json({ error: "Complete all required fields." });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return res.status(400).json({ error: "Enter a valid email address." });
  if (!/^https?:\/\//i.test(website) || website.length > 500) return res.status(400).json({ error: "Enter a valid website URL." });

  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim().slice(0, 80);
  try {
    if (await isRateLimited(ip)) return res.status(429).json({ error: "Too many requests. Please try again later." });
  } catch {
    return res.status(503).json({ error: "Contact form is temporarily unavailable. Please try again later." });
  }

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    return res.status(503).json({ error: "Contact form is temporarily unavailable. Please try again later." });
  }

  const submittedAt = new Date().toLocaleString("en-US", { timeZone: "UTC", dateStyle: "medium", timeStyle: "long" });
  const rows = [
    ["Website URL", website],
    ["Work email", email],
    ["What needs work?", goal],
    ["Platform", platform],
    ["Message", message || "Not provided"],
    ["Submitted (UTC)", submittedAt],
  ];
  const htmlRows = rows.map(([label, value]) => `<tr><th style="padding:12px 16px;text-align:left;color:#a1a1aa;border-bottom:1px solid #27272a;font-weight:500">${escapeHtml(label)}</th><td style="padding:12px 16px;color:#f4f4f5;border-bottom:1px solid #27272a;white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(value)}</td></tr>`).join("");
  const text = rows.map(([label, value]) => `${label}:\n${value}`).join("\n\n");

  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      replyTo: email,
      subject: `New Portfolio Enquiry – ${website}`,
      html: `<div style="margin:0;padding:32px 16px;background:#090a09;font-family:Arial,sans-serif;color:#f4f4f5"><div style="max-width:680px;margin:0 auto;border:1px solid #27272a;border-radius:8px;overflow:hidden"><div style="padding:24px;background:#11120f;border-bottom:1px solid #27272a"><p style="margin:0 0 8px;color:#c6ff3d;font-size:12px;letter-spacing:2px;text-transform:uppercase">Portfolio enquiry</p><h1 style="margin:0;font-size:22px">New website audit request</h1></div><table role="presentation" style="width:100%;border-collapse:collapse">${htmlRows}</table></div></div>`,
      text,
    });
    if (error) return res.status(502).json({ error: "We could not send your request. Please try again." });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: "We could not send your request. Please try again." });
  }
}
