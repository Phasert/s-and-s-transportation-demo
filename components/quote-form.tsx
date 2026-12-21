"use client";
import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowLeft, Check, CheckCircle2 } from "lucide-react";
import { services } from "@/lib/business";

const fields = {
  name: "",
  email: "",
  phone: "",
  service: "",
  pickup: "",
  destination: "",
  arrangements: "Not sure",
  access: "",
  date: "",
  cargo: "",
  notes: "",
};
type Form = typeof fields;
type Key = keyof Form;
const labels: Record<Key, string> = {
  name: "Customer name",
  email: "Email address",
  phone: "Phone number",
  service: "Service required",
  pickup: "Pickup location",
  destination: "Destination",
  arrangements: "Inter-island arrangements",
  access: "Site access or unloading details",
  date: "Preferred service date",
  cargo: "Cargo or job description",
  notes: "Additional information",
};
function localDate() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
}

export function QuoteForm() {
  const params = useSearchParams();
  const requested = params.get("service");
  const [form, setForm] = useState<Form>({
    ...fields,
    service: services.some((s) => s.slug === requested) ? requested! : "",
  });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const reduced = useReducedMotion();
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    heading.current?.focus();
  }, [step]);
  function update(key: Key, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }
  function validate() {
    const next: Partial<Record<Key, string>> = {};
    if (step === 0) {
      if (!form.name.trim()) next.name = "Enter a name.";
      if (!/^\S+@\S+\.\S+$/.test(form.email))
        next.email = "Enter a valid email address.";
      if (form.phone.replace(/\D/g, "").length < 7)
        next.phone = "Enter a valid phone number.";
    }
    if (step === 1) {
      if (!form.service) next.service = "Select a service.";
      if (!form.pickup.trim()) next.pickup = "Enter a pickup location.";
      if (form.service !== "other" && !form.destination.trim())
        next.destination = "Enter a destination.";
      if (!form.date || form.date < localDate())
        next.date = "Choose today or a future date.";
      if (!form.cargo.trim()) next.cargo = "Describe your cargo or job.";
    }
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() =>
        document.getElementById(Object.keys(next)[0])?.focus(),
      );
      return false;
    }
    return true;
  }
  function advance(e: React.FormEvent) {
    e.preventDefault();
    if (step === 2) {
      setStep(3);
      setForm({ ...fields });
      return;
    }
    if (validate()) setStep((s) => s + 1);
  }
  const input = (
    key: Key,
    type = "text",
    placeholder = "",
    optional = false,
  ) => (
    <div className="field" key={key}>
      <label htmlFor={key}>
        {labels[key]}
        {optional ? " (optional)" : " *"}
      </label>
      <input
        id={key}
        type={type}
        min={type === "date" ? localDate() : undefined}
        value={form[key]}
        onChange={(e) => update(key, e.target.value)}
        placeholder={placeholder}
        aria-required={!optional}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? key + "-error" : undefined}
      />
      {errors[key] && (
        <span className="field-error" id={key + "-error"}>
          {errors[key]}
        </span>
      )}
    </div>
  );
  const textarea = (key: Key, placeholder: string, optional = false) => (
    <div className="field" key={key}>
      <label htmlFor={key}>
        {labels[key]}
        {optional ? " (optional)" : " *"}
      </label>
      <textarea
        id={key}
        value={form[key]}
        onChange={(e) => update(key, e.target.value)}
        placeholder={placeholder}
        aria-required={!optional}
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? key + "-error" : undefined}
      />
      {errors[key] && (
        <span className="field-error" id={key + "-error"}>
          {errors[key]}
        </span>
      )}
    </div>
  );
  const select = (key: Key, options: { label: string; value: string }[]) => (
    <div className="field">
      <label htmlFor={key}>{labels[key]} *</label>
      <select
        id={key}
        value={form[key]}
        onChange={(e) => update(key, e.target.value)}
        aria-required="true"
        aria-invalid={Boolean(errors[key])}
        aria-describedby={errors[key] ? key + "-error" : undefined}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {errors[key] && (
        <span id={key + "-error"} className="field-error">
          {errors[key]}
        </span>
      )}
    </div>
  );
  return (
    <div className="quote-card">
      {step < 3 && (
        <ol className="steps" aria-label="Quote request progress">
          {["Contact", "Transport", "Review"].map((label, i) => (
            <li
              key={label}
              className={i === step ? "current" : i < step ? "done" : ""}
              aria-current={i === step ? "step" : undefined}
            >
              <span>{i < step ? <Check size={17} /> : i + 1}</span>
              {label}
            </li>
          ))}
        </ol>
      )}
      <form noValidate onSubmit={advance}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={reduced ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: reduced ? 0 : 0.18 }}
          >
            {step === 0 && (
              <>
                <h2 ref={heading} tabIndex={-1}>
                  Your details.
                </h2>
                <p>
                  Enter your contact details to start preparing your request.
                </p>
                {input("name", "text", "e.g. Alex Morgan")}
                <div className="field-grid">
                  {input("email", "email", "alex@example.com")}
                  {input("phone", "tel", "868 555 0100")}
                </div>
              </>
            )}
            {step === 1 && (
              <>
                <h2 tabIndex={-1} ref={heading}>
                  The job.
                </h2>
                <p>Tell us what needs to be transported.</p>
                {select("service", [
                  { label: "Select a transport service", value: "" },
                  ...services.map((s) => ({ label: s.title, value: s.slug })),
                  { label: "Other transport enquiry", value: "other" },
                ])}
                <div className="field-grid">
                  {input("pickup", "text", "e.g. Chaguanas")}
                  {input(
                    "destination",
                    "text",
                    form.service === "tobago-deliveries"
                      ? "e.g. Scarborough, Tobago"
                      : "e.g. San Fernando",
                    form.service === "other",
                  )}
                </div>
                {form.service === "tobago-deliveries" &&
                  select("arrangements", [
                    { label: "Not sure", value: "Not sure" },
                    { label: "Already arranged", value: "Already arranged" },
                    { label: "Need to discuss", value: "Need to discuss" },
                  ])}
                {form.service === "building-materials" &&
                  textarea(
                    "access",
                    "Site access, unloading requirements, or restrictions",
                    true,
                  )}
                {input("date", "date")}
                {textarea(
                  "cargo",
                  "Items, quantity, estimated weight or dimensions",
                )}
                {textarea(
                  "notes",
                  "Access requirements, loading details or other notes",
                  true,
                )}
              </>
            )}
            {step === 2 && (
              <>
                <h2 tabIndex={-1} ref={heading}>
                  Review your request.
                </h2>
                <p>Check that the contact and transport details are correct.</p>
                <dl className="review-list">
                  {(Object.keys(labels) as Key[])
                    .filter(
                      (key) =>
                        (key !== "arrangements" ||
                          form.service === "tobago-deliveries") &&
                        (key !== "access" ||
                          form.service === "building-materials"),
                    )
                    .map((key) => (
                      <div key={key}>
                        <dt>{labels[key]}</dt>
                        <dd>
                          {key === "service"
                            ? (services.find((s) => s.slug === form.service)
                                ?.title ?? "Other transport enquiry")
                            : form[key] || "—"}
                        </dd>
                      </div>
                    ))}
                </dl>
              </>
            )}
            {step === 3 && (
              <div className="quote-confirmation" role="status">
                <CheckCircle2 size={64} />
                <h2 ref={heading} tabIndex={-1}>
                  Request reviewed.
                </h2>
                <p>
                  Your details have been reviewed and have not been sent. Call
                  S&S to discuss your transport arrangements.
                </p>
                <a className="text-link" href="tel:+18683740138">
                  Call (868) 374-0138 <ArrowRight size={19} />
                </a>
                <button
                  type="button"
                  className="button"
                  onClick={() => {
                    setStep(0);
                    setErrors({});
                  }}
                >
                  Start another request <ArrowRight size={19} />
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        {step < 3 && (
          <div className="form-actions">
            {step > 0 && (
              <button
                className="button secondary"
                type="button"
                onClick={() => {
                  setErrors({});
                  setStep((s) => s - 1);
                }}
              >
                <ArrowLeft size={18} /> Back
              </button>
            )}
            <button className="button" type="submit">
              {step === 0
                ? "Continue"
                : step === 1
                  ? "Review request"
                  : "Finish review"}
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
