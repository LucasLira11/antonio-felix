import { home } from "@/content/home";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { Check, Cross } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/** Por que ter um projeto — comparação direta "sem projeto × com projeto". */
export function Intro() {
  const { why } = home;
  return (
    <section aria-labelledby="why-title" className="shell pb-[var(--section)]">
      <SectionLabel>{why.label}</SectionLabel>
      <h2 id="why-title" className="display-md mt-4 max-w-[22ch]">{why.title}</h2>
      {why.provisional && <Provisional className="mt-4" />}

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Reveal className="border border-ink/20 p-6 md:p-8">
          <h3 className="flex items-center gap-2 text-xl font-medium">
            <Cross className="h-5 w-5 text-graphite" />
            {why.without.title}
          </h3>
          <ul className="mt-5 space-y-3 text-graphite">
            {why.without.items.map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-current" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="border border-ink bg-ink p-6 text-paper md:p-8">
          <h3 className="flex items-center gap-2 text-xl font-medium">
            <Check className="h-5 w-5 text-redline-lt" />
            {why.with.title}
          </h3>
          <ul className="mt-5 space-y-3">
            {why.with.items.map((item) => (
              <li key={item} className="flex gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-redline-lt" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
