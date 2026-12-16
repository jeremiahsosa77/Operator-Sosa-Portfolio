import { isIP } from "node:net";

const maxBytes = 16 * 1024;
const windowMs = 10 * 60 * 1000;
const attempts = new Map<string, { count: number; until: number }>();

// Only trust the edge's client address on Vercel. Local servers share one bucket.
export function retryAfter(headers: Headers) {
  const ip = headers.get("x-vercel-forwarded-for") ?? "";
  const key = process.env.VERCEL === "1" && isIP(ip) ? ip : "shared";
  const now = Date.now();

  // The fixed windows expire in insertion order.
  for (const [id, bucket] of attempts) {
    if (bucket.until > now) break;
    attempts.delete(id);
  }

  const current = attempts.get(key);
  if (current) {
    if (current.count >= 5) return Math.ceil((current.until - now) / 1000);
    current.count++;
  } else {
    if (attempts.size >= 2048) return 60;
    attempts.set(key, { count: 1, until: now + windowMs });
  }
  return 0;
}

export async function readContactRequest(request: Request) {
  if (Number(request.headers.get("content-length")) > maxBytes) {
    return { status: 413 } as const;
  }
  const reader = request.body?.getReader();
  if (!reader) return { status: 400 } as const;

  // A missing or incorrect Content-Length must never bypass the byte limit.
  const data = new Uint8Array(maxBytes);
  let size = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      if (size + value.byteLength > maxBytes) {
        void reader.cancel().catch(() => {});
        return { status: 413 } as const;
      }
      data.set(value, size);
      size += value.byteLength;
    }
    const json = new TextDecoder("utf-8", { fatal: true }).decode(
      data.subarray(0, size),
    );
    return { status: 200, body: JSON.parse(json) as unknown } as const;
  } catch {
    return { status: 400 } as const;
  } finally {
    reader.releaseLock();
  }
}
