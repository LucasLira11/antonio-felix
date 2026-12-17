import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/** Serviços como uma "lista de folhas" de um caderno de projeto. */
export function ServicesTeaser() {
  const anyUnconfirmed = services.some((s) => !s.confirmed);
  return (
    <section aria-labelledby="services-title" className="shell section-y">
      <div className="grid-12 gap-y-10">
        <div className="col-span-12 md:col-span-4">
          <SectionLabel index="04">Atuação</SectionLabel>
          <h2 id="services-title" className="display-lg mt-6">Serviços</h2>
          {site.demoMode && anyUnconfirmed && (
            <p className="mt-6 max-w-[34ch] text-sm text-graphite">
              <Provisional label="A confirmar" className="mb-3" />
              <br />
              Estrutura de exemplo. Os serviços efetivamente prestados ainda serão confirmados pelo profissional.
            </p>
          )}
        </div>
        <div className="col-span-12 md:col-span-8">
          <ul className="border-t border-ink">
            {services.map((s, i) => (
              <Reveal as="li" key={s.code} delay={i * 70} className="border-b border-ink/15">
                <Link href={`/servicos#${s.code.replace("—", "")}`} className="group grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-4 py-6 md:grid-cols-[6rem_1fr_auto] md:py-7">
                  <span className="annot text-redline">{s.code}</span>
                  <span className="text-[clamp(1.25rem,2.2vw,1.875rem)] leading-tight tracking-[-0.01em]">
                    <span className="link-draw">{s.title}</span>
                  </span>
                  <ArrowRight className="arrow text-graphite" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
