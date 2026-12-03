import { Loader2 } from "lucide-react";

/** Shown instantly while an admin page loads, so a click never looks frozen. */
export default function AdminLoading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-live="polite">
      <p className="flex items-center gap-2 text-sm font-medium text-ink-500">
        <Loader2 className="h-4 w-4 animate-spin text-gold-600" /> Loading…
      </p>
      <div className="h-9 w-64 animate-pulse rounded-md bg-navy-900/10" />
      <div className="h-4 w-full max-w-xl animate-pulse rounded bg-navy-900/10" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-28 animate-pulse rounded-lg bg-white shadow-sm ring-1 ring-navy-900/10" />
        ))}
      </div>
      <div className="h-40 animate-pulse rounded-lg bg-white shadow-sm ring-1 ring-navy-900/10" />
    </div>
  );
}
