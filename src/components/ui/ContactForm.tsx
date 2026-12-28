"use client";

import { Check, Copy, Info } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import type { InquiryType } from "@/types/content";

interface ContactFormProps {
  phone?: string;
}

const TYPES: { id: InquiryType; label: string }[] = [
  { id: "booking", label: "Booking" },
  { id: "production", label: "Production" },
  { id: "clinic", label: "Clinic" },
  { id: "press", label: "Press / Interview" },
  { id: "general", label: "General" },
];

interface Fields {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  location: string;
  message: string;
}

const EMPTY: Fields = { name: "", email: "", phone: "", eventDate: "", location: "", message: "" };

const fieldClass =
  "peer w-full border-0 border-b border-line bg-transparent px-0 pb-3 pt-7 text-lg text-ink placeholder-transparent outline-none transition-colors duration-300 focus:border-accent aria-[invalid=true]:border-oxblood";
const labelClass =
  "t-label pointer-events-none absolute left-0 top-0 text-muted transition-colors duration-300 peer-focus:text-accent";

/**
 * Inquiry form — FRONTEND ONLY in Phase 1.
 *
 * There is no backend yet: nothing is stored and no email is sent. On submit
 * the form validates the fields and then tells the visitor plainly that the
 * message has NOT been delivered, offering the prepared text to copy and the
 * phone number instead. It never shows a success state.
 * Phase 2 replaces `handleSubmit` with a call to the booking API.
 */
export function ContactForm({ phone }: ContactFormProps) {
  const params = useSearchParams();
  const requested = params.get("type") as InquiryType | null;
  const initialType = TYPES.some((t) => t.id === requested) ? (requested as InquiryType) : "booking";

  const [type, setType] = useState<InquiryType>(initialType);
  const [syncedParam, setSyncedParam] = useState(requested);
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [prepared, setPrepared] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const notice = useRef<HTMLDivElement>(null);
  const uid = useId();

  // Follow ?type= when the visitor arrives from a different call to action.
  if (requested !== syncedParam) {
    setSyncedParam(requested);
    if (TYPES.some((t) => t.id === requested)) setType(requested as InquiryType);
  }

  const set = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setPrepared(null);
    setCopied(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = "Please enter your name.";
    if (!fields.email.trim()) next.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
      next.email = "That email address doesn’t look complete.";
    if (!fields.message.trim()) next.message = "Please tell us a little about your request.";
    setErrors(next);

    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    const typeLabel = TYPES.find((t) => t.id === type)?.label ?? type;
    const details = [
      `Inquiry type: ${typeLabel}`,
      `Name: ${fields.name.trim()}`,
      `Email: ${fields.email.trim()}`,
      fields.phone.trim() && `Phone: ${fields.phone.trim()}`,
      fields.eventDate && `Event date: ${fields.eventDate}`,
      fields.location.trim() && `Location: ${fields.location.trim()}`,
    ].filter((line): line is string => Boolean(line));
    setPrepared([...details, "", fields.message.trim()].join("\n"));
    setCopied(false);
    requestAnimationFrame(() => notice.current?.focus());
  };

  const copy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const text = (
    key: keyof Fields,
    label: string,
    options: { type?: string; required?: boolean; autoComplete?: string } = {},
  ) => (
    <div className="relative">
      <input
        id={`${uid}-${key}`}
        name={key}
        type={options.type ?? "text"}
        value={fields[key]}
        onChange={(e) => set(key)(e.target.value)}
        placeholder={label}
        required={options.required}
        autoComplete={options.autoComplete}
        aria-invalid={errors[key] ? true : undefined}
        aria-describedby={errors[key] ? `${uid}-${key}-error` : undefined}
        className={fieldClass}
      />
      <label htmlFor={`${uid}-${key}`} className={labelClass}>
        {label}
        {options.required ? <span aria-hidden="true"> *</span> : null}
      </label>
      {errors[key] ? (
        <p id={`${uid}-${key}-error`} className="mt-2 text-sm font-medium text-oxblood">
          {errors[key]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
      <fieldset>
        <legend className="t-label mb-5 text-muted">What can we help with?</legend>
        <div className="flex flex-wrap gap-3">
          {TYPES.map((t) => (
            <label
              key={t.id}
              className={cn(
                "t-label cursor-pointer border px-5 py-3 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-accent",
                type === t.id ? "border-ink bg-ink text-surface" : "border-line hover:border-ink",
              )}
            >
              <input
                type="radio"
                name="type"
                value={t.id}
                checked={type === t.id}
                onChange={() => {
                  setType(t.id);
                  setPrepared(null);
                }}
                className="sr-only"
              />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-10 md:grid-cols-2">
        {text("name", "Name", { required: true, autoComplete: "name" })}
        {text("email", "Email", { type: "email", required: true, autoComplete: "email" })}
        {text("phone", "Phone", { type: "tel", autoComplete: "tel" })}
        {text("eventDate", "Event date", { type: "date" })}
        <div className="md:col-span-2">{text("location", "Venue / City")}</div>
        <div className="relative md:col-span-2">
          <textarea
            id={`${uid}-message`}
            name="message"
            rows={5}
            value={fields.message}
            onChange={(e) => set("message")(e.target.value)}
            placeholder="Message"
            required
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? `${uid}-message-error` : undefined}
            className={cn(fieldClass, "resize-y")}
          />
          <label htmlFor={`${uid}-message`} className={labelClass}>
            Message<span aria-hidden="true"> *</span>
          </label>
          {errors.message ? (
            <p id={`${uid}-message-error`} className="mt-2 text-sm font-medium text-oxblood">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="t-label border border-ink bg-ink px-9 py-5 text-surface transition-colors duration-500 hover:bg-transparent hover:text-ink"
        >
          Prepare inquiry
        </button>
        <p className="flex max-w-[44ch] items-start gap-2 text-sm text-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          Online sending isn’t connected yet. This form prepares your message so you can copy it — it
          does not send or store anything.
        </p>
      </div>

      {prepared ? (
        <div
          ref={notice}
          tabIndex={-1}
          role="status"
          className="border border-ink p-6 outline-none md:p-8"
        >
          <p className="t-h3">Your message has not been sent.</p>
          <p className="mt-3 max-w-[60ch] text-muted">
            This website can’t deliver messages yet. Your inquiry is prepared below — copy it and
            {phone ? (
              <>
                {" "}
                share it by text, or call{" "}
                <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="link-wipe font-semibold text-ink">
                  {phone}
                </a>
                .
              </>
            ) : (
              " send it through your usual channel."
            )}
          </p>
          <pre className="mt-6 max-h-64 overflow-auto whitespace-pre-wrap border-l-2 border-accent bg-ink/5 p-5 font-sans text-sm" data-lenis-prevent="">
            {prepared}
          </pre>
          <button
            type="button"
            onClick={copy}
            className="t-label mt-6 inline-flex items-center gap-3 border border-ink px-6 py-4 transition-colors duration-500 hover:bg-ink hover:text-surface"
          >
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? "Copied to clipboard" : "Copy message"}
          </button>
        </div>
      ) : null}
    </form>
  );
}
