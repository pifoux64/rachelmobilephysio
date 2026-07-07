"use client";

import { useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import type { ContactFormLabels } from "@/types/content";

interface ContactFormProps {
  labels: ContactFormLabels;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  preferredContact: string;
  message: string;
  consent: boolean;
  website: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
  consent?: string;
  generic?: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  preferredContact: "either",
  message: "",
  consent: false,
  website: "",
};

export default function ContactForm({ labels }: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim()) newErrors.name = labels.errors.nameRequired;
    if (!formData.email.trim()) {
      newErrors.email = labels.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = labels.errors.emailInvalid;
    }
    if (!formData.phone.trim()) newErrors.phone = labels.errors.phoneRequired;
    if (!formData.message.trim()) newErrors.message = labels.errors.messageRequired;
    if (!formData.consent) newErrors.consent = labels.errors.consentRequired;
    return newErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (formData.website) return;

    setErrors({});
    setStatus("submitting");

    try {
      // PLACEHOLDER: Connect to Resend, Formspree, or another email service.
      // Replace this fetch call with your chosen provider's API endpoint.
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          preferredContact: formData.preferredContact,
          message: formData.message,
        }),
      });

      if (!response.ok) throw new Error("Submit failed");
      setStatus("success");
      setFormData(initialFormData);
    } catch {
      setStatus("error");
      setErrors({ generic: labels.errors.generic });
    }
  };

  if (status === "success") {
    return (
      <div
        className="rounded-2xl bg-white/10 p-8 text-center backdrop-blur-sm"
        role="status"
        aria-live="polite"
      >
        <h3 className="font-display text-2xl text-white">
          {labels.successTitle}
        </h3>
        <p className="mt-3 text-cream/85">{labels.successMessage}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative rounded-2xl bg-white p-6 shadow-soft md:p-8"
      aria-label={labels.submit}
    >
      {errors.generic && (
        <div
          className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
          role="alert"
        >
          {errors.generic}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="form-label">
            {labels.name}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder={labels.namePlaceholder}
            className={cn("form-input", errors.name && "form-input-error")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className="form-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="form-label">
            {labels.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder={labels.emailPlaceholder}
            className={cn("form-input", errors.email && "form-input-error")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="form-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="form-label">
            {labels.phone}
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder={labels.phonePlaceholder}
            className={cn("form-input", errors.phone && "form-input-error")}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="form-error" role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="preferredContact" className="form-label">
            {labels.preferredContact}
          </label>
          <select
            id="preferredContact"
            name="preferredContact"
            value={formData.preferredContact}
            onChange={(e) =>
              setFormData({ ...formData, preferredContact: e.target.value })
            }
            className="form-input"
          >
            <option value="phone">{labels.preferredContactOptions.phone}</option>
            <option value="email">{labels.preferredContactOptions.email}</option>
            <option value="either">{labels.preferredContactOptions.either}</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="form-label">
            {labels.message}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder={labels.messagePlaceholder}
            className={cn("form-input resize-y", errors.message && "form-input-error")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className="form-error" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              name="consent"
              checked={formData.consent}
              onChange={(e) =>
                setFormData({ ...formData, consent: e.target.checked })
              }
              className="mt-1 h-5 w-5 shrink-0 rounded border-sage/40 text-forest focus:ring-gold"
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "consent-error" : undefined}
            />
            <span className="text-sm leading-relaxed text-text-secondary">
              {labels.consent}
            </span>
          </label>
          {errors.consent && (
            <p id="consent-error" className="form-error mt-1" role="alert">
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      {/* Honeypot field — hidden from users, catches bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">{labels.honeypotLabel}</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary mt-6 w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? labels.submitting : labels.submit}
      </button>
    </form>
  );
}
