"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, Loader2, Lock } from "lucide-react";
import { services } from "@/data/vc";
import { cn } from "@/lib/utils";

const field =
  "h-12 w-full rounded-md border border-navy-900/15 bg-white px-4 text-[0.95rem] text-navy-900 outline-none transition-colors placeholder:text-ink-300 focus:border-navy-900 focus:ring-2 focus:ring-navy-900/10";
const labelClass = "mb-1.5 block text-sm font-medium text-ink-700";

const roles = ["Attorney", "Individual", "Employer", "Other"];
const topics = [...services.map((s) => s.title), "Fees or payment", "Other / not sure"];
const contactMethods = ["Email", "Phone"];

/** A row of pill-shaped radio buttons. */
function Pills({
  name,
  options,
  defaultValue,
  required,
}: {
  name: string;
  options: string[];
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o, i) => (
        <label key={o} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={o}
            defaultChecked={o === defaultValue}
            required={required && i === 0}
            className="peer sr-only"
          />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-900/15 bg-white px-4 py-2 text-sm font-medium text-ink-700 transition-all hover:border-navy-900/40 peer-checked:border-navy-900 peer-checked:bg-navy-900 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-gold-400">
            {o}
          </span>
        </label>
      ))}
    </div>
  );
}

function Group({ step, title, children }: { step: number; title: string; children: ReactNode }) {
  return (
    <div className="border-t border-navy-900/10 pt-7 first:border-0 first:pt-0">
      <fieldset>
        <legend className="flex items-center gap-3 text-base font-semibold text-navy-900">
          <span className="font-heading flex h-7 w-7 items-center justify-center rounded-full bg-gold-100 text-xs font-bold text-gold-600">
            {step}
          </span>
          {title}
        </legend>
        <div className="mt-4">{children}</div>
      </fieldset>
    </div>
  );
}

export function InquiryForm({ defaultTopic = "" }: { defaultTopic?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [firstName, setFirstName] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const extras = [
      f.role && `Reaching out as: ${f.role}`,
      f.firm && `Firm or company: ${f.firm}`,
      f.preferred && `Best way to reach: ${f.preferred}`,
    ].filter(Boolean);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.name,
          email: f.email,
          phone: f.phone,
          subject: f.topic,
          message: extras.length ? `${f.message}\n\n${extras.join("\n")}` : f.message,
          details: { role: f.role || undefined, firm: f.firm || undefined, preferred: f.preferred || undefined },
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      setFirstName(f.name.trim().split(/\s+/)[0] ?? "");
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="animate-fade-up py-6 text-center sm:py-10">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-400 text-navy-950">
          <CheckCircle2 className="h-8 w-8" />
        </span>
        <p className="font-heading mt-6 text-3xl font-bold uppercase tracking-wide text-navy-900">
          Thank you{firstName && `, ${firstName}`}
        </p>
        <p className="mx-auto mt-3 max-w-md text-ink-500">
          Your message is with our office. We reply within one business day, and your inquiry stays confidential.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/book"
            className="font-heading inline-flex h-12 items-center justify-center gap-2 rounded-md bg-navy-900 px-6 text-sm font-semibold uppercase tracking-[0.14em] text-white hover:bg-navy-800"
          >
            Book a consultation <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/"
            className="font-heading inline-flex h-12 items-center justify-center rounded-md border border-navy-900/20 px-6 text-sm font-semibold uppercase tracking-[0.14em] text-navy-900 hover:border-navy-900"
          >
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-7">
      <Group step={1} title="What can we help with?">
        <Pills name="topic" options={topics} defaultValue={defaultTopic ? "Fees or payment" : undefined} required />
        <p className="mt-4 text-sm text-ink-500">I&apos;m reaching out as</p>
        <div className="mt-2">
          <Pills name="role" options={roles} />
        </div>
      </Group>

      <Group step={2} title="Your details">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="c-name" className={labelClass}>
              Full name
            </label>
            <input id="c-name" name="name" required autoComplete="name" className={field} />
          </div>
          <div>
            <label htmlFor="c-email" className={labelClass}>
              Email
            </label>
            <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="you@lawfirm.com" className={field} />
          </div>
          <div>
            <label htmlFor="c-phone" className={labelClass}>
              Phone <span className="font-normal text-ink-300">(optional)</span>
            </label>
            <input id="c-phone" name="phone" type="tel" autoComplete="tel" className={field} />
          </div>
          <div>
            <label htmlFor="c-firm" className={labelClass}>
              Firm or company <span className="font-normal text-ink-300">(optional)</span>
            </label>
            <input id="c-firm" name="firm" autoComplete="organization" className={field} />
          </div>
        </div>
      </Group>

      <Group step={3} title="Your message">
        <label htmlFor="c-message" className="sr-only">
          Message
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          rows={5}
          defaultValue={defaultTopic ? `I'd like to arrange: ${defaultTopic}` : ""}
          placeholder="Briefly describe the matter, any deadlines, and the vocational questions at issue."
          className={cn(field, "h-auto resize-y py-3 leading-relaxed")}
        />
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-sm text-ink-500">Best way to reach you</span>
          <Pills name="preferred" options={contactMethods} defaultValue="Email" />
        </div>
      </Group>

      {status === "error" && <p className="rounded-md bg-amaranth-100 px-4 py-3 text-sm text-amaranth-600">{error}</p>}

      <div className="flex flex-col-reverse gap-4 border-t border-navy-900/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-ink-500">
          <Lock className="h-3.5 w-3.5 shrink-0 text-gold-600" />
          Confidential, whether or not we are retained.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="shine font-heading inline-flex h-12 items-center justify-center gap-2 rounded-md bg-navy-900 px-8 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-navy-800 disabled:opacity-70"
        >
          {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
          Send message
        </button>
      </div>
    </form>
  );
}
