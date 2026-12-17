import Link from "next/link";
import { site } from "@/content/site";

/** Aviso discreto e permanente enquanto o site estiver em modo de demonstração. */
export function DemoBanner() {
  if (!site.demoMode) return null;
  return (
    <div className="bg-ink text-paper">
      <p className="shell annot flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-[0.625rem] sm:text-[0.6875rem]">
        <span className="text-redline-lt">Versão de demonstração</span>
        <span className="text-fog">
          <span className="sm:hidden">Conteúdo provisório e ilustrativo.</span>
          <span className="hidden sm:inline">
            Textos, projetos e imagens são provisórios e ilustrativos — não representam obras de {site.name}.
          </span>
        </span>
        <Link href="/creditos" className="link-draw text-paper">
          Créditos das imagens
        </Link>
      </p>
    </div>
  );
}
