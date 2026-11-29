"use server";

import { z } from "zod";
import {
  contactSchema,
  type ContactFormState,
} from "../schema";

function readField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/**
 * Validates contact form submissions on the server with Zod and handles honeypot filtering.
 *
 * TODO: Wire up actual email delivery (e.g., Resend or Web3Forms) using parsed.data.
 */
export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const website = readField(formData, "website");
  const rawValues = {
    name: readField(formData, "name"),
    email: readField(formData, "email"),
    message: readField(formData, "message"),
  };

  // Honeypot triggered — return fake success and send nothing
  if (website.length > 0) {
    return {
      status: "success",
      message: "Thanks for reaching out. I'll get back to you soon.",
      errors: {},
      values: { name: "", email: "", message: "" },
    };
  }

  const parsed = contactSchema.safeParse({
    ...rawValues,
    website,
  });

  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    return {
      status: "error",
      errors: {
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
        message: fieldErrors.message?.[0],
      },
      values: rawValues,
    };
  }

  try {
    // TODO: Send parsed.data ({ name, email, message }) via Resend or another provider.
    console.log("Validated contact submission:", {
      name: parsed.data.name,
      email: parsed.data.email,
      messageLength: parsed.data.message.length,
    });

    return {
      status: "success",
      message: "Thanks for reaching out. I'll get back to you soon.",
      errors: {},
      values: { name: "", email: "", message: "" },
    };
  } catch {
    return {
      status: "error",
      message: "Something went wrong sending your message.",
      errors: {},
      values: rawValues,
    };
  }
}
