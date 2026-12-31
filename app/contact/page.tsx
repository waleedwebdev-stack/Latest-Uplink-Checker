"use client";

import Lottie from "lottie-react";
import { useState, type FormEvent } from "react";
import NavBar from "@/components/NavBar";
import RevealOnScroll from "@/components/RevealOnScroll";
import SiteFooter from "@/components/SiteFooter";
import contactAnimation from "./contact-animation.json";

type ContactForm = {
  name: string;
  email: string;
  subject: string;
  description: string;
};

type ContactErrors = Partial<Record<keyof ContactForm, string>>;

const EMPTY_FORM: ContactForm = { name: "", email: "", subject: "", description: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function validate(values: ContactForm): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.subject.trim()) errors.subject = "Please enter a subject.";
  if (!values.description.trim()) errors.description = "Please describe your question or issue.";
  return errors;
}

const INPUT_CLASS =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-100";

function fieldClass(hasError: boolean) {
  return `${INPUT_CLASS} ${hasError ? "border-red-300 focus:border-red-400" : "border-slate-200 focus:border-blue-500"}`;
}

export default function ContactPage() {
  const [values, setValues] = useState<ContactForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(field: keyof ContactForm, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    // No backend is connected yet, so the message is only confirmed on screen.
    setSubmitted(true);
    setValues(EMPTY_FORM);
  }

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
      <NavBar />
      <RevealOnScroll />

      <main className="flex-1">
        <section className="bg-white px-6 py-16 lg:px-12 lg:py-24">
          <div className="grid w-full items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="flex w-full items-center justify-center lg:self-center">
              <Lottie
                animationData={contactAnimation}
                loop
                autoplay
                aria-label="Animated illustration of UpLink Checker monitoring your websites"
                role="img"
                className="h-auto w-full max-w-[680px]"
              />
            </div>

            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
            >
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-700">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={fieldClass(Boolean(errors.name))}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-2 text-sm text-red-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-700">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={fieldClass(Boolean(errors.email))}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-2 text-sm text-red-600">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-subject" className="mb-2 block text-sm font-medium text-slate-700">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What is your message about?"
                    value={values.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                    className={fieldClass(Boolean(errors.subject))}
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-2 text-sm text-red-600">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-description" className="mb-2 block text-sm font-medium text-slate-700">
                    Description
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={6}
                    placeholder="Describe your question or the issue you are facing"
                    value={values.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? "contact-description-error" : undefined}
                    className={`${fieldClass(Boolean(errors.description))} resize-y`}
                  />
                  {errors.description && (
                    <p id="contact-description-error" className="mt-2 text-sm text-red-600">
                      {errors.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-slate-500" role="status">
                  {submitted ? "Thank you. Your message has been received." : ""}
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700"
                >
                  Send Message
                  <svg viewBox="0 0 24 24" className="h-4 w-4" {...stroke}>
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      <SiteFooter homeHref="/" />
    </div>
  );
}
