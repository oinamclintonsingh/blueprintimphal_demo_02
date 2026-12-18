"use client";

import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CONTACT_INFO } from "@/data/site";
import { buildWhatsAppUrl, cn } from "@/lib/utils";

const PROJECT_TYPES = [
  "Architecture & Construction",
  "Interior Design",
  "Modular Kitchen",
  "Custom Furniture",
  "Commercial Interior",
  "Other",
] as const;

const BUDGET_RANGES = [
  "Under ₹5 Lakhs",
  "₹5 – ₹15 Lakhs",
  "₹15 – ₹35 Lakhs",
  "₹35 – ₹75 Lakhs",
  "₹75 Lakhs+",
  "To Be Discussed",
] as const;

const TIMELINE_OPTIONS = [
  "Immediate (1–2 months)",
  "3–6 months",
  "6–12 months",
  "Exploring & Planning",
] as const;

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  projectType: string;
  projectLocation: string;
  budget: string;
  timeline: string;
  message: string;
  companyWebsite: string;
}

type FieldKey = Exclude<keyof FormValues, "companyWebsite">;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  phone: "",
  email: "",
  projectType: "",
  projectLocation: "",
  budget: "",
  timeline: "",
  message: "",
  companyWebsite: "",
};

function validateField(name: FieldKey, value: string): string {
  const trimmed = value.trim();
  switch (name) {
    case "fullName":
      if (!trimmed) return "Please enter your full name.";
      if (trimmed.length < 2)
        return "Full name should be at least 2 characters.";
      return "";
    case "phone": {
      if (!trimmed) return "Please enter a phone or WhatsApp number.";
      const digits = trimmed.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15)
        return "Enter a valid phone number with at least 10 digits.";
      return "";
    }
    case "email": {
      if (!trimmed) return "Please enter your email address.";
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
      if (!emailOk)
        return "Enter an email address in the format name@example.com.";
      return "";
    }
    case "projectType":
      if (!trimmed) return "Please select a project type from the list.";
      return "";
    case "projectLocation":
      if (!trimmed) return "Please enter your project location.";
      return "";
    case "budget":
      if (!trimmed) return "Please select an approximate budget range.";
      return "";
    case "timeline":
      if (!trimmed) return "Please select your expected timeline.";
      return "";
    case "message":
      if (!trimmed) return "Please tell us briefly about your project.";
      if (trimmed.length < 12)
        return "Please share at least a sentence (12+ characters) about your space.";
      return "";
    default:
      return "";
  }
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const baseId = useId();
  const mountedAtRef = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);

  const preselectedService = searchParams.get("service");
  const matchedService = PROJECT_TYPES.find((item) => item === preselectedService);

  const [values, setValues] = useState<FormValues>(() => ({
    ...INITIAL_VALUES,
    projectType: matchedService ?? "",
  }));
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const handleChange = (name: FieldKey, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      const nextError = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: nextError }));
      if (!nextError) setLiveAnnouncement("");
    }
  };

  const handleBlur = (name: FieldKey, labelText: string) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, values[name]);
    setErrors((prev) => ({ ...prev, [name]: err }));
    if (err) {
      setLiveAnnouncement(`${labelText}: ${err}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const fieldOrder: FieldKey[] = [
      "fullName",
      "phone",
      "email",
      "projectType",
      "projectLocation",
      "budget",
      "timeline",
      "message",
    ];

    const nextErrors: Partial<Record<FieldKey, string>> = {};
    const nextTouched: Partial<Record<FieldKey, boolean>> = {};

    for (const key of fieldOrder) {
      nextTouched[key] = true;
      const err = validateField(key, values[key]);
      if (err) nextErrors[key] = err;
    }

    setTouched(nextTouched);
    setErrors(nextErrors);

    const firstInvalid = fieldOrder.find((key) => Boolean(nextErrors[key]));
    if (firstInvalid) {
      const el = formRef.current?.querySelector<HTMLElement>(
        `[name="${firstInvalid}"]`
      );
      el?.focus();
      setLiveAnnouncement(
        `Please review the highlighted form fields. ${nextErrors[firstInvalid]}`
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          elapsedMs: mountedAtRef.current
            ? Date.now() - mountedAtRef.current
            : 2500,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        throw new Error(
          data.error ||
            "We could not submit your inquiry right now. Please try again or reach us directly on WhatsApp."
        );
      }

      setSubmittedRef(data.referenceId ?? "BP-INQ");
      setLiveAnnouncement(
        "Your project inquiry has been received by Blueprint Imphal Designs and Build."
      );
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong while sending your inquiry.";
      setSubmitError(message);
      setLiveAnnouncement(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedRef) {
    const whatsappPrefill = [
      `Hello Blueprint Imphal Designs and Build (Ref: ${submittedRef}),`,
      `Name: ${values.fullName}`,
      `Project Type: ${values.projectType}`,
      `Location: ${values.projectLocation}`,
      `Budget: ${values.budget}`,
      `Timeline: ${values.timeline}`,
      `Brief: ${values.message}`,
    ].join("\n");

    return (
      <div
        role="status"
        className="border border-olive/40 bg-white p-8 sm:p-12"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center border border-olive/30 bg-olive/10 text-olive">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="mt-6 text-eyebrow text-copper-accessible">
          INQUIRY RECEIVED · REF {submittedRef}
        </p>
        <h2 className="mt-3 font-serif text-3xl text-charcoal sm:text-4xl">
          Thank you, {values.fullName}.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-accessible">
          Your project brief for{" "}
          <strong className="font-medium text-charcoal">
            {values.projectType}
          </strong>{" "}
          in{" "}
          <strong className="font-medium text-charcoal">
            {values.projectLocation}
          </strong>{" "}
          has been logged. Our studio reviews inquiries Monday – Saturday
          between 9:30 AM and 5:00 PM.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={buildWhatsAppUrl(CONTACT_INFO.whatsappNumber, whatsappPrefill)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center gap-2.5 bg-charcoal px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-offwhite uppercase transition-colors hover:bg-copper hover:text-charcoal"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send Summary on WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => {
              setValues(INITIAL_VALUES);
              setTouched({});
              setErrors({});
              setSubmittedRef(null);
              mountedAtRef.current = Date.now();
            }}
            className="inline-flex min-h-12 items-center border border-charcoal/25 px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-charcoal uppercase transition-colors hover:border-copper"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  const inputBaseClass =
    "bp-field-control mt-2 block w-full min-h-12 border border-charcoal/25 bg-white px-4 py-3 text-base text-charcoal placeholder:text-stone/70 transition-colors focus:border-charcoal";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${baseId}-form-title`}
      className="border border-charcoal/12 bg-white p-6 sm:p-10 lg:p-12"
    >
      <div className="mb-8 border-b border-charcoal/12 pb-6">
        <p className="text-eyebrow text-copper-accessible">PROJECT BRIEF</p>
        <h2
          id={`${baseId}-form-title`}
          className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl"
        >
          Tell Us About Your Space
        </h2>
        <p className="mt-2 text-sm text-stone-accessible">
          Fields marked with <span aria-hidden="true">*</span>
          <span className="visually-hidden">an asterisk</span> are required.
        </p>
      </div>

      {/* Single Polite Live Region for Accessible Error Announcements */}
      <div aria-live="polite" className="visually-hidden">
        {liveAnnouncement}
      </div>

      {/* Honeypot Spam Trap (hidden visually and from assistive tech) */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor={`${baseId}-website`}>Company Website</label>
        <input
          id={`${baseId}-website`}
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.companyWebsite}
          onChange={(e) =>
            setValues((prev) => ({ ...prev, companyWebsite: e.target.value }))
          }
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 border border-red-800/30 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor={`${baseId}-fullName`}
            className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
          >
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${baseId}-fullName`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            value={values.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            onBlur={() => handleBlur("fullName", "Full Name")}
            aria-invalid={Boolean(touched.fullName && errors.fullName)}
            aria-describedby={
              touched.fullName && errors.fullName
                ? `${baseId}-fullName-error`
                : undefined
            }
            placeholder="Your full name"
            className={cn(
              inputBaseClass,
              touched.fullName && errors.fullName && "bp-user-invalid"
            )}
          />
          {touched.fullName && errors.fullName && (
            <p
              id={`${baseId}-fullName-error`}
              className="mt-2 flex items-center gap-1.5 text-xs text-[#b42318]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor={`${baseId}-phone`}
            className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
          >
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <span
            id={`${baseId}-phone-hint`}
            className="mt-1 block text-xs text-stone-accessible"
          >
            Include country code or 10-digit mobile number.
          </span>
          <input
            id={`${baseId}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            enterKeyHint="next"
            value={values.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            onBlur={() => handleBlur("phone", "Phone Number")}
            aria-invalid={Boolean(touched.phone && errors.phone)}
            aria-describedby={
              touched.phone && errors.phone
                ? `${baseId}-phone-hint ${baseId}-phone-error`
                : `${baseId}-phone-hint`
            }
            placeholder="+91 98765 43210"
            className={cn(
              inputBaseClass,
              touched.phone && errors.phone && "bp-user-invalid"
            )}
          />
          {touched.phone && errors.phone && (
            <p
              id={`${baseId}-phone-error`}
              className="mt-2 flex items-center gap-1.5 text-xs text-[#b42318]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor={`${baseId}-email`}
            className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
          >
            Email Address <span aria-hidden="true">*</span>
          </label>
          <span
            id={`${baseId}-email-hint`}
            className="mt-1 block text-xs text-stone-accessible"
          >
            Format: name@example.com
          </span>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email", "Email Address")}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={
              touched.email && errors.email
                ? `${baseId}-email-hint ${baseId}-email-error`
                : `${baseId}-email-hint`
            }
            placeholder="you@example.com"
            className={cn(
              inputBaseClass,
              touched.email && errors.email && "bp-user-invalid"
            )}
          />
          {touched.email && errors.email && (
            <p
              id={`${baseId}-email-error`}
              className="mt-2 flex items-center gap-1.5 text-xs text-[#b42318]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Project Type */}
        <div>
          <label
            htmlFor={`${baseId}-projectType`}
            className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
          >
            Project Type <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${baseId}-projectType`}
            name="projectType"
            required
            value={values.projectType}
            onChange={(e) => handleChange("projectType", e.target.value)}
            onBlur={() => handleBlur("projectType", "Project Type")}
            aria-invalid={Boolean(touched.projectType && errors.projectType)}
            aria-describedby={
              touched.projectType && errors.projectType
                ? `${baseId}-projectType-error`
                : undefined
            }
            className={cn(
              inputBaseClass,
              touched.projectType && errors.projectType && "bp-user-invalid"
            )}
          >
            <option value="">Select a discipline…</option>
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {touched.projectType && errors.projectType && (
            <p
              id={`${baseId}-projectType-error`}
              className="mt-2 flex items-center gap-1.5 text-xs text-[#b42318]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.projectType}</span>
            </p>
          )}
        </div>

        {/* Project Location */}
        <div>
          <label
            htmlFor={`${baseId}-projectLocation`}
            className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
          >
            Project Location <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${baseId}-projectLocation`}
            name="projectLocation"
            type="text"
            required
            autoComplete="address-level2"
            enterKeyHint="next"
            value={values.projectLocation}
            onChange={(e) => handleChange("projectLocation", e.target.value)}
            onBlur={() => handleBlur("projectLocation", "Project Location")}
            aria-invalid={Boolean(
              touched.projectLocation && errors.projectLocation
            )}
            aria-describedby={
              touched.projectLocation && errors.projectLocation
                ? `${baseId}-projectLocation-error`
                : undefined
            }
            placeholder="e.g., Imphal West, Thoubal, Bishnupur"
            className={cn(
              inputBaseClass,
              touched.projectLocation &&
                errors.projectLocation &&
                "bp-user-invalid"
            )}
          />
          {touched.projectLocation && errors.projectLocation && (
            <p
              id={`${baseId}-projectLocation-error`}
              className="mt-2 flex items-center gap-1.5 text-xs text-[#b42318]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.projectLocation}</span>
            </p>
          )}
        </div>

        {/* Approximate Budget */}
        <div>
          <label
            htmlFor={`${baseId}-budget`}
            className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
          >
            Approximate Budget <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${baseId}-budget`}
            name="budget"
            required
            value={values.budget}
            onChange={(e) => handleChange("budget", e.target.value)}
            onBlur={() => handleBlur("budget", "Approximate Budget")}
            aria-invalid={Boolean(touched.budget && errors.budget)}
            aria-describedby={
              touched.budget && errors.budget
                ? `${baseId}-budget-error`
                : undefined
            }
            className={cn(
              inputBaseClass,
              touched.budget && errors.budget && "bp-user-invalid"
            )}
          >
            <option value="">Select budget range…</option>
            {BUDGET_RANGES.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
          {touched.budget && errors.budget && (
            <p
              id={`${baseId}-budget-error`}
              className="mt-2 flex items-center gap-1.5 text-xs text-[#b42318]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.budget}</span>
            </p>
          )}
        </div>

        {/* Expected Timeline */}
        <div>
          <label
            htmlFor={`${baseId}-timeline`}
            className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
          >
            Expected Timeline <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${baseId}-timeline`}
            name="timeline"
            required
            value={values.timeline}
            onChange={(e) => handleChange("timeline", e.target.value)}
            onBlur={() => handleBlur("timeline", "Expected Timeline")}
            aria-invalid={Boolean(touched.timeline && errors.timeline)}
            aria-describedby={
              touched.timeline && errors.timeline
                ? `${baseId}-timeline-error`
                : undefined
            }
            className={cn(
              inputBaseClass,
              touched.timeline && errors.timeline && "bp-user-invalid"
            )}
          >
            <option value="">Select timeline…</option>
            {TIMELINE_OPTIONS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {touched.timeline && errors.timeline && (
            <p
              id={`${baseId}-timeline-error`}
              className="mt-2 flex items-center gap-1.5 text-xs text-[#b42318]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.timeline}</span>
            </p>
          )}
        </div>

        {/* Tell Us About Your Project */}
        <div className="sm:col-span-2">
          <label
            htmlFor={`${baseId}-message`}
            className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
          >
            Tell Us About Your Project <span aria-hidden="true">*</span>
          </label>
          <span
            id={`${baseId}-message-hint`}
            className="mt-1 block text-xs text-stone-accessible"
          >
            Share your plot/space area, number of rooms or floors, style
            preferences, or specific needs.
          </span>
          <textarea
            id={`${baseId}-message`}
            name="message"
            rows={5}
            required
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            onBlur={() => handleBlur("message", "Tell Us About Your Project")}
            aria-invalid={Boolean(touched.message && errors.message)}
            aria-describedby={
              touched.message && errors.message
                ? `${baseId}-message-hint ${baseId}-message-error`
                : `${baseId}-message-hint`
            }
            placeholder="Describe your vision, space size, or site details…"
            className={cn(
              inputBaseClass,
              "min-h-36 resize-y",
              touched.message && errors.message && "bp-user-invalid"
            )}
          />
          {touched.message && errors.message && (
            <p
              id={`${baseId}-message-error`}
              className="mt-2 flex items-center gap-1.5 text-xs text-[#b42318]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>
      </div>

      {/* Submit Action */}
      <div className="mt-8 flex flex-col gap-4 border-t border-charcoal/12 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-stone-accessible">
          Studio Hours: Monday–Saturday, 9:30 AM – 5:00 PM IST.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="bp-button-primary inline-flex min-h-12 items-center justify-center gap-2.5 bg-charcoal px-7 py-3.5 text-xs font-semibold tracking-[0.18em] text-offwhite uppercase transition-colors hover:bg-copper hover:text-charcoal disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Inquiry…</span>
            </>
          ) : (
            <>
              <span>LET&apos;S DISCUSS YOUR PROJECT</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
