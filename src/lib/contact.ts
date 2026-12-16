import { z } from "zod";

export const contactLimits = { name: 100, email: 254, message: 3000 };

export const contactDraft = z.strictObject({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(contactLimits.name, "Use 100 characters or fewer.")
    .regex(/^[^\p{Cc}\p{Cs}\p{Zl}\p{Zp}]*$/u, "Enter your name on one line."),
  email: z
    .string()
    .trim()
    .max(contactLimits.email, "Use a shorter email address.")
    .pipe(z.email("Enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(1, "Write a message.")
    .max(contactLimits.message, "Use 3,000 characters or fewer.")
    .regex(
      /^(?:[^\p{Cc}\p{Cs}]|[\r\n\t])*$/u,
      "Remove unsupported characters.",
    ),
});

export const contactSubmission = contactDraft.extend({
  token: z.string().min(1).max(2048).regex(/^\S+$/u),
});

export type ContactDraft = z.infer<typeof contactDraft>;

export function formatMessage({ name, email, message }: ContactDraft) {
  return [message, "", name, email].join("\n");
}
