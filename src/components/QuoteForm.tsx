"use client";

import { AlertCircle, CheckCircle2, Mail, MessageSquare, Phone, Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { business } from "@/data/business";
import {
  buildEstimateMessage,
  buildMailtoHref,
  buildSmsHref,
  cleanPhone,
  EstimateRequest
} from "@/lib/quote";

type Errors = Partial<Record<keyof EstimateRequest, string>>;
type SubmitStatus = "idle" | "submitting" | "sent" | "ready" | "error";

const initialValues: EstimateRequest = {
  name: "",
  phone: "",
  email: "",
  location: "",
  requestedService: "",
  serviceFrequency: "",
  propertySize: "",
  preferredContact: "",
  preferredEstimateDate: "",
  details: ""
};

const frequencyOptions = ["One-time service", "Recurring service", "Not sure"];
const propertySizeOptions = [
  "Small residential property",
  "Medium residential property",
  "Large residential property",
  "Small commercial or shared property",
  "Not sure"
];

function validate(values: EstimateRequest) {
  const errors: Errors = {};

  if (!values.name.trim()) {
    errors.name = "Enter your name.";
  }

  if (cleanPhone(values.phone).replace(/^\+/, "").length < 10) {
    errors.phone = "Enter a phone number with area code.";
  }

  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address or leave it blank.";
  }

  if (!values.location.trim()) {
    errors.location = "Enter the property address or general location.";
  }

  if (!values.requestedService) {
    errors.requestedService = "Choose the service you need.";
  }

  if (!values.preferredContact) {
    errors.preferredContact = "Choose a preferred contact method.";
  }

  if (values.details.trim().length < 12) {
    errors.details = "Add a short description of the work needed.";
  }

  return errors;
}

