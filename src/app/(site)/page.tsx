import type { Metadata } from "next";
import { Hero } from "@/components/site/home/hero";
import {
  FeaturedServices,
  FinalCta,
  HowItWorks,
  Leadership,
  PodcastFeature,
  SpecialPrograms,
  StatsBand,
  WhoWeAre,
  WhyRetain,
} from "@/components/site/home/sections";
import { company } from "@/data/vc";

export const metadata: Metadata = {
  title: `${company.name} | ${company.tagline}`,
  description: company.intro,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <FeaturedServices />
      <HowItWorks />
      <WhyRetain />
      <StatsBand />
      <Leadership />
      <SpecialPrograms />
      <PodcastFeature />
      <FinalCta />
    </>
  );
}
