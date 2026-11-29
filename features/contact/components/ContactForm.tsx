"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { submitContact } from "../api/submitContact";
import {
  CONTACT_LIMITS,
  contactSchema,
  type ContactFormState,
  type ContactInput,
} from "../schema";

const INITIAL_CONTACT_FORM_STATE: ContactFormState = {
  status: "idle",
  errors: {},
  values: { name: "", email: "", message: "" },
};

/**
 * Contact form card using react-hook-form + Zod client validation,
 * backed by a Next.js server action with honeypot spam protection.
 */
export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(data: ContactInput) {

    const formData = new FormData();
    formData.set("name", data.name);
    formData.set("email", data.email);
    formData.set("message", data.message);
    formData.set("website", data.website ?? "");

    const result = await submitContact(INITIAL_CONTACT_FORM_STATE, formData);

    if (result.status === "success") {
      reset();
      toast.add({
        title: "Message sent",
        description: result.message,
        type: "success",
      });
      return;
    }

    if (result.errors.name) {
      setError("name", { type: "server", message: result.errors.name });
    }
    if (result.errors.email) {
      setError("email", { type: "server", message: result.errors.email });
    }
    if (result.errors.message) {
      setError("message", { type: "server", message: result.errors.message });
    }
    if (result.message) {
      setError("message", { type: "server", message: result.message });
    }
  }

  return (
    <div className="rounded-lg border border-border-subtle bg-surface-elevated p-6 shadow-soft md:p-8">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Honeypot — hidden from humans */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">
            Website
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              {...register("website")}
            />
          </label>
        </div>

        <FieldGroup className="gap-5">
          
          <Field
            className="gap-1.5"
            data-invalid={errors.name ? "true" : undefined}
          >
            <FieldLabel
              htmlFor="contact-name"
              className="gap-1 text-text-primary"
            >
              Name
              <span aria-hidden="true" className="text-destructive">
                *
              </span>
            </FieldLabel>
            <Input
              id="contact-name"
              type="text"
              required
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="Your name"
              autoComplete="off"
              className="h-10 rounded-md bg-background"
              {...register("name")}
            />
            {errors.name && (
              <FieldError
                id="contact-name-error"
                className="text-small leading-snug"
              >
                {errors.name.message}
              </FieldError>
            )}
          </Field>

          <Field
            className="gap-1.5"
            data-invalid={errors.email ? "true" : undefined}
          >
            <FieldLabel
              htmlFor="contact-email"
              className="gap-1 text-text-primary"
            >
              Email
              <span aria-hidden="true" className="text-destructive">
                *
              </span>
            </FieldLabel>
            <Input
              id="contact-email"
              type="email"
              required
              aria-invalid={errors.email ? "true" : undefined}
              aria-describedby={
                errors.email ? "contact-email-error" : undefined
              }
              placeholder="you@example.com"
              autoComplete="off"
              className="h-10 rounded-md bg-background"
              {...register("email")}
            />
            {errors.email && (
              <FieldError
                id="contact-email-error"
                className="text-small leading-snug"
              >
                {errors.email.message}
              </FieldError>
            )}
          </Field>

          <Field
            className="gap-1.5"
            data-invalid={errors.message ? "true" : undefined}
          >
            <FieldLabel
              htmlFor="contact-message"
              className="gap-1 text-text-primary"
            >
              Message
              <span aria-hidden="true" className="text-destructive">
                *
              </span>
            </FieldLabel>
            <Textarea
              id="contact-message"
              required
              maxLength={CONTACT_LIMITS.MESSAGE_MAX}
              rows={5}
              aria-invalid={errors.message ? "true" : undefined}
              aria-describedby={
                errors.message ? "contact-message-error" : undefined
              }
              placeholder="Tell me about the project or role…"
              className="min-h-32 resize-y rounded-md bg-background"
              {...register("message")}
            />
            {errors.message && (
              <FieldError
                id="contact-message-error"
                className="text-small leading-snug"
              >
                {errors.message.message}
              </FieldError>
            )}
          </Field>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="min-h-11 w-full rounded-md px-6 text-base"
          >
            <Send aria-hidden="true" data-icon="inline-start" />
            <span>{isSubmitting ? "Sending…" : "Send message"}</span>
          </Button>
        </FieldGroup>
      </form>
    </div>
  );
}
