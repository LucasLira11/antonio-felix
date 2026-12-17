import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Page } from "@/components/layout/page";
import { LevelLine, Provisional, SectionLabel } from "@/components/ui/annotations";
import { PhotoSlot } from "@/components/ui/figure";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { about, type TimelineItem } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Sobre",
  description: `Conheça ${site.name}, ${site.discipline.toLowerCase()} em ${site.place}: história, formação e jeito de trabalhar.`,
  alternates: { canonical: "/sobre" },
};

export default function AboutPage() {
  return (
    <Page>
      {/* Abertura */}
      <section aria-labelledby="about-title" className="shell pb-[var(--section)] pt-12 md:pt-20">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel index="02" className="mb-6">Sobre</SectionLabel>
            <h1 id="about-title" className="display-xl">
              Antônio <em className="italic">Félix</em>
            </h1>
            <LevelLine className="mt-6" label={`${site.discipline} · ${site.place}`} />
            <Reveal className="mt-12 md:mt-20">
              <p className="lede max-w-[26ch]">{about.intro.lead}</p>
              {about.intro.provisional && <Provisional className="mt-5" label="Texto provisório" />}
            </Reveal>
          </div>

          <div className="col-span-12 sm:col-span-8 sm:col-start-3 md:col-span-4 md:col-start-9 md:mt-24">
            {about.portrait ? (
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
                <Image src={about.portrait.src} alt={about.portrait.alt} fill priority sizes="(min-width: 768px) 33vw, 80vw" className="object-cover" />
              </div>
            ) : (
              <PhotoSlot ratio="4 / 5" label="Fotografia profissional — a inserir" />
            )}
            <p className="annot mt-3 text-graphite">
              <span className="text-redline">Foto</span> Antônio Félix
            </p>
          </div>
        </div>
      </section>

      {/* Trajetória */}
      <section aria-labelledby="trajectory-title" className="shell pb-[var(--section)]">
        <div className="grid-12 gap-y-8 border-t border-ink pt-8">
          <div className="col-span-12 md:col-span-4">
            <SectionLabel index="A">Trajetória</SectionLabel>
            <h2 id="trajectory-title" className="display-lg mt-6">História</h2>
            {about.trajectory.provisional && <Provisional className="mt-5" />}
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            {about.trajectory.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className={i === 0 ? "body-lg mb-6" : "mb-6 text-graphite"}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Formação e experiência */}
      <section aria-label="Formação e experiência" className="shell pb-[var(--section)]">
        <div className="grid-12 gap-y-16">
          <Timeline
            className="col-span-12 md:col-span-5"
            index="B"
            title="Formação"
            items={about.education.items}
            provisional={about.education.provisional}
          />
          <Timeline
            className="col-span-12 md:col-span-6 md:col-start-7"
            index="C"
            title="Experiência"
            items={about.experience.items}
            provisional={about.experience.provisional}
          />
        </div>
      </section>

      {/* Filosofia */}
      <section aria-labelledby="philosophy-title" className="on-dark bg-ink text-paper">
        <div className="shell section-y">
          <SectionLabel index="D" tone="dark">Jeito de trabalhar</SectionLabel>
          <h2 id="philosophy-title" className="sr-only">Jeito de trabalhar</h2>
          <Reveal>
            <blockquote className="display-lg mt-10 max-w-[22ch]">
              <span className="text-redline-lt" aria-hidden="true">“</span>
              {about.philosophy.quote}
              <span className="text-redline-lt" aria-hidden="true">”</span>
            </blockquote>
          </Reveal>
          <div className="grid-12 mt-12">
            <div className="col-span-12 md:col-span-5 md:col-start-7">
              {about.philosophy.paragraphs.map((p, i) => (
                <p key={i} className="mb-5 text-fog">{p}</p>
              ))}
              {about.philosophy.provisional && <Provisional tone="dark" className="mt-2" />}
            </div>
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section aria-labelledby="specialties-title" className="shell section-y">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <SectionLabel index="E">Serviços</SectionLabel>
            <h2 id="specialties-title" className="display-lg mt-6">O que ele faz</h2>
            {about.specialties.provisional && <Provisional className="mt-5" label="A confirmar" />}
          </div>
          <ul className="col-span-12 md:col-span-7 md:col-start-6">
            {about.specialties.items.map((item, i) => (
              <li key={i} className="flex items-baseline gap-6 border-t border-ink/15 py-5 last:border-b">
                <span className="annot text-redline">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[clamp(1.25rem,2vw,1.75rem)] leading-tight">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-20 flex flex-wrap gap-4">
          <Link href="/projetos" className="btn group">
            Ver projetos <ArrowRight className="arrow" />
          </Link>
          <Link href="/contato" className="group annot-lg inline-flex items-center gap-3 px-2 py-4">
            <span className="link-draw">Entrar em contato</span>
          </Link>
        </div>
      </section>
    </Page>
  );
}

function Timeline({
  index,
  title,
  items,
  provisional,
  className,
}: {
  index: string;
  title: string;
  items: TimelineItem[];
  provisional: boolean;
  className?: string;
}) {
  const id = `tl-${title.toLowerCase()}`;
  return (
    <div className={className}>
      <div className="flex items-center justify-between gap-4">
        <SectionLabel index={index}>{title}</SectionLabel>
        {provisional && <Provisional />}
      </div>
      <h2 id={id} className="sr-only">{title}</h2>
      <ol aria-labelledby={id} className="mt-6 border-t border-ink">
        {items.map((item, i) => (
          <li key={i} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-ink/15 py-5 sm:grid-cols-[9rem_1fr]">
            <span className="annot pt-1 text-graphite">{item.period}</span>
            <span>
              <span className="block text-lg leading-snug">{item.title}</span>
              <span className="mt-1 block text-sm text-graphite">{item.place}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
