"use client";

import { useMemo, useState } from "react";

import { type Locale, copy, services } from "@/app/lib/content";

type ContactFormProps = {
  locale: Locale;
};

type FormState = {
  name: string;
  email: string;
  phone: string;
  weddingDate: string;
  location: string;
  guestCount: string;
  budgetRange: string;
  serviceInterested: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  weddingDate: "",
  location: "",
  guestCount: "",
  budgetRange: "",
  serviceInterested: "",
  message: "",
};

export function ContactForm({ locale }: ContactFormProps) {
  const labels = copy[locale].contact.form;
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const emailInvalid = useMemo(
    () => Boolean(form.email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email),
    [form.email],
  );

  function updateField(name: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
    if (status === "error") {
      setStatus("idle");
      setError("");
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.serviceInterested || !form.message || emailInvalid) {
      setStatus("error");
      setError(labels.error);
      return;
    }

    setStatus("submitting");
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, locale }),
    });

    if (!response.ok) {
      setStatus("error");
      setError(labels.error);
      return;
    }

    setStatus("success");
    setForm(initialState);
  }

  return (
    <form className="inquiry-form" onSubmit={onSubmit} noValidate>
      <FormField label={labels.name} required>
        <input
          autoComplete="name"
          name="name"
          required
          type="text"
          value={form.name}
          onChange={(event) => updateField("name", event.target.value)}
        />
      </FormField>
      <FormField label={labels.email} required>
        <input
          autoComplete="email"
          aria-invalid={emailInvalid}
          name="email"
          required
          type="email"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
        />
      </FormField>
      <FormField label={labels.phone} required>
        <input
          autoComplete="tel"
          name="phone"
          required
          type="tel"
          value={form.phone}
          onChange={(event) => updateField("phone", event.target.value)}
        />
      </FormField>
      <FormField label={labels.weddingDate}>
        <input
          name="weddingDate"
          type="date"
          value={form.weddingDate}
          onChange={(event) => updateField("weddingDate", event.target.value)}
        />
      </FormField>
      <FormField label={labels.location}>
        <input
          name="location"
          type="text"
          value={form.location}
          onChange={(event) => updateField("location", event.target.value)}
        />
      </FormField>
      <FormField label={labels.guestCount}>
        <input
          inputMode="numeric"
          name="guestCount"
          type="text"
          value={form.guestCount}
          onChange={(event) => updateField("guestCount", event.target.value)}
        />
      </FormField>
      <FormField label={labels.budgetRange}>
        <select
          name="budgetRange"
          value={form.budgetRange}
          onChange={(event) => updateField("budgetRange", event.target.value)}
        >
          <option value="">Select</option>
          <option value="under-50k">Under $50k</option>
          <option value="50k-100k">$50k - $100k</option>
          <option value="100k-250k">$100k - $250k</option>
          <option value="250k-plus">$250k+</option>
        </select>
      </FormField>
      <FormField label={labels.serviceInterested} required>
        <select
          name="serviceInterested"
          required
          value={form.serviceInterested}
          onChange={(event) => updateField("serviceInterested", event.target.value)}
        >
          <option value="">Select</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug}>
              {service.title[locale]}
            </option>
          ))}
        </select>
      </FormField>
      <FormField label={labels.message} required wide>
        <textarea
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
        />
      </FormField>

      <div className="form-submit-row">
        <button className="button button-primary" disabled={status === "submitting"} type="submit">
          {status === "submitting" ? "Sending..." : labels.submit}
        </button>
        <p className="form-status" role="status" aria-live="polite">
          {status === "success" ? labels.success : error}
        </p>
      </div>
    </form>
  );
}

function FormField({
  children,
  label,
  required,
  wide,
}: {
  children: React.ReactNode;
  label: string;
  required?: boolean;
  wide?: boolean;
}) {
  return (
    <label className={wide ? "field field-wide" : "field"}>
      <span>
        {label}
        {required ? <em aria-hidden="true">*</em> : null}
      </span>
      {children}
    </label>
  );
}
