import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/layout/page";
import { HowItWorks } from "@/components/home/how-it-works";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { ArrowRight, Check } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { projects, type ServiceType } from "@/content/projects";
import { services } from "@/content/services";
import { site, whatsappUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Serviços",
  description: `Obras e reformas residenciais, projeto de casa nova, legalização na prefeitura e emissão de RRT com ${site.name}, ${site.discipline.toLowerCase()} em ${site.place}.`,
  alternates: { canonical: "/servicos" },
};

/** Liga cada serviço aos exemplos de projeto do mesmo tipo. */
const EXAMPLES: Record<string, ServiceType> = {
  "S—01": "Reforma e ampliação",
  "S—02": "Casa nova",
  "S—03": "Legalização",
};

export default function ServicesPage() {
  const unconfirmed = services.some((s) => !s.confirmed);
  const wa = whatsappUrl();

  return (
    <Page>
      <section aria-labelledby="services-title" className="shell pb-12 pt-12 md:pt-20">
        <SectionLabel>Serviços</SectionLabel>
        <h1 id="services-title" className="display-lg mt-4 max-w-[20ch]">O que o Antônio faz</h1>
        <p className="body-lg mt-6 max-w-[56ch] text-graphite">
          Do projeto à documentação, da primeira conversa ao projeto pronto — e, quando precisa, até a aprovação na
          prefeitura. Atendimento em {site.serviceArea}.
        </p>
        {site.demoMode && unconfirmed && <Provisional label="A confirmar" className="mt-4" />}

        <nav aria-label="Ir para o serviço" className="mt-8 flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.code}
              href={`#${s.code.replace("—", "")}`}
              className="border border-ink/25 px-4 py-2 text-[0.95rem] font-medium transition-colors duration-300 hover:border-ink"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </section>

      <section aria-label="Lista de serviços" className="shell space-y-6 pb-[var(--section)]">
        {services.map((s) => {
          const examples = projects.filter((p) => p.service === EXAMPLES[s.code]);
          const serviceWa = whatsappUrl(`Olá, Antônio! Vi no site o serviço "${s.title}" e queria conversar.`);
          return (
            <article
              key={s.code}
              id={s.code.replace("—", "")}
              aria-labelledby={`t-${s.code}`}
              className="scroll-mt-28 border border-ink/20"
            >
              <Reveal className="grid gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-10">
                <div>
                  <h2 id={`t-${s.code}`} className="display-md">{s.title}</h2>
                  <p className="annot mt-6 text-graphite">Para quem é</p>
                  <p className="mt-2">{s.summary}</p>
                  {examples.length > 0 && (
                    <>
                      <p className="annot mt-6 text-graphite">Veja um exemplo</p>
                      <ul className="mt-2 space-y-1.5">
                        {examples.map((p) => (
                          <li key={p.slug}>
                            <Link href={`/projetos/${p.slug}`} className="group inline-flex items-center gap-2 font-medium">
                              <span className="link-draw">{p.title}</span>
                              <ArrowRight className="arrow" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
                <div className="flex flex-col bg-paper-deep/60 p-6 md:p-8">
                  <p className="annot text-graphite">O que está incluído</p>
                  <ul className="mt-4 space-y-3">
                    {s.scope.map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-redline" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  {serviceWa && (
                    <a href={serviceWa} target="_blank" rel="noopener noreferrer" className="btn btn-solid group mt-8 self-start">
                      Pedir orçamento
                      <ArrowRight className="arrow" />
                    </a>
                  )}
                </div>
              </Reveal>
            </article>
          );
        })}
      </section>

      <HowItWorks />

      <section aria-labelledby="services-cta" className="shell section-y">
        <div className="flex flex-col items-start justify-between gap-6 bg-paper-deep p-6 md:flex-row md:items-center md:p-10">
          <div>
            <h2 id="services-cta" className="text-2xl font-medium">Não sabe qual serviço é o seu?</h2>
            <p className="mt-2 max-w-[48ch] text-graphite">Conta o que você quer fazer na casa. O Antônio explica o caminho.</p>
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
