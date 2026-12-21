import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { InquirySection } from "@/components/sections/inquiry-section";
import { ServicesGrid } from "@/components/sections/services-grid";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Industry-specific digital marketing for real estate, education, solar, manufacturing, cafes & restaurants and more, with campaigns tailored to how your customers buy.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/industries", label: "Industries" }]}
        eyebrow="Industries We Serve"
        title="Marketing strategies tailored to your industry"
        intro="Buyers in real estate behave nothing like buyers of solar panels or machinery. We build every campaign around how your customers actually research and decide."
      />
      <IndustriesGrid heading={false} cta={false} tinted={false} />
      <ServicesGrid />
      <InquirySection />
    </>
  );
}
