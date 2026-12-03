import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  images: {
    // Photos the admin uploads live in the Supabase "media" bucket.
    remotePatterns: supabaseUrl ? [new URL(`${supabaseUrl}/storage/v1/object/public/**`)] : [],
  },
  redirects() {
    // Old WordPress addresses, so links and search results keep working after the switch.
    const services = ["personal-injury", "marital-dissolution", "collaborative-divorce", "other-litigation-support", "vocational-rehabilitation"];
    return [
      ...services.map((s) => ({ source: `/${s}`, destination: `/services/${s}`, permanent: true })),
      { source: "/career-counseling-services-from-vocational-concepts", destination: "/services/career-counseling", permanent: true },
      { source: "/team-of-evaluators", destination: "/team", permanent: true },
      { source: "/cindy-fisher", destination: "/about#ms-fisher", permanent: true },
      { source: "/reviews", destination: "/about", permanent: true },
      { source: "/e-signature-document", destination: "/contact", permanent: true },
      { source: "/:page(home|sample-page|coming-soon)", destination: "/", permanent: true },
      { source: "/:page(shop|cart|my-account)", destination: "/fees", permanent: true },
      { source: "/product/:slug*", destination: "/fees", permanent: true },
      { source: "/product-category/:slug*", destination: "/fees", permanent: true },
      { source: "/checkout/:path*", destination: "/fees", permanent: false },
    ];
  },
};

export default nextConfig;
