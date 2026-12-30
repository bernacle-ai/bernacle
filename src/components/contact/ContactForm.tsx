"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import emailjs from "@emailjs/browser";

export type ServiceValue = "" | "ai" | "data" | "inventory" | "website";

interface ServiceOption {
  value: Exclude<ServiceValue, "">;
  label: string;
}

const CONTACT_RECIPIENT_EMAIL = "sales@bernacle.com";

const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim() || "";
const EMAILJS_INTERNAL_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim() || "";
const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim() || "";
const EMAILJS_AUTOREPLY_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID?.trim() || "";

const IS_INTERNAL_CONFIGURED = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_INTERNAL_TEMPLATE_ID && EMAILJS_PUBLIC_KEY,
);
const IS_AUTOREPLY_CONFIGURED = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_AUTOREPLY_TEMPLATE_ID && EMAILJS_PUBLIC_KEY,
);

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
type AutoReplyState = "idle" | "sent" | "failed" | "pending-config";
type SubmitStatus =
  | "idle"
  | "submitting"
  | "sent"
  | "partial"
  | "unconfigured"
  | "error";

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

function buildInternalTemplateParams(
  state: ContactFormState,
): Record<string, string> {
  return {
    from_name: state.name.trim(),
    from_email: state.email.trim(),
    company: state.company.trim() || "Not provided",
    service: getLabelForValue(SERVICE_OPTIONS, state.service),
    description: state.description.trim(),
    budget: state.budget
      ? getLabelForValue(BUDGET_OPTIONS, state.budget)
      : "Not specified",
    contact_method: state.contactMethod
      ? getLabelForValue(CONTACT_METHOD_OPTIONS, state.contactMethod)
      : "No preference",
    to_email: CONTACT_RECIPIENT_EMAIL,
  };
}

function buildAutoReplyTemplateParams(
  state: ContactFormState,
): Record<string, string> {
  return {
    from_name: state.name.trim(),
    from_email: state.email.trim(),
  };
}

function buildInquirySummaryText(state: ContactFormState): string {
  const params = buildInternalTemplateParams(state);
  const lines = [
    `Name: ${params.from_name}`,
    `Work email: ${params.from_email}`,
    `Company / organization: ${params.company}`,
    `Service interest: ${params.service}`,
    `Budget range: ${params.budget}`,
    `Preferred contact method: ${params.contact_method}`,
    "",
    "Project or problem description:",
    params.description,
  ];
  return lines.join("\n");
}

