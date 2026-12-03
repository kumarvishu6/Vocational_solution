import { deleteProduct } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/controls";
import { ProductForm, type ProductRow } from "@/components/admin/forms";
import { PageHeader } from "@/components/admin/ui";
import { shopCategories } from "@/data/vc";
import { requireAdmin } from "@/lib/admin";

export default async function AdminFeesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("products").select("*").order("sort");
  const products = ((data ?? []) as ProductRow[]).map((p) => ({ ...p, price: p.price === null ? null : Number(p.price) }));

  return (
    <div className="space-y-8">
      <PageHeader
        title="Fees"
        description="Services and prices on the Fees page and the service pages. Leave the price empty for 'Request a quote'. Untick 'Shown' to hide a fee without deleting it."
      />
      <div className="rounded-lg border border-gold-400 bg-gold-100 px-5 py-4 text-sm leading-relaxed text-navy-900">
        <p className="font-semibold">Fees paid online use your PayPal buttons</p>
        <p className="mt-1">
          The amount a client pays is set on the PayPal button, not here. If you change one of these prices, change the same
          button in your PayPal account too, so the website and PayPal match. A new priced fee shows &quot;Request an invoice&quot;
          until it has its own PayPal button.
        </p>
      </div>
      {shopCategories.map((c) => {
        const rows = products.filter((p) => p.category === c.id);
        return (
          <section key={c.id} className="space-y-3">
            <h2 className="font-heading text-xl font-bold uppercase tracking-wide text-navy-900">{c.title}</h2>
            {rows.map((p) => (
              <div key={p.id} className="space-y-1">
                <ProductForm product={p} />
                <div className="flex justify-end">
                  <DeleteButton action={deleteProduct} id={p.id} label="Delete" confirmText={`Delete "${p.name}"? This cannot be undone.`} />
                </div>
              </div>
            ))}
          </section>
        );
      })}
      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold uppercase tracking-wide text-navy-900">Add a fee</h2>
        <ProductForm />
      </section>
    </div>
  );
}
