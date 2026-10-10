"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { AlertCircle, ArrowRight, Check, CheckCircle2, Loader2 } from "lucide-react";
import {
  BUDGET_OPTIONS,
  EMAIL_PATTERN,
  LIMITS,
  PHONE_PATTERN,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
} from "@/lib/enquiry";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"name" | "email" | "phone" | "services" | "budget" | "timeline" | "message", string>>;
type Status = { state: "idle" } | { state: "sending" } | { state: "sent"; name: string } | { state: "error"; message: string };

const inputClass =
  "w-full rounded-xl border border-line-strong bg-ink px-4 py-3.5 text-[16px] text-paper placeholder:text-mist-deep transition-colors hover:border-mist-deep focus:border-signal focus:outline-none focus-visible:outline-2 focus-visible:outline-signal aria-[invalid=true]:border-ember";

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  if (!name) errors.name = "Please tell us your name.";
  if (!EMAIL_PATTERN.test(email)) errors.email = "Please enter a valid email address.";
  if (phone && !PHONE_PATTERN.test(phone)) errors.phone = "Please use digits, spaces and an optional leading +.";
  if (data.getAll("services").length === 0) errors.services = "Choose at least one service.";
  if (!data.get("budget")) errors.budget = "Choose a budget range, or Not sure yet.";
  if (!data.get("timeline")) errors.timeline = "Choose a timeline.";
  if (message.length < LIMITS.messageMin) errors.message = "A sentence or two about the project helps us prepare.";
  return errors;
}

