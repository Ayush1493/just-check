import { ArrowRight } from "lucide-react";
import { getCaseStudies } from "@/lib/data";
import { SectionHeading } from "../ui/section-heading";
import { LinkButton } from "../ui/button";
import { CaseStudyCard } from "./case-study-card";

/** Selected case studies. Renders nothing until real, published case studies exist. */
export async function WorkResults({
  industry,
  title = "Our work & results",
  description = "Selected client projects with the objective, the strategy we used and verified outcomes.",
}: {
  industry?: string;
  title?: string;
  description?: string;
}) {
  let items = await getCaseStudies({ featured: !industry, industry, limit: 3 });
  if (!items.length && !industry) items = await getCaseStudies({ limit: 3 });
  if (!items.length) return null;

  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Case Studies" title={title} description={description} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((cs, i) => (
            <CaseStudyCard key={cs.id} cs={cs} i={i} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <LinkButton href="/work" variant="secondary" size="lg">
            View Our Portfolio <ArrowRight className="h-4 w-4" />
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
