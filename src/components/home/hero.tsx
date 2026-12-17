import Image from "next/image";
import Link from "next/link";
import { home } from "@/content/home";
import { creditLabel, getProject, projectNumber } from "@/content/projects";
import { site, whatsappUrl } from "@/content/site";
import { services } from "@/content/services";
import { LevelLine, Provisional, VerticalCota } from "@/components/ui/annotations";
import { ArrowDiag, ArrowRight } from "@/components/ui/icons";

/**
 * Primeira tela.
 * O nome se apoia sobre a linha de nível ±0,00 (a "linha de terra"),
 * e a fotografia começa logo abaixo dela — como um edifício sobre o terreno.
 */
export function Hero() {
  const featured = getProject(home.hero.featuredProject);
  const wa = whatsappUrl();

  return (
    <section aria-labelledby="hero-title" className="relative pb-[var(--section)]">
      {/* Faixa de metadados — cabeçalho de prancha */}
      <div className="shell">
        <div className="annot hero-fade grid grid-cols-2 gap-4 border-b border-ink/15 py-3 text-graphite md:grid-cols-4" style={{ animationDelay: "0.9s" }}>
          <span>{site.discipline}</span>
          <span className="text-right md:text-left">{site.place}</span>
          <span className="col-span-2 hidden text-right md:block">{services.map((s) => s.title).join(" · ")}</span>
        </div>
      </div>

      {/* Nome */}
      <div className="shell relative pt-10 md:pt-14">
        <h1 id="hero-title" className="display-xxl relative max-md:text-[23vw]">
          <span className="sr-only">{site.name}, {site.discipline.toLowerCase()} em {site.place}</span>
          <span aria-hidden="true" className="flex flex-col md:flex-row md:items-end md:justify-between">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-word" style={{ animationDelay: "0.15s" }}>Antônio</span>
            </span>
            <span className="-mt-[0.06em] block self-end overflow-hidden pb-[0.04em] md:mt-0">
              <span className="hero-word italic" style={{ animationDelay: "0.3s" }}>Félix</span>
            </span>
          </span>
        </h1>
        <LevelLine animated className="relative z-10 -mt-[0.35rem]" />
      </div>

      {/* Imagem + apresentação */}
      <div className="shell mt-0">
        <div className="grid-12 gap-y-10">
          <div className="order-2 col-span-12 flex flex-col justify-between gap-10 pt-2 md:order-1 md:col-span-4 md:pt-8 lg:col-span-3">
            <div className="hero-fade" style={{ animationDelay: "1.1s" }}>
              <p className="lede max-w-[22ch] text-[clamp(1.25rem,1.9vw,1.75rem)]">{home.hero.statement}</p>
              {home.hero.provisional && <Provisional className="mt-4" label="Texto provisório" />}
            </div>
            <div className="hero-fade flex flex-wrap items-center gap-x-6 gap-y-3" style={{ animationDelay: "1.25s" }}>
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="btn group">
                  Chamar no WhatsApp
                  <ArrowRight className="arrow" />
                </a>
              ) : (
                <Link href="/contato" className="btn group">
                  Falar com o Antônio
                  <ArrowRight className="arrow" />
                </Link>
              )}
              <Link href="/projetos" className="group annot-lg inline-flex items-center gap-2 py-3">
                <span className="link-draw">Ver projetos</span>
                <ArrowDiag className="arrow arrow-diag" />
              </Link>
            </div>
          </div>

          {featured && (
            <figure className="relative order-1 col-span-12 -mx-[var(--margin)] md:order-2 md:col-span-8 md:mx-0 md:-mr-[var(--margin)] lg:col-span-9">
              <div className="hero-photo relative aspect-[4/5] overflow-hidden bg-paper-deep sm:aspect-[16/11] md:h-[min(78svh,58rem)] md:aspect-auto">
                <Image
                  src={featured.cover.src}
                  alt={featured.cover.alt}
                  fill
                  priority
                  quality={80}
                  sizes="(min-width: 1024px) 75vw, (min-width: 768px) 67vw, 100vw"
                  className="object-cover"
                />
              </div>
              <VerticalCota
                label="Foto 01"
                className="absolute -left-8 top-0 hidden md:flex lg:-left-10"
              />
              <figcaption className="annot mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 px-[var(--margin)] text-graphite md:px-0 md:pr-[var(--margin)]">
                <span>
                  <span className="text-redline">{projectNumber(featured.slug)}</span> — {featured.title}
                  {featured.demo && " · projeto demonstrativo"}
                </span>
                {featured.cover.credit && (
                  <span>Imagem ilustrativa · {creditLabel(featured.cover.credit)}</span>
                )}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </section>
  );
}
