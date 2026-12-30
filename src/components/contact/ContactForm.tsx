"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export type ServiceValue = "" | "ai" | "data" | "inventory" | "website";

interface ServiceOption {
  value: Exclude<ServiceValue, "">;
  label: string;
}

const SERVICE_OPTIONS: ServiceOption[] = [
  { value: "ai", label: "Applied AI, RAG & Intelligent Agents" },
  { value: "data", label: "Data Engineering & Knowledge Infrastructure" },
  { value: "inventory", label: "Private AI & Custom Engineering" },
  { value: "website", label: "Digital Product & Web Engineering" },
];

const SERVICE_PARAM_MAP = new Map<string, Exclude<ServiceValue, "">>([
  ["ai", "ai"],
  ["data", "data"],
  ["inventory", "inventory"],
  ["website", "website"],
]);

const BUDGET_OPTIONS = [
  { value: "", label: "Prefer not to specify" },
  { value: "exploratory", label: "Early scoping — not yet defined" },
  { value: "focused", label: "Focused single-system scope" },
  { value: "multi-system", label: "Broader operational build" },
  { value: "ongoing", label: "Multi-phase or ongoing engineering" },
];

const CONTACT_METHOD_OPTIONS = [
  { value: "", label: "No preference" },
  { value: "email", label: "Email" },
  { value: "video", label: "Scheduled video call" },
  { value: "phone", label: "Phone call" },
];

export interface ContactFormState {
  name: string;
  email: string;
  company: string;
  service: ServiceValue;
  description: string;
  budget: string;
  contactMethod: string;
}

type FieldKey = keyof ContactFormState;
type FormErrors = Partial<Record<FieldKey, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_DESCRIPTION_LENGTH = 20;

const FIELD_ORDER: FieldKey[] = ["name", "email", "service", "description"];

const FIELD_LABELS: Record<FieldKey, string> = {
  name: "Full name",
  email: "Work email",
  company: "Company or organization",
  service: "Service interest",
  description: "Project or problem description",
  budget: "Budget range",
  contactMethod: "Preferred contact method",
};

function getServiceFromQuery(param: string | null): ServiceValue {
  if (!param) return "";
  return SERVICE_PARAM_MAP.get(param.trim().toLowerCase()) ?? "";
}

function getLabelForValue(
  options: Array<{ value: string; label: string }>,
  value: string,
): string {
  return options.find((opt) => opt.value === value)?.label ?? "Not specified";
}

function validateForm(state: ContactFormState): FormErrors {
  const errors: FormErrors = {};

  if (!state.name.trim()) {
    errors.name = "Enter your full name.";
  }

  const trimmedEmail = state.email.trim();
  if (!trimmedEmail) {
    errors.email = "Enter your work email address.";
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = "Enter a valid email address (for example, name@company.com).";
  }

  if (!state.service) {
    errors.service = "Select the discipline closest to your project.";
  }

  const trimmedDescription = state.description.trim();
  if (!trimmedDescription) {
    errors.description = "Describe the problem or workflow you want to address.";
  } else if (trimmedDescription.length < MIN_DESCRIPTION_LENGTH) {
    errors.description = `Add a bit more context (at least ${MIN_DESCRIPTION_LENGTH} characters).`;
  }

  return errors;
}

