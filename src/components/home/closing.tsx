import Link from "next/link";
import { home } from "@/content/home";
import { whatsappUrl } from "@/content/site";
import { LevelLine } from "@/components/ui/annotations";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/** Chamada final para contato, apoiada novamente na linha de nível. */
export function Closing() {
  const wa = whatsappUrl();
  return (
    <section aria-labelledby="closing-title" className="shell pb-[var(--section)] pt-[var(--section)]">
      <Reveal>
        <h2 id="closing-title" className="display-lg max-w-[16ch]">{home.closing.title}</h2>
      </Reveal>
      <LevelLine className="mt-8" />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
        <p className="max-w-[44ch] text-graphite">{home.closing.text}</p>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-solid group">
            Chamar no WhatsApp
            <ArrowRight className="arrow" />
          </a>
        ) : (
          <Link href="/contato" className="btn btn-solid group">
            Entrar em contato
            <ArrowRight className="arrow" />
          </Link>
        )}
      </div>
    </section>
  );
}
