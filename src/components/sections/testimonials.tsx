import Image from "next/image";
import { Play, Quote } from "lucide-react";
import { getTestimonials } from "@/lib/data";
import { SectionHeading } from "../ui/section-heading";

/** Genuine client testimonials only. Hidden until published entries exist. */
export async function Testimonials() {
  const items = await getTestimonials();
  if (!items.length) return null;

  return (
    <section className="section bg-lavender">
      <div className="container-x">
        <SectionHeading eyebrow="Client Testimonials" title="What our clients say" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((t, i) => (
            <figure key={t.id} data-reveal style={{ transitionDelay: `${i * 70}ms` }} className="card flex flex-col p-7">
              <Quote className="h-8 w-8 text-brand-300" />
              <blockquote className="mt-4 flex-1 leading-relaxed text-ink/85">“{t.quote}”</blockquote>
              {t.video_url && (
                <a
                  href={t.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline"
                >
                  <Play className="h-4 w-4" /> Watch video testimonial
                </a>
              )}
              <figcaption className="mt-6 flex items-center gap-3 border-t border-brand-100 pt-5">
                {t.avatar_url ? (
                  <Image src={t.avatar_url} alt={t.name} width={44} height={44} className="h-11 w-11 rounded-full object-cover" />
                ) : (
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 font-display font-bold text-white">
                    {t.name.charAt(0)}
                  </span>
                )}
                <span>
                  <span className="block font-semibold">{t.name}</span>
                  {(t.role || t.company) && (
                    <span className="block text-sm text-muted">{[t.role, t.company].filter(Boolean).join(", ")}</span>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