export function EnquiryForm() {
  const params = useSearchParams();
  const preselected = params.get("service");
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status.state === "sent" || status.state === "error") resultRef.current?.focus();
  }, [status.state]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      const el = form.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`);
      el?.focus();
      return;
    }

    const search = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]) {
      const v = search.get(k);
      if (v) utm[k] = v;
    }

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          company: data.get("company"),
          email: data.get("email"),
          phone: data.get("phone"),
          services: data.getAll("services"),
          budget: data.get("budget"),
          timeline: data.get("timeline"),
          message: data.get("message"),
          website: data.get("website"),
          elapsedMs: Date.now() - startedAt.current,
          page: window.location.pathname,
          utm,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus({ state: "error", message: json.error ?? `Something went wrong. Please email us at ${site.email}.` });
        return;
      }
      setStatus({ state: "sent", name: String(data.get("name") ?? "").trim().split(" ")[0] });
      formRef.current?.reset();
    } catch {
      setStatus({ state: "error", message: `We could not reach the server. Please check your connection or email ${site.email}.` });
    }
  }

  if (status.state === "sent") {
    return (
      <m.div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[420px] flex-col items-start justify-center rounded-[1.75rem] border border-signal/40 bg-electric/15 p-8 focus:outline-none sm:p-12"
      >
        <span className="grid size-14 place-items-center rounded-full bg-signal text-ink">
          <CheckCircle2 className="size-7" aria-hidden />
        </span>
        <h2 className="mt-8 text-3xl sm:text-4xl">Thank you{status.name ? `, ${status.name}` : ""}.</h2>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-mist">
          Your enquiry is with us. We will reply within two working days to arrange a short call.
        </p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-8 text-[15px] font-medium text-paper underline underline-offset-4 hover:text-signal"
        >
          Send another enquiry
        </button>
      </m.div>
    );
  }

  const sending = status.state === "sending";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative rounded-[1.75rem] border border-line bg-ink-raised p-6 sm:p-10" aria-describedby="form-note">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name} required>
          <input id="name" name="name" data-field="name" autoComplete="name" maxLength={LIMITS.name} className={inputClass} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} required />
        </Field>
        <Field id="company" label="Company" optional>
          <input id="company" name="company" autoComplete="organization" maxLength={LIMITS.company} className={inputClass} />
        </Field>
        <Field id="email" label="Email" error={errors.email} required>
          <input id="email" name="email" data-field="email" type="email" autoComplete="email" inputMode="email" maxLength={LIMITS.email} className={inputClass} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} required />
        </Field>
        <Field id="phone" label="Phone or WhatsApp" error={errors.phone} optional>
          <input id="phone" name="phone" data-field="phone" type="tel" autoComplete="tel" inputMode="tel" maxLength={LIMITS.phone} placeholder="+44, +971, +1 or +92" className={inputClass} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined} />
        </Field>
      </div>

      <fieldset className="mt-8" aria-describedby={errors.services ? "services-error" : undefined}>
        <legend className="text-[15px] font-medium">
          What can we help with? <span className="text-mist-deep">Choose any</span>
        </legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {SERVICE_OPTIONS.map((opt, i) => (
            <label
              key={opt.value}
              className="group relative flex cursor-pointer items-center gap-3 rounded-xl border border-line-strong bg-ink px-4 py-3.5 transition-colors hover:border-mist-deep has-[:checked]:border-signal has-[:checked]:bg-signal/10 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-signal"
            >
              <input
                type="checkbox"
                name="services"
                value={opt.value}
                defaultChecked={preselected === opt.value}
                data-field={i === 0 ? "services" : undefined}
                className="peer sr-only"
              />
              <span className="grid size-5 shrink-0 place-items-center rounded-md border border-line-strong text-transparent transition-colors peer-checked:border-signal peer-checked:bg-signal peer-checked:text-ink" aria-hidden>
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              <span className="text-[15px]">{opt.label}</span>
            </label>
          ))}
        </div>
        <ErrorText id="services-error" message={errors.services} />
      </fieldset>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Field id="budget" label="Budget range" error={errors.budget} required>
          <select id="budget" name="budget" data-field="budget" defaultValue="" className={cn(inputClass, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 fill=%22none%22><path d=%22M1 1.5l5 5 5-5%22 stroke=%22%23a6abc2%22 stroke-width=%221.6%22/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10")} aria-invalid={!!errors.budget} aria-describedby={errors.budget ? "budget-error" : undefined} required>
            <option value="" disabled>
              Select a range
            </option>
            {BUDGET_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="timeline" label="Timeline" error={errors.timeline} required>
          <select id="timeline" name="timeline" data-field="timeline" defaultValue="" className={cn(inputClass, "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22 fill=%22none%22><path d=%22M1 1.5l5 5 5-5%22 stroke=%22%23a6abc2%22 stroke-width=%221.6%22/></svg>')] bg-[position:right_1rem_center] bg-no-repeat pr-10")} aria-invalid={!!errors.timeline} aria-describedby={errors.timeline ? "timeline-error" : undefined} required>
            <option value="" disabled>
              When would you like to start?
            </option>
            {TIMELINE_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-8">
        <Field id="message" label="Tell us about the project" error={errors.message} required>
          <textarea
            id="message"
            name="message"
            data-field="message"
            rows={6}
            maxLength={LIMITS.message}
            placeholder="What are you building, who is it for and what does success look like?"
            className={cn(inputClass, "resize-y leading-relaxed")}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            required
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive technology. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <AnimatePresence>
        {status.state === "error" && (
          <m.div
            ref={resultRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-8 flex gap-3 rounded-xl border border-ember/50 bg-ember/10 p-4 text-[15px] leading-relaxed focus:outline-none"
          >
            <AlertCircle className="mt-0.5 size-5 shrink-0 text-ember" aria-hidden />
            <p>{status.message}</p>
          </m.div>
        )}
      </AnimatePresence>

      <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="max-w-sm text-sm leading-relaxed text-mist">
          We use your details only to reply. See our{" "}
          <Link href="/privacy" className="text-paper underline underline-offset-4">
            privacy notice
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-paper px-7 text-[16px] font-medium text-ink transition-colors hover:bg-signal disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Sending
            </>
          ) : (
            <>
              Send enquiry
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </>
          )}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {sending ? "Sending your enquiry" : ""}
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  required,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-[15px] font-medium">
        <span>
          {label}
          {required && (
            <span className="text-signal" aria-hidden>
              {" "}
              *
            </span>
          )}
        </span>
        {optional && <span className="text-sm font-normal text-mist-deep">Optional</span>}
      </label>
      {children}
      <ErrorText id={`${id}-error`} message={error} />
    </div>
  );
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm text-ember">
      <AlertCircle className="size-4 shrink-0" aria-hidden />
      {message}
    </p>
  );
}
