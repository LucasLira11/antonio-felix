import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Page } from "@/components/layout/page";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { PhotoSlot } from "@/components/ui/figure";
import { ArrowRight, Check } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { about, type TimelineItem } from "@/content/about";
import { serviceGroups, servicesInGroup } from "@/content/services";
import { site, whatsappUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Sobre",
  description: `Conheça ${site.name}, ${site.discipline.toLowerCase()} em ${site.place}: história, formação e jeito de trabalhar.`,
  alternates: { canonical: "/sobre" },
};

export default function AboutPage() {
  const wa = whatsappUrl();

  return (
    <Page>
      {/* Apresentação */}
      <section aria-labelledby="about-title" className="shell pb-[var(--section)] pt-12 md:pt-20">
        <div className="grid-12 items-start gap-y-10">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel>Sobre</SectionLabel>
            <h1 id="about-title" className="display-lg mt-4">{site.name}</h1>
            <p className="mt-2 text-lg text-graphite">
              {site.discipline} em {site.place}
            </p>
            <p className="body-lg mt-8 max-w-[52ch]">{about.intro.lead}</p>
            {about.intro.provisional && <Provisional className="mt-4" label="Texto provisório" />}

            <div className="mt-8 space-y-4">
              {about.trajectory.paragraphs.map((p, i) => (
                <p key={i} className="max-w-[60ch] text-graphite">{p}</p>
              ))}
              {about.trajectory.provisional && <Provisional label="Texto provisório" />}
            </div>
          </div>

          <div className="col-span-12 sm:col-span-6 md:col-span-4 md:col-start-9">
            {about.portrait ? (
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
                <Image src={about.portrait.src} alt={about.portrait.alt} fill priority sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
              </div>
            ) : (
              <PhotoSlot ratio="4 / 5" label="Foto do Antonio — a inserir" />
            )}
          </div>
        </div>
      </section>

      {/* Jeito de trabalhar — só aparece quando houver o texto do Antonio */}
      {(!about.philosophy.provisional || site.demoMode) && (
      <section aria-labelledby="way-title" className="on-dark bg-ink text-paper">
        <div className="shell section-y">
          <div className="grid-12 gap-y-8">
            <div className="col-span-12 md:col-span-5">
              <SectionLabel tone="dark">Jeito de trabalhar</SectionLabel>
              <h2 id="way-title" className="display-md mt-4">Como o Antonio atende</h2>
              {about.philosophy.provisional && <Provisional tone="dark" className="mt-4" />}
            </div>
            <Reveal className="col-span-12 md:col-span-6 md:col-start-7">
              <p className="text-xl leading-snug">“{about.philosophy.quote}”</p>
              {about.philosophy.paragraphs.map((p, i) => (
                <p key={i} className="mt-5 text-fog">{p}</p>
              ))}
            </Reveal>
          </div>
        </div>
      </section>
      )}

      {/* Formação e experiência */}
      <section aria-label={about.now.title} className="shell">
        <div className="border-l-2 border-redline pl-5">
          <p className="annot-lg text-redline">{about.now.title}</p>
          <p className="mt-2 max-w-[60ch]">{about.now.text}</p>
        </div>
      </section>

      <section aria-label="Formação e experiência" className="shell pb-[var(--section)] pt-10">
        <div className="grid gap-6 md:grid-cols-2">
          <Timeline title="Formação" items={about.education.items} provisional={about.education.provisional} />
          <Timeline title="Experiência" items={about.experience.items} provisional={about.experience.provisional} />
        </div>
      </section>

      {/* Cursos e treinamentos */}
      {about.trainings.length > 0 && (
        <section aria-labelledby="trainings-title" className="shell pb-[var(--section)]">
          <SectionLabel>Atualização</SectionLabel>
          <h2 id="trainings-title" className="display-md mt-4">Cursos e treinamentos</h2>
          {about.trainings.map((t) => (
            <div key={t.title} className="mt-8 border border-ink/20 p-6 md:p-8">
              <h3 className="text-xl font-medium">{t.title}</h3>
              <p className="mt-2 max-w-[60ch] text-graphite">{t.text}</p>
              <ul className="mt-6 grid grid-cols-3 gap-3 md:max-w-2xl">
                {t.photos.map((ph) => (
                  <li key={ph.src} className="relative aspect-[3/4] overflow-hidden bg-paper-deep">
                    <Image src={ph.src} alt={ph.alt} fill sizes="(min-width: 768px) 220px, 30vw" quality={75} className="object-cover" />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Serviços */}
      <section aria-labelledby="about-services" className="shell pb-[var(--section)]">
        <SectionLabel>Serviços</SectionLabel>
        <h2 id="about-services" className="display-md mt-4">No que ele pode ajudar</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {serviceGroups.map((g) => (
            <div key={g.id} className="border border-ink/20 p-6">
              <h3 className="text-xl font-medium">{g.title}</h3>
              <ul className="mt-4 space-y-2">
                {servicesInGroup(g.id).map((s) => (
                  <li key={s.id}>
                    <Link href={`/servicos#${s.id}`} className="group flex gap-2.5">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-redline" />
                      <span className="link-draw">{s.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 bg-paper-deep p-6 md:flex-row md:items-center md:p-10">
          <div>
            <p className="text-2xl font-medium">Quer conversar sobre a sua casa?</p>
            <p className="mt-2 max-w-[48ch] text-graphite">Manda uma mensagem contando o que você quer fazer.</p>
          </div>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-solid group shrink-0">
              Chamar no WhatsApp <ArrowRight className="arrow" />
            </a>
          ) : (
            <Link href="/contato" className="btn btn-solid group shrink-0">
              Entrar em contato <ArrowRight className="arrow" />
            </Link>
          )}
        </div>
      </section>
    </Page>
  );
}

function Timeline({ title, items, provisional }: { title: string; items: TimelineItem[]; provisional: boolean }) {
  const id = `tl-${title.toLowerCase()}`;
  return (
    <div className="border border-ink/20 p-6 md:p-8">
      <div className="flex items-center justify-between gap-4">
        <h2 id={id} className="text-2xl font-medium">{title}</h2>
        {provisional && <Provisional />}
      </div>
      <ol aria-labelledby={id} className="mt-5">
        {items.map((item, i) => (
          <li key={i} className="border-t border-ink/15 py-4">
            <span className="block text-sm text-graphite">{item.period}</span>
            <span className="mt-1 block font-medium leading-snug">{item.title}</span>
            <span className="block text-sm text-graphite">{item.place}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
