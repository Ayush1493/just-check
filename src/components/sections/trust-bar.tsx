import Image from "next/image";
import { getClientLogos } from "@/lib/data";
import type { SiteSettings } from "@/lib/site";
import { industries } from "@/lib/content/industries";
import { Marquee } from "../ui/marquee";

/** "Trusted by businesses": approved client logos scroll by; until they're added, a typographic line. */
export async function TrustBar({ settings }: { settings: SiteSettings }) {
  const logos = await getClientLogos();

  return (
    <section className="py-16 sm:py-20">
      <div className="container-x">
        <p data-reveal className="mx-auto max-w-4xl text-center font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
          Trusted by <span className="accent text-brand-600">{settings.clientsCount}</span> businesses across{" "}
          {industries
            .filter((i) => i.icon !== "other")
            .map((i) => i.name.toLowerCase())
            .join(", ")}{" "}
          and more.
        </p>
      </div>
      {logos.length > 0 && (
        <div className="mt-12 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <Marquee speed={40}>
            {logos.map((l) => {
              const img = <Image src={l.logo_url} alt={l.name} width={160} height={56} className="h-10 w-auto object-contain sm:h-12" />;
              return (
                <span key={l.id} className="px-8 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0 sm:px-12">
                  {l.website ? (
                    <a href={l.website} target="_blank" rel="noopener noreferrer" aria-label={l.name}>
                      {img}
                    </a>
                  ) : (
                    img
                  )}
                </span>
              );
            })}
          </Marquee>
        </div>
      )}
    </section>
  );
}
