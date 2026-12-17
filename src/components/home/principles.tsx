import Link from "next/link";
import { home } from "@/content/home";
import { rich } from "@/lib/rich";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/** Seção escura com os princípios de trabalho, numerados como eixos de projeto. */
export function Principles() {
  return (
    <section aria-labelledby="principles-title" className="on-dark bg-ink text-paper">
      <div className="shell section-y">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 md:col-span-4">
            <SectionLabel index="04" tone="dark">{home.principles.label}</SectionLabel>
            <h2 id="principles-title" className="display-lg mt-6">
              {rich(home.principles.title, "italic")}
            </h2>
            {home.principles.provisional && (
              <div className="mt-6">
                <Provisional tone="dark" />
              </div>
            )}
            <Link href="/sobre" className="group annot-lg mt-10 flex w-fit items-center gap-3">
              <span className="link-draw">Conheça o Antônio</span>
              <ArrowRight className="arrow" />
            </Link>
          </div>

          <ol className="col-span-12 md:col-span-7 md:col-start-6">
            {home.principles.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 90} className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-paper/20 py-8 last:border-b md:grid-cols-[5rem_1fr_1.3fr] md:gap-x-8 md:py-10">
                {/* Eixo — círculo numerado, como em uma planta estrutural */}
                <span aria-hidden="true" className="annot flex h-10 w-10 items-center justify-center rounded-full border border-redline-lt text-redline-lt">
                  {String.fromCharCode(65 + i)}
                </span>
                <h3 className="display-md">{item.title}</h3>
                <p className="col-start-2 mt-3 text-fog md:col-start-3 md:mt-1">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
