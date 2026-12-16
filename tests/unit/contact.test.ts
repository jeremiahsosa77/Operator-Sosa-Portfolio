import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, POST } from "../../src/app/api/contact/route";
import { contactDraft } from "../../src/lib/contact";

const send = vi.hoisted(() => vi.fn());
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const verify = vi.fn();
const draft = {
  name: " Ada ",
  email: "ada@example.org",
  message: "Hello\nJeremiah",
};
const submission = { ...draft, token: "challenge-token" };
const verified = {
  success: true,
  action: "contact",
  hostname: "portfolio.test",
};
const origin = "https://portfolio.test";
let client = 0;

function submit(
  body: unknown = submission,
  headers: Record<string, string> = {},
) {
  return POST(
    new Request(origin + "/api/contact", {
      method: "POST",
      headers: {
        origin,
        "content-type": "application/json; charset=utf-8",
        "x-vercel-forwarded-for": "192.0.2." + client,
        ...headers,
      },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

beforeEach(() => {
  client++;
  vi.stubEnv("VERCEL", "1");
  vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "site");
  vi.stubEnv("TURNSTILE_SECRET_KEY", "secret");
  vi.stubEnv("RESEND_API_KEY", "test-only");
  vi.stubEnv("CONTACT_FROM_EMAIL", "forms@example.org");
  vi.stubEnv("CONTACT_TO_EMAIL", "recipient@example.org");
  vi.stubGlobal("fetch", verify);
  verify.mockImplementation(async () => Response.json(verified));
  send.mockResolvedValue({ data: { id: "test-id" }, error: null });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.resetAllMocks();
  vi.useRealTimers();
});

describe("contact form", () => {
  it("trims the draft and rejects missing or unsafe fields", () => {
    expect(contactDraft.parse(draft).name).toBe("Ada");
    for (const overrides of [
      { name: "  " },
      { name: "Ada\r\nBcc: a@example.org" },
      { email: "missing-domain" },
      { message: "  " },
      { message: "a".repeat(3001) },
    ]) {
      expect(contactDraft.safeParse({ ...draft, ...overrides }).success).toBe(
        false,
      );
    }
  });

  it("reports only readiness and fails closed without server credentials", async () => {
    expect(await GET().json()).toEqual({ enabled: true });
    vi.stubEnv("RESEND_API_KEY", undefined);
    expect(await GET().json()).toEqual({ enabled: false });
    expect((await submit()).status).toBe(503);
    expect(verify).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });

  it("rejects malformed inputs before verification", async () => {
    expect((await submit("{")).status).toBe(400);
    expect((await submit(draft)).status).toBe(400);
    expect((await submit({ ...submission, to: "x@example.org" })).status).toBe(
      400,
    );
    expect(
      (await submit({ ...submission, token: "a".repeat(2049) })).status,
    ).toBe(400);
    expect(
      (await submit(submission, { origin: "https://example.org" })).status,
    ).toBe(403);
    expect(
      (await submit(submission, { "content-type": "text/plain" })).status,
    ).toBe(415);
    expect(verify).not.toHaveBeenCalled();
  });

  it("enforces the byte limit regardless of declared length", async () => {
    expect(
      (await submit(submission, { "content-length": "16385" })).status,
    ).toBe(413);
    expect(
      (await submit("🛰".repeat(5000), { "content-length": "10" })).status,
    ).toBe(413);
    expect(verify).not.toHaveBeenCalled();
  });

  it.each([
    { success: false },
    { action: "other" },
    { hostname: "elsewhere.test" },
  ])("rejects an invalid Turnstile result %o", async (overrides) => {
    verify.mockResolvedValueOnce(Response.json({ ...verified, ...overrides }));
    expect((await submit()).status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });

  it("uses a fixed recipient and accepts a message only when Resend returns an ID", async () => {
    const response = await submit();
    expect(response.status).toBe(202);
    expect(await response.json()).toEqual({ accepted: true });
    expect(verify.mock.calls[0][1].body.get("response")).toBe(submission.token);
    expect(send).toHaveBeenCalledWith(
      {
        from: "forms@example.org",
        to: "recipient@example.org",
        replyTo: draft.email,
        subject: "Portfolio inquiry",
        text: "Hello\nJeremiah\n\nAda\nada@example.org",
      },
      {
        idempotencyKey: expect.stringMatching(/^contact\/[a-f0-9]{64}$/),
        signal: expect.any(AbortSignal),
      },
    );
  });

  it("handles verification outages, provider errors and incomplete responses", async () => {
    verify.mockRejectedValueOnce(new Error("private"));
    expect((await submit()).status).toBe(502);
    expect(send).not.toHaveBeenCalled();
    send.mockResolvedValueOnce({ error: { message: "private" } });
    const error = await submit();
    expect(error.status).toBe(502);
    expect(await error.text()).not.toContain("private");
    send.mockResolvedValueOnce({ data: {} });
    expect((await submit()).status).toBe(502);
  });

  it("limits attempts by trusted address and releases expired buckets", async () => {
    vi.useFakeTimers();
    for (let i = 0; i < 5; i++) expect((await submit(draft)).status).toBe(400);
    const blocked = await submit(submission, {
      "x-forwarded-for": "203.0.113.222",
    });
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("retry-after")).toBe("600");
    expect(
      (await submit(draft, { "x-vercel-forwarded-for": "203.0.113.223" }))
        .status,
    ).toBe(400);
    vi.advanceTimersByTime(600000);
    expect((await submit(draft)).status).toBe(400);
  });

  it("ignores untrusted forwarded client addresses outside Vercel", async () => {
    vi.stubEnv("VERCEL", undefined);
    for (let i = 1; i <= 5; i++) {
      expect(
        (await submit(draft, { "x-vercel-forwarded-for": "192.0.2." + i }))
          .status,
      ).toBe(400);
    }
    expect((await submit(submission)).status).toBe(429);
    expect(verify).not.toHaveBeenCalled();
    expect(send).not.toHaveBeenCalled();
  });

  it("rejects a non-2xx verification response even with a success body", async () => {
    verify.mockResolvedValueOnce(Response.json(verified, { status: 503 }));
    expect((await submit()).status).toBe(502);
    expect(send).not.toHaveBeenCalled();
  });
});
