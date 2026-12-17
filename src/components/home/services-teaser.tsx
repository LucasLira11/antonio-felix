import Link from "next/link";
import { serviceGroups, servicesInGroup } from "@/content/services";
import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/annotations";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/** Os serviços, em três grupos: projeto, obra e documentação. */
export function ServicesTeaser() {
  return (
    <section aria-labelledby="services-title" className="shell pb-[var(--section)]">
      <SectionLabel>Serviços</SectionLabel>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h2 id="services-title" className="display-md max-w-[22ch]">O que o Antônio faz</h2>
        <p className="text-graphite">Atendimento residencial em {site.serviceArea}.</p>
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-3">
        {serviceGroups.map((g, i) => (
          <Reveal as="li" key={g.id} delay={i * 80} className="flex flex-col border border-ink/20 p-6 md:p-7">
            <h3 className="text-[1.375rem] font-medium leading-tight">{g.title}</h3>
            <p className="mt-2 text-graphite">{g.intro}</p>
            <ul className="mt-5 border-t border-ink/15">
              {servicesInGroup(g.id).map((s) => (
                <li key={s.id} className="border-b border-ink/15">
                  <Link href={`/servicos#${s.id}`} className="group flex items-center justify-between gap-3 py-3">
                    <span className="link-draw">{s.title}</span>
                    <ArrowRight className="arrow shrink-0 text-graphite" />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
      <Link href="/servicos" className="group mt-8 inline-flex items-center gap-2 font-medium">
        <span className="link-draw">Ver todos os serviços explicados</span>
        <ArrowRight className="arrow" />
      </Link>
    </section>
  );
}
