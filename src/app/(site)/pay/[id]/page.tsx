import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Check, ChevronRight, Lock, Mail, Phone, ShieldCheck } from "lucide-react";
import { PayPalButton } from "@/components/site/paypal-button";
import { allProducts, company, formatPrice, movingBarItems, paypal, paypalButtonFor, team } from "@/data/vc";
import { getProducts } from "@/lib/content";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(paypal.buttons).map((id) => ({ id }));
}

async function findProduct(id: string) {
  return (await getProducts()).find((p) => p.id === id) ?? allProducts.find((p) => p.id === id);
}

export async function generateMetadata({ params }: PageProps<"/pay/[id]">): Promise<Metadata> {
  const product = await findProduct((await params).id);
  return { title: `Pay for ${product?.name ?? "a service"} | ${company.name}`, robots: { index: false } };
}

const progress = ["Choose service", "Payment", "Confirmation"];
const director = team[0];

export default async function PayPage({ params }: PageProps<"/pay/[id]">) {
  const { id } = await params;
  const product = await findProduct(id);
  const buttonId = paypalButtonFor(id);
  if (!product || product.price === null || !buttonId) notFound();

  const isRetainer = id.startsWith("retainer-");
  const kind = isRetainer ? "Litigation retainer" : id.startsWith("career-") ? "Career counseling" : "Consultation";
  const nextSteps = [
    { title: "Pay securely", text: "PayPal, Venmo, Apple Pay, or any debit or credit card. No PayPal account needed." },
    { title: "Receipt by email", text: "PayPal emails your receipt as soon as the payment goes through." },
    {
      title: "We follow up",
      text: isRetainer
        ? "Within one business day, with the scope of service letter and case information form."
        : "Within one business day, to schedule and confirm the next steps.",
    },
  ];

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <Image
          src="/images/courthouse-dusk.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[30%_center] opacity-30"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/60" />
        <div className="mx-auto max-w-6xl px-6 pb-28 pt-8 sm:pb-32 sm:pt-12 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/55">
              <Link href="/" className="hover:text-gold-300">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link href="/fees" className="hover:text-gold-300">
                Fees
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-gold-300">Payment</span>
            </nav>
            <ol aria-label="Payment progress" className="flex items-center gap-2 sm:gap-3">
              {progress.map((step, i) => (
                <li key={step} className="flex items-center gap-2 sm:gap-3">
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "flex h-6 w-6 items-center justify-center rounded-full text-[0.7rem] font-bold",
                        i === 0 && "bg-gold-400 text-navy-950",
                        i === 1 && "bg-white text-navy-950 ring-4 ring-white/15",
                        i === 2 && "border border-white/30 text-white/50"
                      )}
                    >
                      {i === 0 ? <Check className="h-3.5 w-3.5" /> : i + 1}
                    </span>
                    <span className={cn("text-xs font-medium", i === 1 ? "text-white" : "text-white/55", i !== 1 && "max-sm:hidden")}>
                      {step}
                    </span>
                  </span>
                  {i < progress.length - 1 && <span className="h-px w-5 bg-white/25 sm:w-8" />}
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-10 flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold-300">
            <span className="h-px w-10 bg-gold-400" />
            Secure online payment
          </p>
          <h1 className="font-heading mt-4 text-[2rem] font-semibold uppercase leading-[1.08] tracking-[0.02em] sm:text-5xl">
            Complete your payment
          </h1>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-500" />
      </section>

      <section className="bg-cloud pb-16 sm:pb-24">
        <div className="mx-auto -mt-20 grid max-w-6xl gap-6 px-6 sm:-mt-24 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8 lg:px-10">
          {/* Payment first on phones, on the right on larger screens. */}
          <aside className="animate-fade-up lg:order-2">
            <div className="overflow-hidden rounded-md bg-white shadow-xl shadow-navy-900/10 ring-1 ring-navy-900/10 lg:sticky lg:top-28">
              <div className="flex items-center justify-between bg-navy-900 px-6 py-4 text-white">
                <p className="font-heading text-sm font-semibold uppercase tracking-[0.18em]">Order summary</p>
                <span className="flex items-center gap-1.5 text-xs text-gold-300">
                  <Lock className="h-3.5 w-3.5" /> Secure
                </span>
              </div>
              <div className="p-6">
                <div className="flex justify-between gap-4">
                  <div>
                    <p className="font-semibold text-navy-900">{product.name}</p>
                    <p className="mt-0.5 text-sm text-ink-500">{product.detail ?? kind}</p>
                  </div>
                  <p className="shrink-0 font-semibold text-navy-900">{formatPrice(product.price)}</p>
                </div>
                <dl className="mt-5 space-y-2 border-t border-dashed border-navy-900/15 pt-5 text-sm">
                  <div className="flex justify-between text-ink-500">
                    <dt>Subtotal</dt>
                    <dd>{formatPrice(product.price)}</dd>
                  </div>
                  <div className="flex justify-between text-ink-500">
                    <dt>Processing fee</dt>
                    <dd>None</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-navy-900/10 pt-4">
                    <dt className="font-semibold text-navy-900">Total due today</dt>
                    <dd className="font-heading text-3xl font-bold text-navy-900">
                      <span className="mr-1.5 align-middle text-xs font-medium text-ink-500">USD</span>
                      {formatPrice(product.price)}
                    </dd>
                  </div>
                </dl>
                <div className="mt-6">
                  <PayPalButton buttonId={buttonId} />
                </div>
              </div>
              <p className="flex items-start gap-2.5 border-t border-navy-900/10 bg-cloud/60 px-6 py-4 text-xs leading-relaxed text-ink-500">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                Payments are processed by PayPal. Your card details are never shared with or stored on this website.
              </p>
            </div>
          </aside>

          <div className="grid content-start gap-6 lg:order-1">
            <article className="animate-fade-up relative overflow-hidden rounded-md bg-white p-7 shadow-sm ring-1 ring-navy-900/10 sm:p-9" style={{ animationDelay: "100ms" }}>
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-400 to-amaranth-500" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">{kind}</p>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                <h2 className="font-heading text-2xl font-bold uppercase tracking-wide text-navy-900 sm:text-3xl">{product.name}</h2>
                <p className="flex items-baseline gap-2">
                  <span className="font-heading text-3xl font-bold text-navy-900">{formatPrice(product.price)}</span>
                  {product.detail && <span className="text-sm text-ink-500">{product.detail}</span>}
                </p>
              </div>
              {product.description && <p className="mt-5 max-w-2xl leading-relaxed text-ink-700">{product.description}</p>}

              <div className="mt-8 rounded-md bg-cloud p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  {director.photo && (
                    <Image
                      src={director.photo}
                      alt={director.name}
                      width={64}
                      height={64}
                      className="h-14 w-14 shrink-0 rounded-full object-cover object-top ring-2 ring-gold-400 ring-offset-2 ring-offset-cloud"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink-500">Provided by</p>
                    <p className="font-semibold text-navy-900">
                      {director.name}, <span className="font-normal text-ink-500">{director.credentials}</span>
                    </p>
                    <p className="text-sm text-ink-500">{director.role}</p>
                  </div>
                </div>
                <ul className="mt-5 grid gap-2.5 border-t border-navy-900/10 pt-5 sm:grid-cols-3 sm:gap-4">
                  {movingBarItems.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-snug text-ink-700">
                      <BadgeCheck className="mt-px h-4 w-4 shrink-0 text-gold-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            <div className="animate-fade-up rounded-md bg-white p-7 shadow-sm ring-1 ring-navy-900/10 sm:p-9" style={{ animationDelay: "200ms" }}>
              <h2 className="font-heading text-lg font-bold uppercase tracking-[0.12em] text-navy-900">What happens next</h2>
              <ol className="relative mt-7 grid gap-7 sm:grid-cols-3 sm:gap-6">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="relative flex gap-4 sm:block">
                    {i < nextSteps.length - 1 && (
                      <span aria-hidden className="absolute -right-6 left-12 top-5 border-t-2 border-dashed border-gold-400/70 max-sm:hidden" />
                    )}
                    <span className="font-heading relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-gold-300 ring-4 ring-white">
                      {i + 1}
                    </span>
                    <div className="sm:mt-4">
                      <p className="font-semibold text-navy-900">{s.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-500">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="animate-fade-up flex flex-col gap-4 rounded-md bg-navy-900 p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8" style={{ animationDelay: "300ms" }}>
              <div>
                <p className="font-heading text-lg font-semibold uppercase tracking-wide">Questions before you pay?</p>
                <p className="mt-1 text-sm text-white/70">Prefer to pay by phone or invoice? Our office is happy to help.</p>
              </div>
              <div className="flex flex-col gap-2 text-sm sm:items-end">
                <a href={`tel:${company.phoneHref}`} className="flex items-center gap-2 font-semibold text-gold-300 hover:text-gold-200">
                  <Phone className="h-4 w-4" /> {company.phone}
                </a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-2 text-white/80 hover:text-white">
                  <Mail className="h-4 w-4" /> {company.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
