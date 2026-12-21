import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { aboutContent, processSteps } from "@/lib/content/home";
import { PageHero } from "@/components/sections/page-hero";
import { NumberedGrid } from "@/components/ui/numbered-grid";
import { StatsBand } from "@/components/sections/stats-band";
import { WhyChoose } from "@/components/sections/why-choose";
import { Process } from "@/components/sections/process";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { CtaBand } from "@/components/sections/cta-band";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Advolv Media is a performance-focused digital marketing agency helping 100+ businesses grow with Meta ads, social media, AI visibility and websites. Ads that evolve as you grow.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHero
        crumbs={[{ href: "/about", label: "About Us" }]}
        eyebrow="About Advolv Media"
        title={
          <>
            Ads that <span className="accent text-brand-600">evolve</span> as you grow.
          </>
        }
        intro={`${settings.name} is a digital marketing agency providing social media marketing, Meta advertising, ChatGPT business listing & advertising solutions, and website development. With ${settings.stats[0]?.value ?? "4.5+"} years of experience and ${settings.clientsCount} clients served, we help businesses turn attention into qualified leads.`}
      />

      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title="Creative storytelling meets data-driven growth"
              description="Most businesses struggle to balance creative content (reels, graphics, stories) with data-backed campaign optimization. We bring both together under one roof, so your brand builds trust while your campaigns deliver measurable results."
            />
            <p data-reveal className="mt-4 leading-relaxed text-muted">
              Across B2B and B2C campaigns on Facebook and Instagram, we&apos;ve managed {settings.stats[1]?.value ?? "10,000+"} ad campaigns
              for businesses in real estate, education, solar, manufacturing, hospitality and more. We bring that experience to every
              new client, along with an honest approach to pricing, reporting and expectations.
            </p>
          </div>
          <NumberedGrid
            cols={1}
            tone="white"
            items={[
              { title: "Our mission", text: aboutContent.mission },
              { title: "Our vision", text: aboutContent.vision },
            ]}
          />
        </div>
      </section>

      <StatsBand stats={settings.stats} showExpertise />

      <section className="section">
        <div className="container-x">
          <SectionHeading
            align="left"
            eyebrow="Our approach"
            title={
              <>
                How we <span className="accent text-brand-600">think</span> about growth
              </>
            }
          />
          <NumberedGrid className="mt-14" items={aboutContent.approach} cols={3} tone="dark" />
        </div>
      </section>

      <WhyChoose />
      <Process steps={processSteps} />
      <IndustriesGrid tinted={false} />
      <CtaBand />
    </>
  );
}
