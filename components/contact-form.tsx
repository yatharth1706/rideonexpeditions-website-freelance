"use client";

import { useId, useState, type FormEvent } from "react";
import { Button } from "@/components/ui";
import { contactInterests, site } from "@/lib/content";

type Errors = Partial<Record<"name" | "phone" | "email", string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const labelClass = "block text-xs font-medium text-mute";
/* text-base, not the design's 14px: anything under 16px makes iOS Safari zoom
   the page when the field takes focus. */
export const fieldClass =
  "mt-2 min-h-12 w-full rounded-[10px] border border-line-strong bg-ink-300 px-3.5 text-base text-paper outline-none placeholder:text-mute-3 focus:border-acid";

export function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};

    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    if (name.length < 2) next.name = "Please tell us your name.";
    if (phone.length < 6) next.phone = "A number we can reach you on.";
    if (!emailPattern.test(email)) next.email = "That email looks incomplete.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      document.getElementById(`${id}-${Object.keys(next)[0]}`)?.focus();
      return;
    }

    // TODO(client): POST to the enquiry endpoint / CRM here. Nothing leaves the
    // browser today — no data is stored or transmitted.
    setSent(true);
    form.reset();
  }

  if (sent) {
    return (
      <div
        role="status"
        className="rounded-[18px] border border-acid/30 bg-ink-700 px-6 py-14 text-center sm:px-10"
      >
        <h2 className="display-heavy text-sub">Enquiry sent</h2>
        <p className="mx-auto mt-3.5 max-w-100 text-mute">
          We reply within a few hours, 8am–9pm IST. If it&rsquo;s urgent, call{" "}
          {site.phone}.
        </p>
        <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>
          Send another
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-[18px] border border-line bg-ink-700 px-5 py-7 sm:px-7.5 sm:py-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id={`${id}-name`}
          name="name"
          label="Name"
          placeholder="Your name"
          autoComplete="name"
          error={errors.name}
        />
        <Field
          id={`${id}-phone`}
          name="phone"
          type="tel"
          label="Mobile / WhatsApp"
          placeholder="+91 98765 43210"
          autoComplete="tel"
          error={errors.phone}
        />
        <Field
          id={`${id}-email`}
          name="email"
          type="email"
          label="Email"
          placeholder="you@email.com"
          autoComplete="email"
          error={errors.email}
        />
        <div>
          <label htmlFor={`${id}-interest`} className={labelClass}>
            I&rsquo;m interested in
          </label>
          <select id={`${id}-interest`} name="interest" className={fieldClass}>
            {contactInterests.map((option) => (
              <option key={option} value={option} className="bg-ink-300">
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor={`${id}-message`} className={labelClass}>
          Message
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={5}
          placeholder="Dates, group size, what you have in mind…"
          className={`${fieldClass} min-h-30 resize-y py-3 leading-relaxed`}
        />
      </div>

      <div className="mt-5.5 flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" className="max-sm:w-full">
          Send enquiry
        </Button>
        <p className="text-[13px] text-mute-3">
          We reply within a few hours, 8am–9pm IST.
        </p>
      </div>
    </form>
  );
}

function Field({
  id,
  name,
  label,
  error,
  type = "text",
  ...rest
}: {
  id: string;
  name: string;
  label: string;
  error?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={fieldClass}
        {...rest}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-[13px] text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
