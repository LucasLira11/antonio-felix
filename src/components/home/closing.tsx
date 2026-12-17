import Link from "next/link";
import { home } from "@/content/home";
import { whatsappUrl } from "@/content/site";
import { rich } from "@/lib/rich";
import { LevelLine } from "@/components/ui/annotations";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/** Chamada final para contato, apoiada novamente na linha de nível. */
export function Closing() {
  const wa = whatsappUrl();
  return (
    <section aria-labelledby="closing-title" className="shell pb-[var(--section)] pt-[calc(var(--section)*0.4)]">
      <Reveal>
        <h2 id="closing-title" className="display-xl max-w-[14ch]">
          {rich(home.closing.title, "italic")}
        </h2>
      </Reveal>
      <LevelLine className="mt-8" />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
        <p className="max-w-[44ch] text-graphite">{home.closing.text}</p>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn group">
            Chamar no WhatsApp
            <ArrowRight className="arrow" />
          </a>
        ) : (
          <Link href="/contato" className="btn group">
            Entrar em contato
            <ArrowRight className="arrow" />
          </Link>
        )}
      </div>
    </section>
  );
}
