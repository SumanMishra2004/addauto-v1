import { appendFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { enquirySchema } from "@/lib/contact";

export const runtime = "nodejs";

const windowMs = 10 * 60_000;
const limit = 6;
const maxBodyBytes = 16_384;
const attempts = new Map<string, { count: number; expires: number }>();

function isRateLimited(key: string, max: number) {
  const now = Date.now();
  for (const [address, record] of attempts) {
    if (record.expires <= now) attempts.delete(address);
  }
  const record = attempts.get(key);
  if (record) return ++record.count > max;
  if (attempts.size >= 2500) return true;
  attempts.set(key, { count: 1, expires: now + windowMs });
  return false;
}

function reply(message: string, status = 200, headers?: HeadersInit) {
  return Response.json({ message }, { status, headers });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const configuredOrigin = process.env.SITE_URL;
  if (request.headers.get("sec-fetch-site") === "cross-site" ||
      (origin && configuredOrigin && origin !== new URL(configuredOrigin).origin)) {
    return reply("Please submit your enquiry from the AddAuto website.", 403);
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return reply("Send the enquiry as JSON.", 415);
  }

  const ipHeader = process.env.CONTACT_CLIENT_IP_HEADER;
  const ip = ipHeader ? request.headers.get(ipHeader)?.split(",")[0].trim() : undefined;
  if (isRateLimited(ip || "shared", ip ? limit : 60)) {
    return reply("Too many enquiries. Please try again in a few minutes.", 429, { "Retry-After": "600" });
  }
  if (Number(request.headers.get("content-length")) > maxBodyBytes) return reply("This enquiry is too large.", 413);

  let raw: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply("Enter your enquiry details.", 400);
    const decoder = new TextDecoder();
    let body = "";
    let bytes = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBodyBytes) { await reader.cancel(); return reply("This enquiry is too large.", 413); }
      body += decoder.decode(value, { stream: true });
    }
    raw = JSON.parse(body + decoder.decode());
  } catch {
    return reply("We couldn’t read this enquiry. Check your details and try again.", 400);
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) return reply(parsed.error.issues[0].message, 400);

  const { name, email, organization, interest, message } = parsed.data;
  const enquiry = { name, email, organization, interest, message, receivedAt: new Date().toISOString() };
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const token = process.env.CONTACT_WEBHOOK_TOKEN;
  const queue = process.env.CONTACT_LOG_PATH || (process.env.NODE_ENV === "development" ? join(process.cwd(), ".next", "enquiries.jsonl") : undefined);

  try {
    if (webhook) {
      const url = new URL(webhook);
      if (url.protocol !== "https:") throw new Error("Invalid webhook protocol");
      const result = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(enquiry),
        redirect: "error",
        signal: AbortSignal.timeout(8000),
      });
      if (!result.ok) throw new Error("Webhook rejected enquiry");
    } else if (queue) {
      await mkdir(dirname(queue), { recursive: true });
      await appendFile(queue, JSON.stringify(enquiry) + "\n", { encoding: "utf8", mode: 0o600 });
    } else {
      return reply("Enquiry submission is temporarily unavailable. Please try again later.", 503);
    }
    return reply("Thank you. Your enquiry has been received.", 201);
  } catch {
    return reply("We couldn’t submit your enquiry. Please try again later.", 503);
  }
}
