import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/layout/page";
import { HowItWorks } from "@/components/home/how-it-works";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { ArrowRight, Check } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { getProject, type Project } from "@/content/projects";
import { serviceGroups, services, servicesInGroup } from "@/content/services";
import { site, whatsappUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Serviços",
  description: `Projeto de casa nova, estudo de viabilidade, obras e reformas, impermeabilização, elétrica, pintura, legalização, IPTU e RRT com ${site.name}, ${site.discipline.toLowerCase()} em ${site.place}.`,
  alternates: { canonical: "/servicos" },
};

export default function ServicesPage() {
  const unconfirmed = services.some((s) => !s.confirmed);
  const wa = whatsappUrl();

  return (
    <Page>
      <section aria-labelledby="services-title" className="shell pb-12 pt-12 md:pt-20">
        <SectionLabel>Serviços</SectionLabel>
        <h1 id="services-title" className="display-lg mt-4 max-w-[20ch]">O que o Antonio faz</h1>
        <p className="body-lg mt-6 max-w-[56ch] text-graphite">
          Do projeto à obra e à documentação. Atendimento residencial em {site.serviceArea} — no momento, sem obras
          comerciais.
        </p>
        {site.demoMode && unconfirmed && <Provisional label="A confirmar" className="mt-4" />}

        <nav aria-label="Grupos de serviço" className="mt-8 flex flex-wrap gap-2">
          {serviceGroups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="border border-ink/25 px-4 py-2 text-[0.95rem] font-medium transition-colors duration-300 hover:border-ink"
            >
              {g.title}
            </a>
          ))}
        </nav>
      </section>

      {serviceGroups.map((g) => (
        <section key={g.id} id={g.id} aria-labelledby={`g-${g.id}`} className="shell scroll-mt-28 pb-[var(--section)]">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-4">
            <h2 id={`g-${g.id}`} className="display-md">{g.title}</h2>
            <p className="text-graphite">{g.intro}</p>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {servicesInGroup(g.id).map((s) => {
              const examples = (s.examples ?? []).map(getProject).filter((p): p is Project => Boolean(p));
              const serviceWa = whatsappUrl(`Olá, Antonio! Vi no site o serviço "${s.title}" e queria conversar.`);
              return (
                <article key={s.id} id={s.id} aria-labelledby={`t-${s.id}`} className="scroll-mt-28">
                  <Reveal className="flex h-full flex-col border border-ink/20 p-6 md:p-8">
                    <h3 id={`t-${s.id}`} className="text-[1.5rem] font-medium leading-tight">{s.title}</h3>
                    <p className="mt-3 text-graphite">{s.summary}</p>
                    <p className="annot mt-6 text-graphite">O que está incluído</p>
                    <ul className="mt-3 space-y-2">
                      {s.scope.map((item) => (
                        <li key={item} className="flex gap-3">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-redline" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    {examples.length > 0 && (
                      <>
                        <p className="annot mt-6 text-graphite">Veja um exemplo</p>
                        <ul className="mt-2 space-y-1.5">
                          {examples.map((p) => (
                            <li key={p.slug}>
                              <Link href={`/projetos/${p.slug}`} className="group inline-flex items-center gap-2">
                                <span className="link-draw">{p.title}</span>
                                <ArrowRight className="arrow" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {serviceWa && (
                      <a href={serviceWa} target="_blank" rel="noopener noreferrer" className="group mt-auto inline-flex items-center gap-2 pt-7 font-medium text-redline">
                        <span className="link-draw">Pedir orçamento pelo WhatsApp</span>
                        <ArrowRight className="arrow" />
                      </a>
                    )}
                  </Reveal>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <HowItWorks />

      <section aria-labelledby="services-cta" className="shell section-y">
        <div className="flex flex-col items-start justify-between gap-6 bg-paper-deep p-6 md:flex-row md:items-center md:p-10">
          <div>
            <h2 id="services-cta" className="text-2xl font-medium">Não sabe qual serviço é o seu?</h2>
            <p className="mt-2 max-w-[48ch] text-graphite">Conta o que você quer fazer na casa. O Antonio explica o caminho.</p>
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
