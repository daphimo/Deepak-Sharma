import { afterEach, describe, expect, it, vi } from "vitest";
import handler from "../api/contact.js";

const originalEnv = { ...process.env };
const originalFetch = globalThis.fetch;

function responseRecorder() {
  return {
    statusCode: 200,
    headers: {},
    setHeader(name, value) { this.headers[name] = value; return this; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

function request({ method = "POST", body, headers = {} } = {}) {
  return { method, body, headers, socket: { remoteAddress: "127.0.0.1" } };
}

const validBody = {
  website_url: "https://example.com",
  email: "person@example.com",
  primary_goal: "Increase conversion rate / sales",
  platform: "Shopify / Shopify Plus",
  message: "Please review my site.",
  company_website: "",
};

describe("contact serverless function", () => {
  afterEach(() => {
    process.env = { ...originalEnv };
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it("rejects unsupported methods", async () => {
    const res = responseRecorder();
    await handler(request({ method: "GET" }), res);
    expect(res.statusCode).toBe(405);
    expect(res.headers.Allow).toBe("POST");
  });

  it("validates required fields and email addresses", async () => {
    const missing = responseRecorder();
    await handler(request({ body: { ...validBody, platform: "" } }), missing);
    expect(missing.statusCode).toBe(400);

    const invalidEmail = responseRecorder();
    await handler(request({ body: { ...validBody, email: "not-an-email" } }), invalidEmail);
    expect(invalidEmail.statusCode).toBe(400);
  });

  it("silently accepts honeypot submissions without sending email", async () => {
    const fetchMock = vi.fn();
    globalThis.fetch = fetchMock;
    const res = responseRecorder();
    await handler(request({ body: { ...validBody, company_website: "bot.example" } }), res);
    expect(res.statusCode).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends a safe notification and sets the customer as Reply-To", async () => {
    process.env.RESEND_API_KEY = "test-key";
    process.env.CONTACT_FROM_EMAIL = "Portfolio <website@example.com>";
    process.env.CONTACT_TO_EMAIL = "owner@example.com";
    process.env.UPSTASH_REDIS_REST_URL = "https://redis.example.com";
    process.env.UPSTASH_REDIS_REST_TOKEN = "redis-test-token";
    globalThis.fetch = vi.fn(async (input) => {
      if (String(input).includes("redis.example.com")) return new Response(JSON.stringify([{ result: 1 }, { result: 1 }]), { status: 200 });
      return new Response(JSON.stringify({ id: "email_test_id" }), { status: 200 });
    });

    const res = responseRecorder();
    await handler(request({ body: { ...validBody, message: "<script>alert(1)</script>" } }), res);

    expect(res.statusCode).toBe(200);
    const resendCall = globalThis.fetch.mock.calls.find(([url]) => String(url).includes("api.resend.com"));
    const payload = JSON.parse(resendCall[1].body);
    expect(payload.from).toBe("Portfolio <website@example.com>");
    expect(payload.to).toEqual(["owner@example.com"]);
    expect(payload.reply_to).toBe("person@example.com");
    expect(payload.html).not.toContain("<script>");
    expect(payload.text).toContain("<script>alert(1)</script>");
  });

  it("returns a generic error when Resend rejects the request", async () => {
    process.env.RESEND_API_KEY = "test-key";
    process.env.CONTACT_FROM_EMAIL = "website@example.com";
    process.env.CONTACT_TO_EMAIL = "owner@example.com";
    process.env.UPSTASH_REDIS_REST_URL = "https://redis.example.com";
    process.env.UPSTASH_REDIS_REST_TOKEN = "redis-test-token";
    globalThis.fetch = vi.fn(async (input) => String(input).includes("redis.example.com")
      ? new Response(JSON.stringify([{ result: 1 }, { result: 1 }]), { status: 200 })
      : new Response(JSON.stringify({ message: "secret internal error" }), { status: 500 }));

    const res = responseRecorder();
    await handler(request({ body: validBody }), res);
    expect(res.statusCode).toBe(502);
    expect(JSON.stringify(res.body)).not.toContain("secret internal error");
  });
});
