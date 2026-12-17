import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/** O que o Antônio faz — os serviços logo no começo da página. */
export function ServicesTeaser() {
  const anyUnconfirmed = services.some((s) => !s.confirmed);
  return (
    <section aria-labelledby="services-title" className="shell pb-[var(--section)]">
      <div className="grid-12 gap-y-10">
        <div className="col-span-12 md:col-span-4">
          <SectionLabel index="02">Serviços</SectionLabel>
          <h2 id="services-title" className="display-lg mt-6">
            O que o Antônio <em className="italic">faz</em>
          </h2>
          <p className="mt-6 max-w-[34ch] text-graphite">Atendimento em {site.serviceArea}.</p>
          {site.demoMode && anyUnconfirmed && <Provisional label="A confirmar" className="mt-4" />}
        </div>
        <div className="col-span-12 md:col-span-8">
          <ul className="border-t border-ink">
            {services.map((s, i) => (
              <Reveal as="li" key={s.code} delay={i * 70} className="border-b border-ink/15">
                <Link
                  href={`/servicos#${s.code.replace("—", "")}`}
                  className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-x-4 gap-y-2 py-7 md:grid-cols-[5rem_1fr_auto] md:py-8"
                >
                  <span className="annot text-redline">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[clamp(1.375rem,2.4vw,2.125rem)] leading-tight tracking-[-0.015em]">
                    <span className="link-draw">{s.title}</span>
                  </span>
                  <ArrowRight className="arrow text-graphite" />
                  <span className="col-start-2 max-w-[52ch] text-graphite">{s.summary}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
