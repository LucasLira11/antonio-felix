import { process } from "@/content/services";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { Reveal } from "@/components/ui/reveal";

/** Como funciona — as etapas, da primeira mensagem à prefeitura. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="on-dark bg-ink text-paper">
      <div className="shell section-y">
        <SectionLabel tone="dark">Passo a passo</SectionLabel>
        <h2 id="how-title" className="display-md mt-4">Como funciona</h2>
        {process.provisional && <Provisional tone="dark" className="mt-4" />}
        <ol className="mt-10 grid gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 80} className="bg-ink p-6 md:p-7">
              <span className="display text-[2.5rem] leading-none text-redline-lt">{Number(step.n)}</span>
              <h3 className="mt-5 text-xl font-medium">{step.title}</h3>
              <p className="mt-2 text-fog">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
