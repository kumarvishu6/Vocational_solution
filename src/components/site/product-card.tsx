import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { formatPrice, paypalButtonFor, productLabel, type Product } from "@/data/vc";
import { cn } from "@/lib/utils";

const buttonBase =
  "font-heading inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm px-5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-300";

export function ProductCard({ product, delay = 0 }: { product: Product; delay?: number }) {
  const quote = `/contact?topic=${encodeURIComponent(productLabel(product))}`;
  const payable = product.price !== null && paypalButtonFor(product.id);

  return (
    <article
      className="animate-fade-up group relative flex h-full flex-col overflow-hidden rounded-sm bg-white p-7 shadow-sm ring-1 ring-navy-900/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/10"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold-400 to-amaranth-500 transition-transform duration-500 group-hover:scale-x-100" />
      <h3 className="font-heading text-xl font-bold uppercase leading-tight tracking-wide text-navy-900">{product.name}</h3>
      <p className="mt-3 flex items-baseline gap-2">
        <span className="font-heading text-4xl font-bold text-navy-900">{formatPrice(product.price)}</span>
        {product.detail && <span className="text-sm text-ink-500">{product.detail}</span>}
      </p>
      {product.description && <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-ink-500">{product.description}</p>}
      <div className={cn("pt-6", !product.description && "mt-auto")}>
        {payable ? (
          <Link href={`/pay/${product.id}`} className={cn(buttonBase, "bg-navy-900 text-white hover:bg-navy-800")}>
            <Lock className="h-4 w-4" /> Pay {formatPrice(product.price)}
          </Link>
        ) : (
          <Link href={quote} className={cn(buttonBase, "border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white")}>
            {product.price === null ? "Request a quote" : "Request an invoice"} <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </article>
  );
}

/** Compact row for services priced on request. */
export function QuoteRow({ product }: { product: Product }) {
  return (
    <li className="flex items-center justify-between gap-4 border-b border-navy-900/10 py-4 last:border-0">
      <span className="font-medium text-navy-900">{product.name}</span>
      <Link
        href={`/contact?topic=${encodeURIComponent(productLabel(product))}`}
        className="font-heading inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-amaranth-500 transition-colors hover:text-navy-900"
      >
        Request a quote <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </li>
  );
}
