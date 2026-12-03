"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus } from "lucide-react";
import { type FormEvent, useRef, useState, useSyncExternalStore } from "react";
import { occasions, reservationTimes, site } from "@/lib/content";
import { EASE, Eyebrow, MaskedLines, Reveal } from "../ui";

type Form = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  notes: string;
};

type Errors = Partial<Record<keyof Form, string>>;

const MAX_GUESTS = 12;
const EMPTY: Form = { name: "", email: "", phone: "", date: "", time: "", guests: 2, occasion: "None", notes: "" };

function isoDate(d: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const noopSubscribe = () => () => {};

/** Bookable window as "min|max" ISO dates. Empty on the server, so the HTML never disagrees about "today". */
function useBookingWindow() {
  const value = useSyncExternalStore(
    noopSubscribe,
    () => {
      const today = new Date();
      const max = new Date();
      max.setDate(today.getDate() + 90);
      return `${isoDate(today)}|${isoDate(max)}`;
    },
    () => "|",
  );
  const [min, max] = value.split("|");
  return { min, max };
}

function validate(form: Form): Errors {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) errors.email = "Please enter a valid email address.";
  if (form.phone.replace(/[^\d]/g, "").length < 7) errors.phone = "Please enter a phone number.";
  if (!form.date) errors.date = "Please choose a date.";
  if (!form.time) errors.time = "Please choose a time.";
  return errors;
}

function prettyDate(value: string) {
  if (!value) return "";
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

export default function Reservation() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const range = useBookingWindow();
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)?.focus();
      return;
    }
    setStatus("sending");
    // TODO: connect to a booking backend (e.g. a route handler, OpenTable or Resy).
    // Until then the request is only shown back to the guest, not sent anywhere.
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("done");
  };

  const reset = () => {
    setForm(EMPTY);
    setStatus("idle");
  };

  return (
    <section id="reserve" className="relative section-pad py-32 md:py-44">
      <div className="grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow index="04">Reservations</Eyebrow>
          </Reveal>
          <h2 className="mt-10 font-display text-[clamp(44px,6vw,100px)] leading-[0.92] font-light text-ivory">
            <MaskedLines
              lines={[
                "Reserve",
                <>
                  your <em className="text-champagne italic">evening</em>
                </>,
              ]}
            />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-sm text-[15px] leading-[1.8] text-ivory/65">
              Tables open ninety days ahead. For parties over eight, private dining or the chef&apos;s table, please
              call us directly.
            </p>
            <dl className="mt-10 grid max-w-sm grid-cols-2 gap-6 border-t border-ivory/10 pt-8 text-sm">
              <div>
                <dt className="text-[10px] tracking-[0.32em] text-champagne uppercase">Call</dt>
                <dd className="mt-2 text-ivory/80">
                  <a className="link-underline" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                    {site.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.32em] text-champagne uppercase">Dress</dt>
                <dd className="mt-2 text-ivory/80">Smart, relaxed</dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div className="glass-panel-strong relative overflow-hidden rounded-sm p-6 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait" initial={false}>
              {status !== "done" ? (
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="grid gap-x-8 gap-y-8 sm:grid-cols-2"
                >
                  <Field label="Full name" error={errors.name} className="sm:col-span-2">
                    <input
                      data-field="name"
                      className="field-input"
                      autoComplete="name"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => set("name", e.target.value)}
                      aria-invalid={!!errors.name}
                    />
                  </Field>
                  <Field label="Email" error={errors.email}>
                    <input
                      data-field="email"
                      type="email"
                      className="field-input"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      aria-invalid={!!errors.email}
                    />
                  </Field>
                  <Field label="Phone" error={errors.phone}>
                    <input
                      data-field="phone"
                      type="tel"
                      className="field-input"
                      autoComplete="tel"
                      placeholder="+44"
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                      aria-invalid={!!errors.phone}
                    />
                  </Field>
                  <Field label="Date" error={errors.date}>
                    <input
                      data-field="date"
                      type="date"
                      className="field-input"
                      min={range.min || undefined}
                      max={range.max || undefined}
                      value={form.date}
                      onChange={(e) => set("date", e.target.value)}
                      aria-invalid={!!errors.date}
                    />
                  </Field>
                  <Field label="Party size">
                    <div className="flex items-center justify-between border-b border-ivory/20 pb-3">
                      <button
                        type="button"
                        className="stepper-btn"
                        onClick={() => set("guests", Math.max(1, form.guests - 1))}
                        disabled={form.guests <= 1}
                        aria-label="Fewer guests"
                      >
                        <Minus size={14} strokeWidth={1.5} />
                      </button>
                      <span className="font-display text-3xl text-ivory tabular-nums" aria-live="polite">
                        {form.guests}
                        <span className="ml-2 font-sans text-xs tracking-[0.2em] text-ivory/50 uppercase">
                          {form.guests === 1 ? "guest" : "guests"}
                        </span>
                      </span>
                      <button
                        type="button"
                        className="stepper-btn"
                        onClick={() => set("guests", Math.min(MAX_GUESTS, form.guests + 1))}
                        disabled={form.guests >= MAX_GUESTS}
                        aria-label="More guests"
                      >
                        <Plus size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                  </Field>

                  <Field label="Time" error={errors.time} className="sm:col-span-2">
                    <div data-field="time" tabIndex={-1} role="radiogroup" aria-label="Time" className="flex flex-wrap gap-2 pt-1">
                      {reservationTimes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          role="radio"
                          aria-checked={form.time === t}
                          onClick={() => set("time", t)}
                          className={`time-chip ${form.time === t ? "is-selected" : ""}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </Field>

                  <Field label="Occasion">
                    <select className="field-input" value={form.occasion} onChange={(e) => set("occasion", e.target.value)}>
                      {occasions.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Requests & allergies">
                    <input
                      className="field-input"
                      placeholder="Optional"
                      value={form.notes}
                      onChange={(e) => set("notes", e.target.value)}
                    />
                  </Field>

                  <div className="flex flex-col gap-5 pt-2 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-ivory/45">We hold tables for 15 minutes.</p>
                    <button type="submit" className="btn-gold btn-lg min-w-[220px] justify-center" disabled={status === "sending"}>
                      {status === "sending" ? (
                        <span className="flex items-center gap-3">
                          <span className="h-3 w-3 animate-spin rounded-full border border-ink/30 border-t-ink" />
                          Reserving…
                        </span>
                      ) : (
                        "Request table"
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="flex min-h-[460px] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-champagne/60 text-champagne">
                    <Check size={22} strokeWidth={1.3} />
                  </span>
                  <h3 className="mt-8 font-display text-5xl font-light text-ivory">
                    Thank you, <em className="text-champagne italic">{form.name.trim().split(" ")[0]}</em>
                  </h3>
                  <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-ivory/65">
                    Your request for {form.guests} {form.guests === 1 ? "guest" : "guests"} on {prettyDate(form.date)} at{" "}
                    {form.time} has been received. We&apos;ll confirm by email at {form.email.trim()}.
                  </p>
                  <button onClick={reset} className="link-underline mt-10 text-[11px] tracking-[0.28em] text-ivory uppercase">
                    Make another request
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="mb-3 block text-[10px] tracking-[0.32em] text-champagne/90 uppercase">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 block text-xs text-[#e7a38a]"
            role="alert"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}