function isAcceptedResponse(result: PromiseSettledResult<{ status: number }>): boolean {
  return (
    result.status === "fulfilled" &&
    result.value.status >= 200 &&
    result.value.status < 300
  );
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
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [autoReplyState, setAutoReplyState] = useState<AutoReplyState>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [retryingAutoReply, setRetryingAutoReply] = useState(false);

  // Guard against duplicate submissions and avoid resending an accepted email on retry.
  const isSubmittingRef = useRef(false);
  const internalAcceptedRef = useRef(false);
  const autoReplyAcceptedRef = useRef(false);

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

  useEffect(() => {
    if (
      (submitStatus === "sent" ||
        submitStatus === "partial" ||
        submitStatus === "unconfigured") &&
      noticeRef.current
    ) {
      noticeRef.current.focus();
    } else if (submitStatus === "error" && errorSummaryRef.current) {
      errorSummaryRef.current.focus();
    }
  }, [submitStatus]);

  const handleFieldChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    const key = name as FieldKey;

    setForm((prev) => ({ ...prev, [key]: value }));
    // Editing the brief invalidates prior per-email send tracking so updated content is sent cleanly.
    internalAcceptedRef.current = false;
    autoReplyAcceptedRef.current = false;
    setAutoReplyState("idle");

    if (copyState !== "idle") setCopyState("idle");
    if (submitStatus === "error") {
      setSubmitStatus("idle");
      setSubmitError(null);
    }

    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmittingRef.current) return;

    const nextErrors = validateForm(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setHasSubmittedInvalid(true);
      setSubmitStatus("idle");
      setSubmitError(null);
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setErrors({});
    setHasSubmittedInvalid(false);
    setCopyState("idle");
    setSubmitError(null);

    if (!IS_INTERNAL_CONFIGURED) {
      setSubmitStatus("unconfigured");
      setAutoReplyState(
        IS_AUTOREPLY_CONFIGURED ? "idle" : "pending-config",
      );
      return;
    }

    isSubmittingRef.current = true;
    setSubmitStatus("submitting");

    const shouldSendInternal = !internalAcceptedRef.current;
    const shouldSendAutoReply =
      IS_AUTOREPLY_CONFIGURED && !autoReplyAcceptedRef.current;

    const internalPromise = shouldSendInternal
      ? emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_INTERNAL_TEMPLATE_ID,
          buildInternalTemplateParams(form),
          { publicKey: EMAILJS_PUBLIC_KEY },
        )
      : Promise.resolve({ status: 200, text: "already-accepted" });

    const autoReplyPromise = shouldSendAutoReply
      ? emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_AUTOREPLY_TEMPLATE_ID,
          buildAutoReplyTemplateParams(form),
          { publicKey: EMAILJS_PUBLIC_KEY },
        )
      : null;

    try {
      const [internalResult, autoReplyResult] = await Promise.allSettled([
        internalPromise,
        autoReplyPromise ?? Promise.resolve(null),
      ]);

      const internalOk =
        !shouldSendInternal || isAcceptedResponse(internalResult);
      if (internalOk) {
        internalAcceptedRef.current = true;
      }

      let nextAutoReply: AutoReplyState;
      if (!IS_AUTOREPLY_CONFIGURED) {
        nextAutoReply = "pending-config";
      } else if (autoReplyAcceptedRef.current) {
        nextAutoReply = "sent";
      } else if (
        autoReplyResult.status === "fulfilled" &&
        autoReplyResult.value !== null &&
        autoReplyResult.value.status >= 200 &&
        autoReplyResult.value.status < 300
      ) {
        autoReplyAcceptedRef.current = true;
        nextAutoReply = "sent";
      } else {
        nextAutoReply = "failed";
      }

      setAutoReplyState(nextAutoReply);

      if (!internalOk) {
        setSubmitStatus("error");
        setSubmitError(
          nextAutoReply === "sent"
            ? `Your inquiry notification to ${CONTACT_RECIPIENT_EMAIL} could not be sent (though the acknowledgement request was accepted). Your entered details are preserved — retry to send the inquiry, copy your brief below, or email ${CONTACT_RECIPIENT_EMAIL} directly.`
            : `We could not send your inquiry to ${CONTACT_RECIPIENT_EMAIL} right now. Your entered details are preserved — try again, copy your brief below, or email ${CONTACT_RECIPIENT_EMAIL} directly.`,
        );
      } else if (nextAutoReply === "sent") {
        setSubmitStatus("sent");
      } else {
        setSubmitStatus("partial");
      }
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const handleRetryAutoReply = async () => {
    if (
      isSubmittingRef.current ||
      !IS_AUTOREPLY_CONFIGURED ||
      autoReplyAcceptedRef.current
    ) {
      return;
    }

    isSubmittingRef.current = true;
    setRetryingAutoReply(true);

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_AUTOREPLY_TEMPLATE_ID,
        buildAutoReplyTemplateParams(form),
        { publicKey: EMAILJS_PUBLIC_KEY },
      );

      if (response.status >= 200 && response.status < 300) {
        autoReplyAcceptedRef.current = true;
        setAutoReplyState("sent");
        setSubmitStatus("sent");
      } else {
        setAutoReplyState("failed");
      }
    } catch {
      setAutoReplyState("failed");
    } finally {
      isSubmittingRef.current = false;
      setRetryingAutoReply(false);
    }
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

  const isSubmitting = submitStatus === "submitting";

  if (
    submitStatus === "sent" ||
    submitStatus === "partial" ||
    submitStatus === "unconfigured"
  ) {
    const isSent = submitStatus === "sent";
    const isPartial = submitStatus === "partial";
    const isAutoReplyPendingConfig = autoReplyState === "pending-config";
    const isAutoReplyFailed = autoReplyState === "failed";

    return (
      <div
        ref={noticeRef}
        className={`ct-notice-panel${isSent ? " ct-notice-panel--sent" : ""}`}
        role="status"
        aria-live="polite"
        tabIndex={-1}
      >
        <div className="ct-notice-panel__meta">
          <span className="swiss-mono-meta">
            {isSent
              ? "[INQUIRY SUBMITTED]"
              : isPartial
                ? isAutoReplyPendingConfig
                  ? "[INQUIRY SUBMITTED — CONFIRMATION PENDING]"
                  : "[INQUIRY SUBMITTED — CONFIRMATION FAILED]"
                : "[EMAILJS CONFIGURATION PENDING]"}
          </span>
          <span className="swiss-mono-micro">
            {isSent
              ? "BOTH ACCEPTED"
              : isPartial
                ? "PARTIAL"
                : "NOT SENT"}
          </span>
        </div>

        <h2 className="ct-notice-panel__title">
          {isSent
            ? "Thank you for contacting Bernacle. Your inquiry has been submitted successfully, and a confirmation email has been sent to your email address."
            : isPartial
              ? isAutoReplyPendingConfig
                ? "Your inquiry has been submitted — acknowledgement email is pending configuration."
                : "Your inquiry has been submitted — confirmation email could not be sent."
              : "Your brief is valid — online sending is not configured yet."}
        </h2>

        <p className="ct-notice-panel__body">
          {isSent ? (
            <>
              EmailJS accepted both the internal notification to{" "}
              <strong>{CONTACT_RECIPIENT_EMAIL}</strong> and the confirmation
              email request for <strong>{form.email.trim()}</strong>. Inbox
              delivery timing depends on your mail provider.
            </>
          ) : isPartial ? (
            isAutoReplyPendingConfig ? (
              <>
                EmailJS accepted your inquiry for{" "}
                <strong>{CONTACT_RECIPIENT_EMAIL}</strong>. The customer
                acknowledgement email template ID (
                <code>NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID</code>) is not
                configured yet, so no confirmation email was sent to{" "}
                <strong>{form.email.trim()}</strong>.
              </>
            ) : (
              <>
                EmailJS accepted your inquiry for{" "}
                <strong>{CONTACT_RECIPIENT_EMAIL}</strong>, so you do not need
                to resubmit it. However, the confirmation email to{" "}
                <strong>{form.email.trim()}</strong> could not be sent. You can
                retry only the confirmation email below.
              </>
            )
          ) : (
            <>
              All required fields passed local validation, but{" "}
              <strong>this message was not sent or stored</strong> because
              EmailJS environment configuration is incomplete. You can copy your
              brief or send it directly to{" "}
              <a
                href={`mailto:${CONTACT_RECIPIENT_EMAIL}`}
                className="ct-inline-link"
              >
                {CONTACT_RECIPIENT_EMAIL}
              </a>
              .
            </>
          )}
        </p>

        <dl className="ct-summary-list" aria-label="Inquiry summary">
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
          {isPartial && isAutoReplyFailed && (
            <button
              type="button"
              className="swiss-btn swiss-btn--dark ct-submit-btn"
              onClick={handleRetryAutoReply}
              disabled={retryingAutoReply}
            >
              {retryingAutoReply
                ? "Retrying confirmation…"
                : "Retry confirmation email"}
            </button>
          )}
          <button
            type="button"
            className="swiss-btn swiss-btn--dark"
            onClick={() => {
              setSubmitStatus("idle");
              setSubmitError(null);
            }}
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
          {isSent || isPartial ? (
            <>
              Keep a copy above for your records. You can also review{" "}
              <Link href="/services" className="ct-inline-link">
                capabilities
              </Link>{" "}
              or{" "}
              <Link href="/plans" className="ct-inline-link">
                engagement models
              </Link>
              .
            </>
          ) : (
            <>
              Nothing has been transmitted. Email{" "}
              <a
                href={`mailto:${CONTACT_RECIPIENT_EMAIL}`}
                className="ct-inline-link"
              >
                {CONTACT_RECIPIENT_EMAIL}
              </a>{" "}
              directly, or review{" "}
              <Link href="/services" className="ct-inline-link">
                capabilities
              </Link>{" "}
              and{" "}
              <Link href="/plans" className="ct-inline-link">
                engagement models
              </Link>
              .
            </>
          )}
        </p>
      </div>
    );
  }

  return (
    <form
      className="ct-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={isSubmitting}
    >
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

      {submitStatus === "error" && submitError && (
        <div
          ref={errorSummaryRef}
          className="ct-error-summary ct-error-banner"
          role="alert"
          tabIndex={-1}
        >
          <p className="swiss-mono-meta">[SUBMISSION FAILED]</p>
          <p className="ct-error-banner__text">{submitError}</p>
          <div className="ct-error-banner__actions">
            <button
              type="button"
              className="swiss-btn ct-btn-outline"
              onClick={handleCopySummary}
            >
              {copyState === "copied" ? "Copied to clipboard" : "Copy inquiry text"}
            </button>
          </div>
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
            disabled={isSubmitting}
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
            disabled={isSubmitting}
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
            disabled={isSubmitting}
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
            disabled={isSubmitting}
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
            disabled={isSubmitting}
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
            disabled={isSubmitting}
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
            disabled={isSubmitting}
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
        <button
          type="submit"
          className="swiss-btn swiss-btn--dark ct-submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            "Sending inquiry…"
          ) : IS_INTERNAL_CONFIGURED ? (
            <>
              Send inquiry <span aria-hidden="true">→</span>
            </>
          ) : (
            <>
              Review inquiry <span aria-hidden="true">→</span>
            </>
          )}
        </button>
        <p className="ct-submit-note">
          {IS_INTERNAL_CONFIGURED ? (
            IS_AUTOREPLY_CONFIGURED ? (
              <>
                Validated inquiries are sent to{" "}
                <a
                  href={`mailto:${CONTACT_RECIPIENT_EMAIL}`}
                  className="ct-inline-link"
                >
                  {CONTACT_RECIPIENT_EMAIL}
                </a>{" "}
                via EmailJS, along with an acknowledgement email to your
                address.
              </>
            ) : (
              <>
                Validated inquiries are sent to{" "}
                <a
                  href={`mailto:${CONTACT_RECIPIENT_EMAIL}`}
                  className="ct-inline-link"
                >
                  {CONTACT_RECIPIENT_EMAIL}
                </a>{" "}
                via EmailJS. Customer acknowledgement email template is pending
                configuration.
              </>
            )
          ) : (
            <>
              EmailJS delivery is not configured in this environment yet.
              Submitting validates locally without sending — you can also email{" "}
              <a
                href={`mailto:${CONTACT_RECIPIENT_EMAIL}`}
                className="ct-inline-link"
              >
                {CONTACT_RECIPIENT_EMAIL}
              </a>{" "}
              directly.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