export function QuoteForm() {
  const [values, setValues] = useState<EstimateRequest>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [smsHref, setSmsHref] = useState<string | null>(null);
  const [emailHref, setEmailHref] = useState<string | null>(null);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const deliveryEnabled = Boolean(business.form.endpoint);
  const showDevNotice = process.env.NODE_ENV !== "production" && !deliveryEnabled;

  const serviceOptions = useMemo(
    () => [
      "Lawn mowing",
      "Landscaping",
      "Planting",
      "Mulching",
      "Decorative rock",
      "Pine straw",
      "Weed removal or prevention",
      "Pruning or trimming",
      "Debris removal",
      "Spring cleanup",
      "Fall cleanup",
      "General property maintenance",
      "Not sure"
    ],
    []
  );

  function updateField(field: keyof EstimateRequest, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSmsHref(null);
    setEmailHref(null);
    setSubmitStatus("idle");
    setSubmitError(null);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      setSmsHref(null);
      setEmailHref(null);
      setSubmitStatus("idle");
      return;
    }

    const message = buildEstimateMessage(values, business.businessName);
    const subject = `Free on-site estimate request from ${values.name.trim()}`;
    const nextSmsHref = buildSmsHref(business.phoneE164, message);
    const nextEmailHref = buildMailtoHref(business.emailAddress, subject, message);

    if (!business.form.endpoint) {
      setSmsHref(nextSmsHref);
      setEmailHref(nextEmailHref);
      setSubmitStatus("ready");
      return;
    }

    setSubmitStatus("submitting");
    setSmsHref(null);
    setEmailHref(null);

    const body = new FormData();
    body.append("name", values.name.trim());
    body.append("phone", values.phone.trim());
    body.append("email", values.email.trim());
    body.append("location", values.location.trim());
    body.append("requestedService", values.requestedService);
    body.append("serviceFrequency", values.serviceFrequency);
    body.append("propertySize", values.propertySize);
    body.append("preferredContact", values.preferredContact);
    body.append("preferredEstimateDate", values.preferredEstimateDate);
    body.append("details", values.details.trim());
    body.append("message", message);
    body.append("subject", subject);
    body.append("_subject", subject);
    body.append("_gotcha", "");

    try {
      const response = await fetch(business.form.endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json"
        },
        body
      });

      if (!response.ok) {
        throw new Error(`Form endpoint returned ${response.status}.`);
      }

      setValues(initialValues);
      setSubmitStatus("sent");
    } catch {
      setSmsHref(nextSmsHref);
      setEmailHref(nextEmailHref);
      setSubmitStatus("error");
      setSubmitError("The estimate request did not send. Use a fallback contact option.");
    }
  }

  return (
    <div className="rounded-lg bg-white p-5 shadow-rugged ring-1 ring-brand-line sm:p-6 lg:p-8">
      <form className="grid gap-5" noValidate onSubmit={onSubmit}>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="name" label="Name" error={errors.name} required>
            <input
              id="name"
              name="name"
              autoComplete="name"
              value={values.name}
              onChange={(event) => updateField("name", event.target.value)}
              className="form-field"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
          </Field>
          <Field id="phone" label="Phone" error={errors.phone} required>
            <input
              id="phone"
              name="phone"
              autoComplete="tel"
              inputMode="tel"
              value={values.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              className="form-field"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
          </Field>
        </div>

        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="form-field"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
        </Field>

        <Field id="location" label="Property Address or General Location" error={errors.location} required>
          <input
            id="location"
            name="location"
            placeholder="Jacksonville, Piney Green, or nearby area"
            value={values.location}
            onChange={(event) => updateField("location", event.target.value)}
            className="form-field"
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? "location-error" : undefined}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            id="requestedService"
            label="Service Requested"
            error={errors.requestedService}
            required
          >
            <select
              id="requestedService"
              name="requestedService"
              value={values.requestedService}
              onChange={(event) => updateField("requestedService", event.target.value)}
              className="form-field"
              aria-invalid={Boolean(errors.requestedService)}
              aria-describedby={errors.requestedService ? "requestedService-error" : undefined}
            >
              <option value="">Select one</option>
              {serviceOptions.map((service) => (
                <option key={service}>{service}</option>
              ))}
            </select>
          </Field>
          <Field id="serviceFrequency" label="One-Time or Recurring" error={errors.serviceFrequency}>
            <select
              id="serviceFrequency"
              name="serviceFrequency"
              value={values.serviceFrequency}
              onChange={(event) => updateField("serviceFrequency", event.target.value)}
              className="form-field"
            >
              <option value="">Select one</option>
              {frequencyOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="propertySize" label="Approximate Property Size" error={errors.propertySize}>
            <select
              id="propertySize"
              name="propertySize"
              value={values.propertySize}
              onChange={(event) => updateField("propertySize", event.target.value)}
              className="form-field"
            >
              <option value="">Select one</option>
              {propertySizeOptions.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </Field>
          <Field
            id="preferredContact"
            label="Preferred Contact"
            error={errors.preferredContact}
            required
          >
            <select
              id="preferredContact"
              name="preferredContact"
              value={values.preferredContact}
              onChange={(event) => updateField("preferredContact", event.target.value)}
              className="form-field"
              aria-invalid={Boolean(errors.preferredContact)}
              aria-describedby={errors.preferredContact ? "preferredContact-error" : undefined}
            >
              <option value="">Select one</option>
              <option>Phone call</option>
              <option>Text message</option>
              <option>Email</option>
              <option>Facebook message</option>
            </select>
          </Field>
        </div>

        <Field id="preferredEstimateDate" label="Preferred Estimate Date" error={errors.preferredEstimateDate}>
          <input
            id="preferredEstimateDate"
            name="preferredEstimateDate"
            type="date"
            value={values.preferredEstimateDate}
            onChange={(event) => updateField("preferredEstimateDate", event.target.value)}
            className="form-field"
          />
        </Field>

        <Field id="details" label="Description of Work" error={errors.details} required>
          <textarea
            id="details"
            name="details"
            rows={5}
            value={values.details}
            onChange={(event) => updateField("details", event.target.value)}
            className="form-field resize-y"
            aria-invalid={Boolean(errors.details)}
            aria-describedby={errors.details ? "details-error" : "details-help"}
          />
          <p id="details-help" className="mt-2 text-xs leading-5 text-slate-500">
            Include the work needed, access notes, material questions, and whether photos are
            available by text or email.
          </p>
        </Field>

        <button
          type="submit"
          disabled={submitStatus === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-forest px-5 py-3 text-base font-black text-white transition hover:bg-brand-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf disabled:cursor-not-allowed disabled:opacity-70"
        >
          {deliveryEnabled ? (
            <Send className="h-5 w-5" aria-hidden="true" />
          ) : (
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
          )}
          {submitStatus === "submitting"
            ? "Sending Request..."
            : deliveryEnabled
              ? "Send Estimate Request"
              : "Prepare Estimate Request"}
        </button>
      </form>

      {submitStatus === "sent" ? (
        <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-4" role="status">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <p className="font-black text-emerald-950">
                Thanks for contacting White&apos;s Generational Lawn & Landscaping.
              </p>
              <p className="mt-1 text-sm leading-6 text-emerald-900">
                Your request has been received. Service and estimate times are not confirmed until
                you receive a response.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      {submitStatus === "ready" ? (
        <div className="mt-5 rounded-lg border border-brand-forest/30 bg-brand-mist p-4" role="status">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-forest" aria-hidden="true" />
            <div>
              <p className="font-black text-brand-forestDark">Your request is ready to send.</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">
                The website form did not send because no form endpoint is configured. Use the
                contact options below to send the details.
              </p>
              <FallbackContactActions smsHref={smsHref} emailHref={emailHref} />
            </div>
          </div>
        </div>
      ) : null}

      {submitStatus === "error" ? (
        <div className="mt-5 rounded-lg border border-red-200 bg-red-50 p-4" role="alert">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
            <div>
              <p className="font-black text-red-950">The request was not sent.</p>
              <p className="mt-1 text-sm leading-6 text-red-900">{submitError}</p>
              <FallbackContactActions smsHref={smsHref} emailHref={emailHref} />
            </div>
          </div>
        </div>
      ) : null}

      {showDevNotice ? (
        <p className="mt-5 rounded-md bg-brand-cream px-4 py-3 text-sm leading-6 text-brand-soil">
          Development note: {business.form.note} Set NEXT_PUBLIC_ESTIMATE_FORM_ENDPOINT to enable
          form delivery.
        </p>
      ) : null}
    </div>
  );
}

function FallbackContactActions({
  smsHref,
  emailHref
}: {
  smsHref: string | null;
  emailHref: string | null;
}) {
  return (
    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
      {smsHref ? (
        <a
          href={smsHref}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-forest px-4 py-3 text-sm font-black text-white hover:bg-brand-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          Text Request
        </a>
      ) : null}
      {emailHref ? (
        <a
          href={emailHref}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-brand-forest px-4 py-3 text-sm font-black text-brand-forest hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email Request
        </a>
      ) : null}
      <a
        href={`tel:${business.phoneE164}`}
        className="inline-flex items-center justify-center gap-2 rounded-md border border-brand-forest px-4 py-3 text-sm font-black text-brand-forest hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call {business.phoneDisplay}
      </a>
    </div>
  );
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
};

function Field({ id, label, error, required = false, children }: FieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label className="mb-2 block text-sm font-black text-brand-forestDark" htmlFor={id}>
        {label}
        {required ? <span className="ml-1 text-brand-forest" aria-hidden="true">*</span> : null}
      </label>
      {children}
      {error ? (
        <p id={errorId} className="mt-2 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
