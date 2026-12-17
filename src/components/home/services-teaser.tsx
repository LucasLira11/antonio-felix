import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/annotations";
import { ArrowRight, Check } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/** Os serviços, em cartões com o que cada um inclui. */
export function ServicesTeaser() {
  return (
    <section aria-labelledby="services-title" className="shell pb-[var(--section)]">
      <SectionLabel>Serviços</SectionLabel>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h2 id="services-title" className="display-md max-w-[22ch]">O que o Antônio faz</h2>
        <p className="text-graphite">Atendimento em {site.serviceArea}.</p>
      </div>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {services.map((s, i) => (
          <Reveal as="li" key={s.code} delay={i * 80} className="flex flex-col border border-ink/20 p-6 md:p-7">
            <h3 className="text-[1.375rem] font-medium leading-tight">{s.title}</h3>
            <p className="mt-3 text-graphite">{s.summary}</p>
            <p className="annot mt-6 text-graphite">Inclui</p>
            <ul className="mt-3 space-y-2 text-[0.95rem]">
              {s.scope.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-redline" />
                  {item}
                </li>
              ))}
            </ul>
            <Link href={`/servicos#${s.code.replace("—", "")}`} className="group mt-auto inline-flex items-center gap-2 pt-7 font-medium">
              <span className="link-draw">Saiba mais</span>
              <ArrowRight className="arrow" />
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
