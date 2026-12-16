import { createHash } from "node:crypto";
import { Resend } from "resend";
import { z } from "zod";
import { contactSubmission, formatMessage } from "../../../lib/contact";
import { readContactRequest, retryAfter } from "../../../lib/contact-request";

const configuration = z.object({
  siteKey: z.string().trim().min(1),
  secret: z.string().trim().min(1),
  apiKey: z.string().trim().min(1),
  from: z.email(),
  to: z.email(),
});

function getConfiguration() {
  return configuration.safeParse({
    siteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    secret: process.env.TURNSTILE_SECRET_KEY,
    apiKey: process.env.RESEND_API_KEY,
    from: process.env.CONTACT_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL,
  }).data;
}

const noStore = { "Cache-Control": "no-store" };

export function GET() {
  return Response.json(
    { enabled: Boolean(getConfiguration()) },
    { headers: noStore },
  );
}

function reject(status: number, retry?: number) {
  const headers = new Headers(noStore);
  if (retry) headers.set("Retry-After", String(retry));
  return Response.json({ accepted: false }, { status, headers });
}

export async function POST(request: Request) {
  const { headers } = request;
  const host = headers.get("host") ?? new URL(request.url).host;
  const origin = headers.get("origin");
  if (origin && origin !== "https://" + host && origin !== "http://" + host) {
    return reject(403);
  }
  const type = headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (type !== "application/json") return reject(415);

  const wait = retryAfter(headers);
  if (wait) return reject(429, wait);
  const result = await readContactRequest(request);
  if (result.status !== 200) return reject(result.status);
  const parsed = contactSubmission.safeParse(result.body);
  if (!parsed.success) return reject(400);
  const config = getConfiguration();
  if (!config) return reject(503);

  const { token, ...draft } = parsed.data;
  try {
    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({ secret: config.secret, response: token }),
        signal: AbortSignal.timeout(6000),
        cache: "no-store",
      },
    );
    if (!response.ok) return reject(502);
    const verification = await response.json();
    if (
      verification?.success !== true ||
      verification.action !== "contact" ||
      verification.hostname !== new URL("https://" + host).hostname
    )
      return reject(403);

    const resend = new Resend(config.apiKey);
    const { data, error } = await resend.emails.send(
      {
        from: config.from,
        to: config.to,
        replyTo: draft.email,
        subject: "Portfolio inquiry",
        text: formatMessage(draft),
      },
      {
        idempotencyKey:
          "contact/" + createHash("sha256").update(token).digest("hex"),
        signal: AbortSignal.timeout(9000),
      },
    );
    if (error || !data?.id) return reject(502);
    return Response.json({ accepted: true }, { status: 202, headers: noStore });
  } catch {
    // Never reflect provider errors, Turnstile secrets, or submitted text.
    return reject(502);
  }
}
