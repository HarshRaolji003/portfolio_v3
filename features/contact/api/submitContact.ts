"use server";

import { Resend } from "resend";
import { z } from "zod";
import { CONTACT_EMAIL } from "../data";
import { contactSchema, type ContactFormState } from "../schema";

const ONBOARDING_FROM_EMAIL = "onboarding@resend.dev";

function readField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n<>"]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function formatMessageHtml(message: string): string {
  return escapeHtml(message).replace(/\r?\n/g, "<br />");
}

/**
 * Validates contact form submissions on the server with Zod,
 * filters honeypot spam, and sends the message via Resend.
 */
export async function submitContact(
  _prevState: ContactFormState,
  formData: FormData,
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

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      status: "error",
      message:
        "Email service is currently unavailable. Please email me directly.",
      errors: {},
      values: rawValues,
    };
  }

  const resend = new Resend(apiKey);
  const safeName = sanitizeHeaderText(parsed.data.name) || "Portfolio Visitor";

  try {
    const { data, error } = await resend.emails.send({
      from: `${safeName} <${ONBOARDING_FROM_EMAIL}>`,
      to: [CONTACT_EMAIL],
      subject: `[Portfolio] ${safeName} - ${parsed.data.email}`,
      html: formatMessageHtml(parsed.data.message),
    });

    if (error) {
      return {
        status: "error",
        message: "Something went wrong sending your message.",
        errors: {},
        values: rawValues,
      };
    }

    return {
      status: "success",
      message: "Thanks for reaching out. I'll get back to you soon.",
      errors: {},
      values: { name: "", email: "", message: "" },
    };
  } catch (networkError) {
    return {
      status: "error",
      message: "Something went wrong sending your message.",
      errors: {},
      values: rawValues,
    };
  }
}
