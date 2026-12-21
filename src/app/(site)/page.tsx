import { getSettings } from "@/lib/data";
import { homeFaqs, processSteps } from "@/lib/content/home";
import { Hero } from "@/components/sections/hero";
import { Manifesto } from "@/components/sections/manifesto";
import { TrustBar } from "@/components/sections/trust-bar";
import { ServicesGrid } from "@/components/sections/services-grid";
import { IndustriesGrid } from "@/components/sections/industries-grid";
import { WhyChoose } from "@/components/sections/why-choose";
import { StatsBand } from "@/components/sections/stats-band";
import { WorkResults } from "@/components/sections/work-results";
import { Process } from "@/components/sections/process";
import { InquirySection } from "@/components/sections/inquiry-section";
import { Testimonials } from "@/components/sections/testimonials";
import { Faq } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";

export default async function HomePage() {
  const settings = await getSettings();
  return (
    <>
      <Hero settings={settings} />
      <Manifesto />
      <ServicesGrid />
      <StatsBand stats={settings.stats} showExpertise />
      <TrustBar settings={settings} />
      <IndustriesGrid />
      <WhyChoose />
      <WorkResults />
      <Process steps={processSteps} />
      <InquirySection />
      <Testimonials />
      <Faq page="home" fallback={homeFaqs} />
      <CtaBand title="Ready to scale your brand?" />
    </>
  );
}
