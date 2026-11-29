import { z } from "zod";

export const CONTACT_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 100,
  EMAIL_MAX: 254,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 4000,
} as const;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(
      CONTACT_LIMITS.NAME_MIN,
      `Please enter your name.`
    )
    .max(
      CONTACT_LIMITS.NAME_MAX,
      `Name cannot exceed ${CONTACT_LIMITS.NAME_MAX} characters.`
    ),
  email: z
    .string()
    .trim()
    .max(
      CONTACT_LIMITS.EMAIL_MAX,
      `Email address cannot exceed ${CONTACT_LIMITS.EMAIL_MAX} characters.`
    )
    .pipe(z.email("Please enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(
      CONTACT_LIMITS.MESSAGE_MIN,
      `Message must be at least ${CONTACT_LIMITS.MESSAGE_MIN} characters.`
    )
    .max(
      CONTACT_LIMITS.MESSAGE_MAX,
      `Message cannot exceed ${CONTACT_LIMITS.MESSAGE_MAX.toLocaleString()} characters.`
    ),
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message?: string;
  errors: Partial<Record<"name" | "email" | "message", string>>;
  values: {
    name: string;
    email: string;
    message: string;
  };
}
