"use client";

import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { padNumber } from "@/utils/format";
import {
  CONTACT_METHODS,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
} from "./contactData";

const TOTAL_STEPS = 7;

const INITIAL_FORM = {
  fullName: "",
  email: "",
  phone: "",
  inquiry: "",
  budget: "",
  timeline: "",
  state: "",
  contactMethod: "Email",
  message: "",
};

function ArrowRightIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ArrowLeftIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12H5" />
      <path d="m12 19-7-7 7-7" />
    </svg>
  );
}

const underlineInputClass =
  "contact-underline-input mt-8 sm:mt-10 w-full rounded-none border-b border-line bg-transparent pb-3 text-2xl sm:text-3xl font-light text-ink placeholder:text-muted/40 transition-colors focus:border-terracotta focus:outline-none";

export default function ContactSection() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!submitted && step !== 6) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [step, submitted]);

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  }

  function validateStep(currentStep) {
    if (currentStep === 1 && !form.fullName.trim()) {
      return "Please enter your full name.";
    }
    if (currentStep === 2) {
      const trimmed = form.email.trim();
      if (!trimmed) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Please enter a valid email address.";
      }
    }
    if (currentStep === 3 && !form.phone.trim()) {
      return "Please enter your phone number.";
    }
    if (currentStep === 4 && !form.inquiry.trim()) {
      return "Please share what your inquiry is about.";
    }
    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const stepError = validateStep(step);
    if (stepError) {
      setError(stepError);
      return;
    }

    if (step < TOTAL_STEPS) {
      setStep((prev) => prev + 1);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Project Inquiry from ${form.fullName.trim()}`,
          from_name: siteConfig.name,
          ...form,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error("Form submission failed");
      }
      setSubmitted(true);
    } catch {
      setError(
        `Something went wrong. Please try again or email us directly at ${siteConfig.email}.`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleBack() {
    setError("");
    setStep((prev) => Math.max(1, prev - 1));
  }

  function handleTextareaKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setStep(1);
    setError("");
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <section
        aria-live="polite"
        className="contact-section-surface flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center border-t border-line px-6 text-center"
      >
        <div className="mx-auto w-full max-w-3xl">
          <p className="mb-4 text-[10px] uppercase tracking-widest text-muted/70 sm:text-xs">
            Inquiry Submitted
          </p>
          <h2 className="contact-question-h2 contact-success-h2 text-3xl leading-tight sm:text-5xl">
            Request received!
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            We&apos;ve captured your details, {form.fullName.trim()}. Our team
            will contact you within 24 hours via {form.contactMethod}.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={handleReset}
              className="btn inline-flex cursor-pointer !px-8"
            >
              Send another request
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="contact-section"
      aria-labelledby="contact-step-heading"
      className="contact-section-surface scroll-mt-16 flex min-h-[calc(100svh-4rem)] flex-col border-t border-line"
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className="flex flex-1 flex-col justify-center py-12"
      >
        <div className="mx-auto w-full max-w-3xl px-6">
          {/* Top header & progress bar */}
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-muted/70 sm:text-xs">
            <span>Start a project</span>
            <span>
              {padNumber(step)} / {padNumber(TOTAL_STEPS)}
            </span>
          </div>

          <div
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={TOTAL_STEPS}
            aria-valuenow={step}
            className="mt-3 mb-10 h-px w-full bg-line sm:mb-14"
          >
            <div
              className="h-full bg-terracotta transition-all duration-300"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>

          {/* Step questions */}
          {step === 1 && (
            <div>
              <h2
                id="contact-step-heading"
                className="contact-question-h2 text-3xl leading-tight sm:text-5xl"
              >
                Please enter your full name
              </h2>
              <input
                ref={inputRef}
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={form.fullName}
                onChange={(e) => updateField("fullName", e.target.value)}
                placeholder="Your full name"
                className={underlineInputClass}
              />
            </div>
          )}

          {step === 2 && (
            <div>
              <h2
                id="contact-step-heading"
                className="contact-question-h2 text-3xl leading-tight sm:text-5xl"
              >
                Please enter your email address
              </h2>
              <input
                ref={inputRef}
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="you@company.com"
                className={underlineInputClass}
              />
              <p className="mt-3 text-[10px] uppercase tracking-widest text-muted/70">
                Or reach us directly at {siteConfig.email}
              </p>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2
                id="contact-step-heading"
                className="contact-question-h2 text-3xl leading-tight sm:text-5xl"
              >
                Please enter your phone number
              </h2>
              <input
                ref={inputRef}
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="+91 99638 48414"
                className={underlineInputClass}
              />
            </div>
          )}

          {step === 4 && (
            <div>
              <h2
                id="contact-step-heading"
                className="contact-question-h2 text-3xl leading-tight sm:text-5xl"
              >
                What is your inquiry about?
              </h2>
              <input
                ref={inputRef}
                id="inquiry"
                name="inquiry"
                type="text"
                required
                value={form.inquiry}
                onChange={(e) => updateField("inquiry", e.target.value)}
                placeholder="Web App, Mobile App, Cloud, DevOps..."
                className={underlineInputClass}
              />
            </div>
          )}

          {step === 5 && (
            <div>
              <h2
                id="contact-step-heading"
                className="contact-question-h2 text-3xl leading-tight sm:text-5xl"
              >
                Project budget, timeline &amp; location{" "}
                <span className="text-muted/60">(optional)</span>
              </h2>
              <div className="mt-8 grid gap-6 sm:mt-10 sm:grid-cols-3">
                <input
                  ref={inputRef}
                  id="budget"
                  name="budget"
                  type="text"
                  value={form.budget}
                  onChange={(e) => updateField("budget", e.target.value)}
                  placeholder="₹50k - ₹2L"
                  aria-label="Project budget"
                  className="contact-underline-input w-full rounded-none border-b border-line bg-transparent pb-3 text-xl font-light text-ink placeholder:text-muted/40 transition-colors focus:border-terracotta focus:outline-none sm:text-2xl"
                />
                <input
                  id="timeline"
                  name="timeline"
                  type="text"
                  value={form.timeline}
                  onChange={(e) => updateField("timeline", e.target.value)}
                  placeholder="2 Months"
                  aria-label="Project timeline"
                  className="contact-underline-input w-full rounded-none border-b border-line bg-transparent pb-3 text-xl font-light text-ink placeholder:text-muted/40 transition-colors focus:border-terracotta focus:outline-none sm:text-2xl"
                />
                <input
                  id="state"
                  name="state"
                  type="text"
                  value={form.state}
                  onChange={(e) => updateField("state", e.target.value)}
                  placeholder="Rajahmundry, AP"
                  aria-label="State or location"
                  className="contact-underline-input w-full rounded-none border-b border-line bg-transparent pb-3 text-xl font-light text-ink placeholder:text-muted/40 transition-colors focus:border-terracotta focus:outline-none sm:text-2xl"
                />
              </div>
            </div>
          )}

          {step === 6 && (
            <div>
              <h2
                id="contact-step-heading"
                className="contact-question-h2 text-3xl leading-tight sm:text-5xl"
              >
                Preferred contact method
              </h2>
              <div className="mt-8 grid grid-cols-3 gap-3 sm:mt-10">
                {CONTACT_METHODS.map((method) => {
                  const selected = form.contactMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => updateField("contactMethod", method)}
                      aria-pressed={selected}
                      className={`cursor-pointer border px-4 py-3 text-xs uppercase tracking-wider transition-colors ${selected
                        ? "border-terracotta bg-terracotta text-white"
                        : "border-line bg-transparent text-ink hover:border-ink"
                        }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 7 && (
            <div>
              <h2
                id="contact-step-heading"
                className="contact-question-h2 text-3xl leading-tight sm:text-5xl"
              >
                Tell us about your vision{" "}
                <span className="text-muted/60">(optional)</span>
              </h2>
              <textarea
                ref={inputRef}
                id="message"
                name="message"
                rows={2}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                onKeyDown={handleTextareaKeyDown}
                placeholder="Tell us what you're building or how we can help"
                className={`${underlineInputClass} resize-none`}
              />
              <p className="mt-3 text-[10px] uppercase tracking-widest text-muted/70">
                Or reach us via {siteConfig.email} · {siteConfig.phone}
              </p>
            </div>
          )}

          {error && (
            <p role="alert" className="mt-3 text-xs text-terracotta">
              {error}
            </p>
          )}

          {/* Action row */}
          <div className="mt-8 flex items-center justify-between sm:mt-10">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex cursor-pointer items-center gap-2 text-xs uppercase tracking-wider text-muted transition-colors hover:text-ink"
              >
                <ArrowLeftIcon />
                <span className="hidden sm:inline">Back</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-5">
              {step < TOTAL_STEPS && (
                <span className="hidden text-[10px] uppercase tracking-widest text-muted/60 sm:inline">
                  Press Enter ↵
                </span>
              )}

              {/* Mobile action button */}
              <button
                type="submit"
                disabled={submitting}
                aria-label={
                  step === TOTAL_STEPS ? "Send request" : "Continue"
                }
                className="inline-flex cursor-pointer items-center gap-2 px-3 py-2.5 text-sm uppercase tracking-wider text-ink transition-opacity disabled:opacity-50 sm:hidden"
              >
                {step === TOTAL_STEPS ? (
                  submitting ? (
                    "Sending..."
                  ) : (
                    "Send request"
                  )
                ) : (
                  <ArrowRightIcon />
                )}
              </button>

              {/* Desktop action button */}
              <button
                type="submit"
                disabled={submitting}
                className="btn hidden cursor-pointer !px-12 disabled:opacity-50 sm:inline-flex"
              >
                {step === TOTAL_STEPS
                  ? submitting
                    ? "Sending..."
                    : "Send request"
                  : "Continue"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}
