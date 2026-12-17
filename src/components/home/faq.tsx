import { home } from "@/content/home";
import { rich } from "@/lib/rich";
import { Provisional, SectionLabel } from "@/components/ui/annotations";

/** Dúvidas frequentes — acordeão nativo (<details>), acessível e sem JavaScript. */
export function Faq() {
  const { faq } = home;
  return (
    <section aria-labelledby="faq-title" className="shell section-y">
      <div className="grid-12 gap-y-10">
        <div className="col-span-12 md:col-span-4">
          <SectionLabel index="05">{faq.label}</SectionLabel>
          <h2 id="faq-title" className="display-lg mt-6">
            {rich(faq.title, "italic")}
          </h2>
          {faq.provisional && (
            <div className="mt-6">
              <Provisional label="Respostas provisórias" />
            </div>
          )}
        </div>
        <div className="col-span-12 md:col-span-8">
          <div className="border-t border-ink">
            {faq.items.map((item, i) => (
              <details key={i} className="group/faq border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-baseline gap-4 py-6 md:gap-8 [&::-webkit-details-marker]:hidden">
                  <span className="annot w-8 shrink-0 text-redline">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-[clamp(1.125rem,1.9vw,1.625rem)] leading-snug tracking-[-0.01em]">{item.q}</span>
                  <span
                    aria-hidden="true"
                    className="relative h-3.5 w-3.5 shrink-0 self-center before:absolute before:left-0 before:top-1/2 before:h-px before:w-full before:bg-current after:absolute after:left-1/2 after:top-0 after:h-full after:w-px after:bg-current after:transition-transform after:duration-300 group-open/faq:after:scale-y-0"
                  />
                </summary>
                <p className="max-w-[62ch] pb-7 pl-12 text-graphite md:pl-16">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
