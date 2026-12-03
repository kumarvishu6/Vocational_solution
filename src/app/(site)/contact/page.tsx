import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarCheck, Clock, Mail, MapPin, Phone, Printer } from "lucide-react";
import { FaqList } from "@/components/site/faq-list";
import { InquiryForm } from "@/components/site/inquiry-form";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/ui/reveal";
import { company, faqs, offices } from "@/data/vc";

export const metadata: Metadata = {
  title: `Contact | ${company.name}`,
  description: `Request a free consultation with ${company.name}. Call ${company.phone} or send a message.`,
};

const quickActions = [
  { icon: Phone, title: "Call the office", value: company.phone, note: "Speak with our team", href: `tel:${company.phoneHref}` },
  { icon: Mail, title: "Email us", value: company.email, note: "Reply within one business day", href: `mailto:${company.email}` },
  { icon: CalendarCheck, title: "Book a consultation", value: "Choose a time online", note: "Free and paid options", href: "/book" },
];

const directions = (lines: string[]) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lines.join(", "))}`;

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { topic } = await searchParams;
  const defaultTopic = typeof topic === "string" ? topic.slice(0, 120) : "";

  const details = [
    { icon: Phone, label: "Second line", value: company.phoneAlt, href: `tel:${company.phoneAltHref}` },
    { icon: Printer, label: "Fax", value: company.fax },
    { icon: MapPin, label: "Mailing address", value: company.mailing.join(", ") },
  ];

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about your case" crumbs={[{ label: "Contact" }]}>
        Tell us about your matter and our office will reply within one business day. Initial consultations are free.
      </PageHero>

      <section className="bg-cloud pb-16 sm:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <ul className="relative z-10 -mt-8 grid grid-cols-1 gap-4 sm:-mt-12 sm:grid-cols-3">
            {quickActions.map((a, i) => {
              const internal = a.href.startsWith("/");
              const inner = (
                <>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-300 transition-colors group-hover:bg-gold-400 group-hover:text-navy-950">
                    <a.icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">{a.title}</span>
                    <span className="mt-0.5 block truncate font-semibold text-navy-900">{a.value}</span>
                    <span className="block text-sm text-ink-500">{a.note}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy-900" />
                </>
              );
              const cls =
                "group flex items-center gap-4 rounded-md bg-white p-5 shadow-lg shadow-navy-900/5 ring-1 ring-navy-900/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-gold-400";
              return (
                <li key={a.title} className="animate-fade-up min-w-0" style={{ animationDelay: `${i * 80}ms` }}>
                  {internal ? (
                    <Link href={a.href} className={cls}>
                      {inner}
                    </Link>
                  ) : (
                    <a href={a.href} className={cls}>
                      {inner}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-10 grid gap-8 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
            <Reveal>
              <div className="rounded-md bg-white p-6 shadow-sm ring-1 ring-navy-900/10 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">Send a message</p>
                <h2 className="font-heading mt-2 text-3xl font-bold uppercase tracking-wide text-navy-900">Tell us about your matter</h2>
                <p className="mt-2 text-sm text-ink-500">Takes about two minutes. Fields marked optional can be skipped.</p>
                <div className="mt-8">
                  <InquiryForm defaultTopic={defaultTopic} />
                </div>
              </div>
            </Reveal>

            <aside className="space-y-6">
              <Reveal from="right">
                <div className="rounded-md bg-navy-900 p-7 text-white">
                  <p className="flex items-center gap-2 text-sm text-gold-300">
                    <Clock className="h-4 w-4" /> We reply within one business day
                  </p>
                  <p className="font-heading mt-4 text-xl font-bold uppercase tracking-wide">More ways to reach us</p>
                  <ul className="mt-5 space-y-4">
                    {details.map((d) => (
                      <li key={d.label} className="flex items-start gap-3">
                        <d.icon className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                        <span>
                          <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/50">{d.label}</span>
                          {d.href ? (
                            <a href={d.href} className="text-[0.95rem] hover:text-gold-300">
                              {d.value}
                            </a>
                          ) : (
                            <span className="text-[0.95rem]">{d.value}</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal from="right" delay={100}>
                <div className="rounded-md bg-white p-7 shadow-sm ring-1 ring-navy-900/10">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-heading text-xl font-bold uppercase tracking-wide text-navy-900">Offices</p>
                    <Link href="/locations" className="text-xs font-semibold uppercase tracking-[0.16em] text-amaranth-500 hover:text-navy-900">
                      All locations
                    </Link>
                  </div>
                  <ul className="mt-4 divide-y divide-navy-900/10">
                    {offices.map((o) => (
                      <li key={o.city} className="flex items-start justify-between gap-4 py-4 first:pt-2 last:pb-0">
                        <span className="text-sm leading-relaxed text-ink-500">
                          <span className="block font-semibold text-navy-900">{o.city}</span>
                          {o.lines.join(", ")}
                        </span>
                        <a
                          href={directions(o.lines)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Directions to the ${o.city} office`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cloud text-navy-900 transition-colors hover:bg-gold-400"
                        >
                          <MapPin className="h-4 w-4" />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 rounded-md bg-cloud px-4 py-3 text-xs leading-relaxed text-ink-500">
                    Evaluations are available in-office, virtually, or at home.
                  </p>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">Before you reach out</p>
            <h2 className="font-heading mt-2 text-3xl font-bold uppercase tracking-wide text-navy-900 sm:text-4xl">Common questions</h2>
            <p className="mt-4 max-w-sm text-ink-500">Quick answers about how we work. Anything else, just ask.</p>
            <Link
              href="/fees"
              className="font-heading mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-navy-900 hover:text-amaranth-500"
            >
              View fees & pay online <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <FaqList items={faqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
