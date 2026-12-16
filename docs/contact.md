# Contact form

The form at `/contact` works without a provider account. It offers **Copy draft** when configuration is incomplete, the readiness check fails or Turnstile cannot load. The visitor can paste the message into LinkedIn. If clipboard access fails, a read-only text area exposes the draft for manual copying. The browser keeps the draft in memory until the visitor leaves or refreshes the page.

## Enable email

Use an untracked `.env.local` file for local development or configure the appropriate deployment environment. Leave the values unset for draft-only operation.

| Variable                         | Value                                                                                                |
| -------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public key for the site's Cloudflare Turnstile widget. Include each intended hostname on the widget. |
| `TURNSTILE_SECRET_KEY`           | Server-side secret for the same widget.                                                              |
| `RESEND_API_KEY`                 | Server-side Resend API key with permission to send from the verified domain.                         |
| `CONTACT_FROM_EMAIL`             | Plain sender address on that verified domain. Omit display names and angle brackets.                 |
| `CONTACT_TO_EMAIL`               | Single private recipient address.                                                                    |

Restart the development server after editing environment values. Rebuild for a new public site key. The sender and recipient stay on the server. For provider setup, consult [Resend's Next.js guide](https://resend.com/docs/send-with-nextjs) and [Cloudflare's server validation guide](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/).

## Delivery behavior

- `GET /api/contact` reports one boolean, `enabled`. It checks that the five values are present and both email addresses pass validation. It makes no provider requests.
- `POST /api/contact` accepts JSON with `name`, `email`, `message` and `token`. The server checks the request origin when present, enforces a 16 KiB stream limit and validates the fields with Zod. The message limit is 3,000 characters.
- The server checks the Turnstile token with Cloudflare and requires the action `contact` and the request hostname. It sends plain text through Resend with the visitor's email as the reply address. A hash of the token supplies the email idempotency key. The application stores no message history.
- HTTP 202 means Resend returned a message ID. Inbox delivery still depends on the receiving mail server. Provider failures leave the visitor's draft intact. A timeout can mean acceptance is uncertain, so check the provider log before repeating a manual delivery test.

## Rate limits

Each running server instance counts up to five attempts per ten-minute window per client address, with a maximum of 2,048 active buckets. HTTP 429 includes a `Retry-After` header. On Vercel the application reads [the platform-provided client IP](https://vercel.com/docs/headers/request-headers#x-vercel-forwarded-for). Other environments and requests without a trusted IP share a single bucket. Keep `VERCEL` unset on other hosts.

This in-memory limit resets on a cold start and runs independently on each instance. Configure an edge rule for `POST /api/contact` or use a shared rate limiter if you need enforcement across replicas.

## Verify without sending mail

Run `npm test` to exercise schema validation, missing configuration, body limits, token checks, provider responses and rate limiting. The contact suite mocks both providers. In a browser without credentials, try invalid fields, then copy a valid draft. No message is posted to Resend in this mode. A live delivery test needs separate authorization and configured credentials.
