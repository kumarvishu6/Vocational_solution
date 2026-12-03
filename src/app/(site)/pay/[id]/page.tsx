import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Lock, Mail, Phone, ShieldCheck } from "lucide-react";
import { PayPalButton } from "@/components/site/paypal-button";
import { allProducts, company, formatPrice, paypal, paypalButtonFor } from "@/data/vc";
import { getProducts } from "@/lib/content";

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

export default async function PayPage({ params }: PageProps<"/pay/[id]">) {
  const { id } = await params;
  const product = await findProduct(id);
  const buttonId = paypalButtonFor(id);
  if (!product || product.price === null || !buttonId) notFound();

  const isRetainer = id.startsWith("retainer-");
  const nextSteps = [
    { icon: Lock, title: "Pay securely", text: "Use PayPal, Venmo, or any major debit or credit card. No PayPal account needed." },
    { icon: Mail, title: "Receipt by email", text: "PayPal emails your receipt as soon as the payment goes through." },
    {
      icon: Phone,
      title: "We follow up",
      text: isRetainer
        ? "Our office contacts you within one business day with the scope of service letter and case information form."
        : "Our office contacts you within one business day to schedule and confirm next steps.",
    },
  ];

  return (
    <section className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-ink-500">
          <Link href="/fees" className="hover:text-navy-900">
            Fees
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-medium text-navy-900">Payment</span>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
          <div className="animate-fade-up">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">Secure online payment</p>
            <h1 className="font-heading mt-3 text-4xl font-bold uppercase leading-tight tracking-wide text-navy-900 sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 flex items-baseline gap-3">
              <span className="font-heading text-4xl font-bold text-navy-900">{formatPrice(product.price)}</span>
              {product.detail && <span className="text-ink-500">{product.detail}</span>}
            </p>
            {product.description && <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-ink-700">{product.description}</p>}

            <h2 className="font-heading mt-12 text-lg font-bold uppercase tracking-wide text-navy-900">What happens next</h2>
            <ol className="mt-5 grid gap-5">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cloud text-gold-600">
                    <s.icon className="h-[1.1rem] w-[1.1rem]" />
                  </span>
                  <div>
                    <p className="font-semibold text-navy-900">
                      {i + 1}. {s.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-ink-500">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="animate-fade-up lg:pt-2" style={{ animationDelay: "120ms" }}>
            <div className="rounded-lg bg-cloud p-6 sm:p-8 lg:sticky lg:top-28">
              <h2 className="text-lg font-semibold text-navy-900">Payment</h2>
              <div className="mt-5 flex justify-between gap-4 text-sm">
                <span className="font-medium text-navy-900">
                  {product.name}
                  {product.detail && <span className="font-normal text-ink-500"> · {product.detail}</span>}
                </span>
                <span className="shrink-0 font-medium text-navy-900">{formatPrice(product.price)}</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between border-t border-navy-900/10 pt-4">
                <span className="font-semibold text-navy-900">Total</span>
                <span className="font-heading text-3xl font-bold text-navy-900">
                  <span className="mr-1.5 align-middle text-xs font-medium text-ink-500">USD</span>
                  {formatPrice(product.price)}
                </span>
              </div>
              <div className="mt-6 rounded-md bg-white p-4 ring-1 ring-navy-900/10">
                <PayPalButton buttonId={buttonId} />
              </div>
              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-ink-500">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                Payment is processed by PayPal. Card details never touch this website.
              </p>
              <p className="mt-3 text-xs text-ink-500">
                Prefer to pay by phone or invoice? Call{" "}
                <a href={`tel:${company.phoneHref}`} className="font-medium text-navy-900 underline underline-offset-2">
                  {company.phone}
                </a>
                .
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
