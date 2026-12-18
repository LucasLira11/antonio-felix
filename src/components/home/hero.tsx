import Link from "next/link";
import { home } from "@/content/home";
import { site, whatsappUrl } from "@/content/site";
import { Drawing } from "@/components/drawings/drawings";
import { LevelLine, Provisional } from "@/components/ui/annotations";
import { ArrowRight, Check } from "@/components/ui/icons";

/**
 * Primeira tela: diz em uma frase o que o Antonio faz, para quem e onde,
 * com o botão de WhatsApp e um desenho que mostra o tipo de trabalho.
 */
export function Hero() {
  const wa = whatsappUrl();

  return (
    <section aria-labelledby="hero-title" className="shell pb-[var(--section)] pt-10 md:pt-16">
      <div className="grid-12 items-center gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <p className="annot-lg hero-fade text-redline" style={{ animationDelay: "0.1s" }}>
            {site.name} · {site.discipline} em {site.place}
          </p>
          <h1 id="hero-title" className="display-lg hero-fade mt-5 max-w-[18ch]" style={{ animationDelay: "0.2s" }}>
            {home.hero.title}
          </h1>
          <p className="body-lg hero-fade mt-6 max-w-[52ch] text-graphite" style={{ animationDelay: "0.35s" }}>
            {home.hero.statement}
          </p>
          {home.hero.provisional && <Provisional className="mt-4" label="Texto provisório" />}

          <div className="hero-fade mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ animationDelay: "0.5s" }}>
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-solid group">
                Chamar no WhatsApp
                <ArrowRight className="arrow" />
              </a>
            ) : (
              <Link href="/contato" className="btn btn-solid group">
                Falar com o Antonio
                <ArrowRight className="arrow" />
              </Link>
            )}
            <Link href="/servicos" className="group inline-flex items-center gap-2 py-3 font-medium">
              <span className="link-draw">Ver como funciona</span>
              <ArrowRight className="arrow" />
            </Link>
          </div>

          <ul className="hero-fade mt-10 grid gap-3 sm:grid-cols-3 sm:gap-6" style={{ animationDelay: "0.65s" }}>
            {home.hero.points.map((point) => (
              <li key={point} className="flex gap-2.5 text-[0.95rem] leading-snug">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-redline" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <figure className="hero-fade col-span-12 lg:col-span-5" style={{ animationDelay: "0.4s" }}>
          <div className="border border-ink bg-paper p-4 md:p-6">
            <Drawing name="andar-depois" title="Desenho em corte de uma casa térrea com um segundo andar novo construído sobre a laje" />
          </div>
          <figcaption className="mt-3 flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm text-graphite">
            <span>
              Exemplo: <strong className="font-medium text-ink">mais um andar sobre a laje</strong>. Em vermelho, o que é novo.
            </span>
            <Link href="/projetos/mais-um-andar" className="link-draw text-ink">
              Ver o exemplo
            </Link>
          </figcaption>
        </figure>
      </div>
      <LevelLine animated className="mt-14" />
    </section>
  );
}
