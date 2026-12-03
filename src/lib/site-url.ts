// Vercel provides the production domain, so links stay correct after the domain switch.
export const siteUrl = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "vocational-solution.vercel.app"}`;