function buildInquirySummaryText(state: ContactFormState): string {
  const lines = [
    `Name: ${state.name.trim()}`,
    `Work email: ${state.email.trim()}`,
    `Company / organization: ${state.company.trim() || "Not provided"}`,
    `Service interest: ${getLabelForValue(SERVICE_OPTIONS, state.service)}`,
    `Budget range: ${state.budget ? getLabelForValue(BUDGET_OPTIONS, state.budget) : "Not specified"}`,
    `Preferred contact method: ${state.contactMethod ? getLabelForValue(CONTACT_METHOD_OPTIONS, state.contactMethod) : "No preference"}`,
    "",
    "Project or problem description:",
    state.description.trim(),
  ];
  return lines.join("\n");
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const initialService = getServiceFromQuery(typeParam);

  const [prevTypeParam, setPrevTypeParam] = useState<string | null>(typeParam);
  const [form, setForm] = useState<ContactFormState>({
    name: "",
    email: "",
    company: "",
    service: initialService,
    description: "",
    budget: "",
    contactMethod: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [hasSubmittedInvalid, setHasSubmittedInvalid] = useState(false);
  const [pendingNotice, setPendingNotice] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  // Adjust service selection during render when ?type= changes via navigation.
  if (typeParam !== prevTypeParam) {
    setPrevTypeParam(typeParam);
    const mapped = getServiceFromQuery(typeParam);
    if (mapped) {
      setForm((prev) => (prev.service === mapped ? prev : { ...prev, service: mapped }));
      setErrors((prev) => {
        if (!prev.service) return prev;
        const next = { ...prev };
        delete next.service;
        return next;
      });
    }
  }

  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);

  // Move focus to the honest pending-integration notice after valid submission.
  useEffect(() => {
    if (pendingNotice && noticeRef.current) {
      noticeRef.current.focus();
    }
  }, [pendingNotice]);

  const handleFieldChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    const key = name as FieldKey;

    setForm((prev) => ({ ...prev, [key]: value }));
    if (copyState !== "idle") setCopyState("idle");

    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  /**
   * Future backend integration point:
   * Replace the final `setPendingNotice(true)` block with an async request
   * to the approved server endpoint / email provider once configured.
   */
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateForm(form);

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setHasSubmittedInvalid(true);
      setPendingNotice(false);
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setErrors({});
    setHasSubmittedInvalid(false);
    setCopyState("idle");
    setPendingNotice(true);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildInquirySummaryText(form));
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  const errorEntries = FIELD_ORDER.filter((key) => Boolean(errors[key])).map(
    (key) => ({ key, label: FIELD_LABELS[key], message: errors[key] as string }),
  );

  if (pendingNotice) {
    return (
      <div
        ref={noticeRef}
        className="ct-notice-panel"
        role="status"
        aria-live="polite"
        tabIndex={-1}
      >
        <div className="ct-notice-panel__meta">
          <span className="swiss-mono-meta">[SUBMISSION NOT YET CONNECTED]</span>
          <span className="swiss-mono-micro">NOT DELIVERED</span>
        </div>

        <h2 className="ct-notice-panel__title">
          Your brief is valid — online delivery is not connected yet.
        </h2>

        <p className="ct-notice-panel__body">
          All required fields passed local validation, but{" "}
          <strong>this message was not sent or stored</strong>. Online email
          delivery is intentionally deferred until backend integration and
          verified contact channels are configured.
        </p>

        <dl className="ct-summary-list" aria-label="Validated inquiry summary">
          <div>
            <dt className="swiss-mono-micro">NAME</dt>
            <dd>{form.name.trim()}</dd>
          </div>
          <div>
            <dt className="swiss-mono-micro">WORK EMAIL</dt>
            <dd>{form.email.trim()}</dd>
          </div>
          <div>
            <dt className="swiss-mono-micro">COMPANY / ORGANIZATION</dt>
            <dd>{form.company.trim() || "Not provided"}</dd>
          </div>
          <div>
            <dt className="swiss-mono-micro">SERVICE INTEREST</dt>
            <dd>{getLabelForValue(SERVICE_OPTIONS, form.service)}</dd>
          </div>
          <div>
            <dt className="swiss-mono-micro">BUDGET RANGE</dt>
            <dd>
              {form.budget
                ? getLabelForValue(BUDGET_OPTIONS, form.budget)
                : "Not specified"}
            </dd>
          </div>
          <div>
            <dt className="swiss-mono-micro">PREFERRED CONTACT METHOD</dt>
            <dd>
              {form.contactMethod
                ? getLabelForValue(CONTACT_METHOD_OPTIONS, form.contactMethod)
                : "No preference"}
            </dd>
          </div>
          <div className="ct-summary-list__full">
            <dt className="swiss-mono-micro">PROJECT DESCRIPTION</dt>
            <dd className="ct-summary-list__pre">{form.description.trim()}</dd>
          </div>
        </dl>

        <div className="ct-notice-panel__actions">
          <button
            type="button"
            className="swiss-btn swiss-btn--dark"
            onClick={() => setPendingNotice(false)}
          >
            Edit inquiry
          </button>
          <button
            type="button"
            className="swiss-btn ct-btn-outline"
            onClick={handleCopySummary}
          >
            {copyState === "copied" ? "Copied to clipboard" : "Copy inquiry text"}
          </button>
        </div>

        {copyState === "failed" && (
          <p className="ct-copy-hint">
            Clipboard access was unavailable in this browser context. Select and
            copy the summary text above directly.
          </p>
        )}

        <p className="ct-notice-panel__next">
          Nothing has been transmitted. While online submission is being wired
          up, you can keep a copy of your brief above and review{" "}
          <Link href="/services" className="ct-inline-link">
            capabilities
          </Link>{" "}
          or{" "}
          <Link href="/plans" className="ct-inline-link">
            engagement models
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <form className="ct-form" onSubmit={handleSubmit} noValidate>
      {hasSubmittedInvalid && errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          className="ct-error-summary"
          role="alert"
          aria-labelledby="ct-error-summary-title"
          tabIndex={-1}
        >
          <p id="ct-error-summary-title" className="swiss-mono-meta">
            PLEASE REVIEW {errorEntries.length}{" "}
            {errorEntries.length === 1 ? "FIELD" : "FIELDS"}
          </p>
          <ul>
            {errorEntries.map((entry) => (
              <li key={entry.key}>
                <a href={`#ct-${entry.key}`}>
                  {entry.label}: {entry.message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="ct-form__grid">
        {/* Full name */}
        <div className="ct-field">
          <div className="ct-field__header">
            <label htmlFor="ct-name" className="ct-label">
              Full name
            </label>
            <span className="swiss-mono-micro ct-req">REQUIRED</span>
          </div>
          <input
            id="ct-name"
            name="name"
            type="text"
            className={`ct-input${errors.name ? " is-invalid" : ""}`}
            placeholder="Your name"
            autoComplete="name"
            value={form.name}
            onChange={handleFieldChange}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "ct-name-error" : undefined}
          />
          {errors.name && (
            <p id="ct-name-error" className="ct-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        {/* Work email */}
        <div className="ct-field">
          <div className="ct-field__header">
            <label htmlFor="ct-email" className="ct-label">
              Work email
            </label>
            <span className="swiss-mono-micro ct-req">REQUIRED</span>
          </div>
          <input
            id="ct-email"
            name="email"
            type="email"
            className={`ct-input${errors.email ? " is-invalid" : ""}`}
            placeholder="name@company.com"
            autoComplete="email"
            value={form.email}
            onChange={handleFieldChange}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "ct-email-error" : undefined}
          />
          {errors.email && (
            <p id="ct-email-error" className="ct-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        {/* Company / organization */}
        <div className="ct-field ct-field--full">
          <div className="ct-field__header">
            <label htmlFor="ct-company" className="ct-label">
              Company / organization
            </label>
            <span className="swiss-mono-micro ct-opt">OPTIONAL</span>
          </div>
          <input
            id="ct-company"
            name="company"
            type="text"
            className="ct-input"
            placeholder="Organization name"
            autoComplete="organization"
            value={form.company}
            onChange={handleFieldChange}
          />
        </div>

        {/* Service interest */}
        <div className="ct-field ct-field--full">
          <div className="ct-field__header">
            <label htmlFor="ct-service" className="ct-label">
              Service interest
            </label>
            <span className="swiss-mono-micro ct-req">REQUIRED</span>
          </div>
          <select
            id="ct-service"
            name="service"
            className={`ct-select${errors.service ? " is-invalid" : ""}`}
            value={form.service}
            onChange={handleFieldChange}
            aria-required="true"
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "ct-service-error" : undefined}
          >
            <option value="">Select a discipline…</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="ct-service-error" className="ct-error" role="alert">
              {errors.service}
            </p>
          )}
        </div>

        {/* Project or problem description */}
        <div className="ct-field ct-field--full">
          <div className="ct-field__header">
            <label htmlFor="ct-description" className="ct-label">
              Project or problem description
            </label>
            <span className="swiss-mono-micro ct-req">REQUIRED</span>
          </div>
          <textarea
            id="ct-description"
            name="description"
            rows={6}
            className={`ct-textarea${errors.description ? " is-invalid" : ""}`}
            placeholder="Outline your current process, the operational bottleneck or engineering objective, and any systems or constraints involved."
            value={form.description}
            onChange={handleFieldChange}
            aria-required="true"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={
              errors.description
                ? "ct-description-hint ct-description-error"
                : "ct-description-hint"
            }
          />
          <div className="ct-field__footer">
            <p id="ct-description-hint" className="ct-hint">
              Minimum {MIN_DESCRIPTION_LENGTH} characters. Avoid sharing
              passwords, API keys, or confidential credentials.
            </p>
            <span className="swiss-mono-micro ct-count" aria-hidden="true">
              {form.description.trim().length} CHAR
            </span>
          </div>
          {errors.description && (
            <p id="ct-description-error" className="ct-error" role="alert">
              {errors.description}
            </p>
          )}
        </div>

        {/* Budget range */}
        <div className="ct-field">
          <div className="ct-field__header">
            <label htmlFor="ct-budget" className="ct-label">
              Budget range
            </label>
            <span className="swiss-mono-micro ct-opt">OPTIONAL</span>
          </div>
          <select
            id="ct-budget"
            name="budget"
            className="ct-select"
            value={form.budget}
            onChange={handleFieldChange}
          >
            {BUDGET_OPTIONS.map((option) => (
              <option key={option.value || "empty"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Preferred contact method */}
        <div className="ct-field">
          <div className="ct-field__header">
            <label htmlFor="ct-contactMethod" className="ct-label">
              Preferred contact method
            </label>
            <span className="swiss-mono-micro ct-opt">OPTIONAL</span>
          </div>
          <select
            id="ct-contactMethod"
            name="contactMethod"
            className="ct-select"
            value={form.contactMethod}
            onChange={handleFieldChange}
          >
            {CONTACT_METHOD_OPTIONS.map((option) => (
              <option key={option.value || "empty"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="ct-submit-row">
        <button type="submit" className="swiss-btn swiss-btn--dark ct-submit-btn">
          Review inquiry <span aria-hidden="true">→</span>
        </button>
        <p className="ct-submit-note">
          Frontend validation only. Online email delivery is not connected yet,
          so submitting checks your brief locally without sending or storing it.
        </p>
      </div>
    </form>
  );
}
