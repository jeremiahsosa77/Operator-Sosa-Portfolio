"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { Check, Copy, LoaderCircle, Send } from "lucide-react";
import {
  contactDraft,
  contactLimits,
  formatMessage,
  type ContactDraft,
} from "@/lib/contact";
import styles from "./ContactForm.module.css";

const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const fields = [
  { name: "name", label: "Name", placeholder: "Your name" },
  { name: "email", label: "Email", placeholder: "you@company.com" },
  {
    name: "message",
    label: "Message",
    placeholder: "What would you like to discuss?",
  },
] as const;
type Errors = Partial<Record<keyof ContactDraft, string[]>>;
type Notice = { error: boolean; text: string };

function rejection(response: Response) {
  switch (response.status) {
    case 400:
    case 413:
      return "Check your details and shorten the message before trying again.";
    case 403:
      return "Verification failed. Please complete the security check again.";
    case 429: {
      const minutes =
        Math.ceil(Number(response.headers.get("Retry-After")) / 60) || 1;
      return (
        "Too many attempts. Try again in " +
        minutes +
        (minutes === 1 ? " minute." : " minutes.")
      );
    }
    default:
      return "We couldn’t confirm submission. Please try again later.";
  }
}

export default function ContactForm() {
  const [mode, setMode] = useState<"checking" | "draft" | "send">("checking");
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState<Notice | null>(null);
  const [manualCopy, setManualCopy] = useState("");
  const [busy, setBusy] = useState(false);
  const [length, setLength] = useState(0);
  const [token, setToken] = useState("");
  const [widgetLoaded, setWidgetLoaded] = useState(false);
  const widget = useRef<TurnstileInstance>(null);

  useEffect(() => {
    let active = true;
    async function checkDelivery() {
      try {
        const response = await fetch("/api/contact", {
          cache: "no-store",
          signal: AbortSignal.timeout(5000),
        });
        const enabled =
          siteKey && response.ok && (await response.json()).enabled === true;
        if (active) setMode(enabled ? "send" : "draft");
      } catch {
        if (active) setMode("draft");
      }
    }
    void checkDelivery();
    return () => {
      active = false;
    };
  }, []);

  // Some blockers leave the script pending without an error. Stop waiting for
  // its first render, but give the visitor as long as needed to solve a check.
  useEffect(() => {
    if (mode !== "send" || widgetLoaded) return;
    const timeout = window.setTimeout(() => setMode("draft"), 10000);
    return () => window.clearTimeout(timeout);
  }, [mode, widgetLoaded]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || mode === "checking" || (mode === "send" && !token)) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const parsed = contactDraft.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    });
    setNotice(null);
    if (!parsed.success) {
      const issues = parsed.error.flatten().fieldErrors;
      setErrors(issues);
      const firstInvalid = form.elements.namedItem(Object.keys(issues)[0]);
      if (firstInvalid instanceof HTMLElement) firstInvalid.focus();
      return;
    }
    setErrors({});
    setBusy(true);
    if (mode === "draft") {
      const text = formatMessage(parsed.data);
      try {
        await navigator.clipboard.writeText(text);
        setManualCopy("");
        setNotice({
          error: false,
          text: "Draft copied. Paste it into LinkedIn and send it there.",
        });
      } catch {
        setManualCopy(text);
        setNotice({
          error: true,
          text: "Clipboard access is blocked. Copy the draft below.",
        });
      } finally {
        setBusy(false);
      }
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, token }),
        signal: AbortSignal.timeout(20000),
      });
      if (
        response.status === 202 &&
        (await response.json()).accepted === true
      ) {
        form.reset();
        setLength(0);
        setNotice({
          error: false,
          text: "Thanks. Your message was accepted for delivery.",
        });
      } else if (response.status === 503) {
        setMode("draft");
      } else {
        setNotice({ error: true, text: rejection(response) });
      }
    } catch {
      setNotice({
        error: true,
        text: "We couldn’t confirm submission. Check your connection.",
      });
    } finally {
      setBusy(false);
      setToken("");
      widget.current?.reset();
    }
  }

  const pending = busy || mode === "checking";
  const Icon = pending
    ? LoaderCircle
    : notice && !notice.error
      ? Check
      : mode === "draft"
        ? Copy
        : Send;
  const action = mode === "draft" ? "Copy draft" : "Send message";
  const help =
    mode === "draft"
      ? "Direct sending is offline. Copy your draft to share via LinkedIn."
      : !token && mode === "send"
        ? "Waiting for security verification."
        : "";

  return (
    <form
      className={styles.form}
      aria-label="Contact Jeremiah Sosa"
      aria-busy={busy}
      method="post"
      action="/api/contact"
      onSubmit={submit}
      noValidate
    >
      {fields.map(({ name, label, placeholder }) => {
        const error = errors[name]?.[0];
        const props = {
          id: "contact-" + name,
          name,
          required: true,
          readOnly: busy,
          placeholder,
          maxLength: contactLimits[name],
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? "error-" + name : undefined,
        };
        return (
          <div
            key={name}
            className={styles.field}
            onInput={() => {
              setErrors((prev) => ({ ...prev, [name]: undefined }));
              setNotice(null);
              setManualCopy("");
            }}
          >
            <label htmlFor={props.id}>
              {label}
              {name === "message" && (
                <span aria-hidden="true">
                  {length} / {contactLimits.message}
                </span>
              )}
            </label>
            {name === "message" ? (
              <textarea
                {...props}
                rows={5}
                onChange={(event) =>
                  setLength(event.currentTarget.value.length)
                }
              />
            ) : (
              <input
                {...props}
                type={name === "email" ? "email" : "text"}
                autoComplete={name}
              />
            )}
            {error && (
              <p className={styles.error} id={"error-" + name} role="alert">
                {error}
              </p>
            )}
          </div>
        );
      })}
      {mode === "send" && siteKey && (
        <Turnstile
          ref={widget}
          siteKey={siteKey}
          options={{
            action: "contact",
            theme: "dark",
            size: "compact",
            appearance: "interaction-only",
          }}
          scriptOptions={{ onError: () => setMode("draft") }}
          onWidgetLoad={() => setWidgetLoaded(true)}
          onSuccess={setToken}
          onExpire={() => setToken("")}
          onTimeout={() => setToken("")}
          onUnsupported={() => setMode("draft")}
          onError={() => setMode("draft")}
        />
      )}
      <div className={styles.footer}>
        <button
          className={styles.submit}
          type="submit"
          aria-describedby="contact-status"
          disabled={pending || (mode === "send" && !token)}
        >
          <Icon
            size={17}
            strokeWidth={2.25}
            aria-hidden="true"
            className={pending ? styles.spin : ""}
          />
          {mode === "checking"
            ? "Preparing"
            : busy
              ? mode === "draft"
                ? "Copying"
                : "Sending"
              : action}
        </button>
        <p
          role="status"
          id="contact-status"
          className={notice?.error ? styles.error : styles.help}
        >
          {notice?.text ?? help}
        </p>
      </div>
      {manualCopy && (
        <textarea
          aria-label="Draft to copy"
          readOnly
          rows={5}
          onFocus={(event) => event.currentTarget.select()}
          value={manualCopy}
        />
      )}
      <noscript>
        Use LinkedIn to send your message when JavaScript is disabled.
      </noscript>
    </form>
  );
}
