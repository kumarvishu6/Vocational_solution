"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, Lock } from "lucide-react";
import { services } from "@/data/vc";
import { cn } from "@/lib/utils";

const field =
  "h-12 w-full rounded-md border border-navy-900/15 bg-white px-4 text-[0.95rem] text-navy-900 outline-none transition-colors placeholder:text-ink-300 focus:border-navy-900 focus:ring-2 focus:ring-navy-900/10";
const labelClass = "mb-1.5 block text-sm font-medium text-ink-700";

const topics = [...services.map((s) => s.title), "Fees or payment", "Other / not sure"];
const roles = ["Attorney", "Individual", "Employer", "Other"];

function Select({ id, name, label, options, placeholder, defaultValue, required }: {
  id: string;
  name: string;
  label: string;
  options: string[];
  placeholder: string;
  defaultValue?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label} {!required && <span className="font-normal text-ink-300">(optional)</span>}
      </label>
      <div className="relative">
        <select
          id={id}
          name={name}
          required={required}
          defaultValue={defaultValue ?? ""}
          className={cn(field, "cursor-pointer appearance-none pr-10 invalid:text-ink-300")}
        >
          <option value="" disabled={required}>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o} className="text-navy-900">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
      </div>
    </div>
  );
}

/** Reads ?topic= in the browser, so the contact page can stay pre-built and fast. */
export function InquiryFormFromUrl() {
  const topic = useSearchParams().get("topic")?.slice(0, 120) ?? "";
  return <InquiryForm key={topic} defaultTopic={topic} />;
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
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <Select
        id="c-topic"
        name="topic"
        label="How can we help?"
        options={topics}
        placeholder="Select a service…"
        defaultValue={defaultTopic ? "Fees or payment" : undefined}
        required
      />
      <Select id="c-role" name="role" label="I am a" options={roles} placeholder="Select…" />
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
      <div className="sm:col-span-2">
        <label htmlFor="c-message" className={labelClass}>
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
      </div>
      <fieldset className="flex flex-wrap items-center gap-x-6 gap-y-2 sm:col-span-2">
        <legend className="float-left mr-6 text-sm font-medium text-ink-700">Best way to reach you</legend>
        {["Email", "Phone"].map((m) => (
          <label key={m} className="flex cursor-pointer items-center gap-2 text-sm text-ink-700">
            <input type="radio" name="preferred" value={m} defaultChecked={m === "Email"} className="h-4 w-4 accent-navy-900" />
            {m}
          </label>
        ))}
      </fieldset>

      {status === "error" && (
        <p className="rounded-md bg-amaranth-100 px-4 py-3 text-sm text-amaranth-600 sm:col-span-2">{error}</p>
      )}

      <div className="flex flex-col-reverse gap-4 border-t border-navy-900/10 pt-6 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-ink-500">
          <Lock className="h-3.5 w-3.5 shrink-0 text-gold-600" />
          Confidential, whether or not we are retained.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="font-heading inline-flex h-12 items-center justify-center gap-2 rounded-md bg-navy-900 px-8 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-navy-800 disabled:opacity-70"
        >
          {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
          Send message
        </button>
      </div>
    </form>
  );
}
