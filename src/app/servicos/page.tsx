import type { Metadata } from "next";
import Link from "next/link";
import { Page } from "@/components/layout/page";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { process, services } from "@/content/services";
import { site, whatsappUrl } from "@/content/site";

export const metadata: Metadata = {
  title: "Serviços",
  description: `Reforma e ampliação, projeto de casa nova e legalização na prefeitura com ${site.name}, ${site.discipline.toLowerCase()} em ${site.place}.`,
  alternates: { canonical: "/servicos" },
};

export default function ServicesPage() {
  const unconfirmed = services.some((s) => !s.confirmed);

  return (
    <Page>
      <section aria-labelledby="services-title" className="shell pb-16 pt-12 md:pb-24 md:pt-20">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-12 md:col-span-7">
            <SectionLabel index="03" className="mb-6">O que ele faz</SectionLabel>
            <h1 id="services-title" className="display-xl">Serviços</h1>
          </div>
          <div className="col-span-12 md:col-span-4 md:col-start-9">
            {site.demoMode && unconfirmed ? (
              <div className="border border-dashed border-redline/50 p-5">
                <Provisional label="A confirmar" />
                <p className="mt-3 text-sm text-graphite">
                  A lista abaixo é uma estrutura de exemplo. Os serviços efetivamente prestados por {site.name} ainda
                  serão confirmados e podem ser diferentes.
                </p>
              </div>
            ) : (
              <p className="body-lg text-graphite">Da primeira conversa ao projeto pronto — e, quando precisa, até a aprovação na prefeitura. Atendimento em {site.serviceArea}.</p>
            )}
          </div>
        </div>
      </section>

      {/* Lista de serviços */}
      <section aria-label="Lista de serviços" className="shell pb-[var(--section)]">
        <ol className="border-t border-ink">
          {services.map((s) => (
            <li key={s.code} id={s.code.replace("—", "")} className="scroll-mt-28 border-b border-ink/20">
              <Reveal className="grid-12 gap-y-5 py-10 md:py-14">
                <p className="annot col-span-12 flex items-center gap-3 md:col-span-2">
                  <span className="text-redline">{s.code}</span>
                  {!s.confirmed && site.demoMode && <span className="text-graphite">a confirmar</span>}
                </p>
                <h2 className="display-lg col-span-12 md:col-span-5">{s.title}</h2>
                <div className="col-span-12 md:col-span-4 md:col-start-9">
                  <p className="text-graphite">{s.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.scope.map((item) => (
                      <li key={item} className="annot border border-ink/25 px-2.5 py-1.5">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Processo */}
      <section aria-labelledby="process-title" className="on-dark bg-ink text-paper">
        <div className="shell section-y">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel index="B" tone="dark">Passo a passo</SectionLabel>
              <h2 id="process-title" className="display-lg mt-6">Como funciona</h2>
            </div>
            {process.provisional && <Provisional tone="dark" />}
          </div>
          {/* Etapas desenhadas sobre uma linha de cota contínua */}
          <ol className="relative mt-16 grid gap-y-12 md:grid-cols-4 md:gap-x-[var(--gutter)]">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[0.6rem] hidden h-px bg-redline-lt/60 md:block" />
            {process.steps.map((step, i) => (
              <Reveal as="li" key={step.n} delay={i * 100} className="relative">
                <span aria-hidden="true" className="relative z-10 block h-5 w-px bg-redline-lt" />
                <p className="annot mt-5 text-redline-lt">{step.n}</p>
                <h3 className="display-md mt-3">{step.title}</h3>
                <p className="mt-4 max-w-[34ch] text-fog">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell section-y">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <p className="display-lg max-w-[18ch]">
            Tem uma <em className="italic">obra</em> em mente?
          </p>
          {whatsappUrl() ? (
            <a href={whatsappUrl()!} target="_blank" rel="noopener noreferrer" className="btn group">
              Chamar no WhatsApp <ArrowRight className="arrow" />
            </a>
          ) : (
            <Link href="/contato" className="btn group">
              Conversar sobre a obra <ArrowRight className="arrow" />
            </Link>
          )}
        </div>
      </section>
    </Page>
  );
}
