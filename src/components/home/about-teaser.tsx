import Image from "next/image";
import Link from "next/link";
import { about } from "@/content/about";
import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/annotations";
import { ArrowRight, Check } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/** Quem é o Antonio — foto e os fatos principais, para gerar confiança. */
export function AboutTeaser() {
  const formation = about.education.items[0];
  return (
    <section aria-labelledby="about-teaser-title" className="shell pb-[var(--section)]">
      <div className="grid-12 items-center gap-y-8 border border-ink/20 p-6 md:p-10">
        {about.portrait && (
          <div className="col-span-12 sm:col-span-5 md:col-span-4">
            <div className="relative aspect-square overflow-hidden bg-paper-deep">
              <Image src={about.portrait.src} alt={about.portrait.alt} fill sizes="(min-width: 768px) 30vw, 90vw" className="object-cover" />
            </div>
          </div>
        )}
        <Reveal className="col-span-12 sm:col-span-7 md:col-span-7 md:col-start-6">
          <SectionLabel>Quem é</SectionLabel>
          <h2 id="about-teaser-title" className="display-md mt-4">{site.name}</h2>
          <p className="mt-1 text-lg text-graphite">{site.discipline} em {site.place}</p>
          <ul className="mt-6 space-y-2.5">
            <li className="flex gap-3">
              <Check className="mt-1 h-4 w-4 shrink-0 text-redline" />
              {about.experienceLine}
            </li>
            {formation && (
              <li className="flex gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-redline" />
                {formation.title} — {formation.place} ({formation.period.replace("Formado em ", "")})
              </li>
            )}
            <li className="flex gap-3">
              <Check className="mt-1 h-4 w-4 shrink-0 text-redline" />
              Atende {site.serviceArea}
            </li>
          </ul>
          <Link href="/sobre" className="group mt-7 inline-flex items-center gap-2 font-medium">
            <span className="link-draw">Conheça o Antonio</span>
            <ArrowRight className="arrow" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
