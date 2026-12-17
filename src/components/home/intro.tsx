import { home } from "@/content/home";
import { rich } from "@/lib/rich";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { Reveal } from "@/components/ui/reveal";

export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="shell pb-[var(--section)]">
      <div className="grid-12 gap-y-8">
        <div className="col-span-12 md:col-span-3">
          <SectionLabel index="01">{home.intro.label}</SectionLabel>
          {home.intro.provisional && <Provisional className="mt-4" />}
        </div>
        <Reveal className="col-span-12 md:col-span-9 lg:col-span-8">
          <h2 id="intro-title" className="sr-only">{home.intro.label}</h2>
          <p className="lede text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.1]">{rich(home.intro.text)}</p>
        </Reveal>
      </div>
    </section>
  );
}
