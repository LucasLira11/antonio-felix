import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Page } from "@/components/layout/page";
import { SectionLabel } from "@/components/ui/annotations";
import { ArrowOut } from "@/components/ui/icons";
import { creditLabel, getImageCredits } from "@/content/projects";

export const metadata: Metadata = {
  title: "Créditos das imagens",
  description: "Autoria das fotografias ilustrativas utilizadas no site.",
  alternates: { canonical: "/creditos" },
  robots: { index: false, follow: true },
};

export default function CreditsPage() {
  const credits = getImageCredits();
  return (
    <Page>
      <section aria-labelledby="credits-title" className="shell pb-[var(--section)] pt-12 md:pt-20">
        <SectionLabel index="—" className="mb-6">Notas</SectionLabel>
        <h1 id="credits-title" className="display-xl">Créditos</h1>
        <p className="mt-8 max-w-[60ch] text-graphite">
          As fotografias abaixo são <strong className="font-medium text-ink">imagens ilustrativas</strong> de bancos de
          imagens com licença de uso livre (Licença Unsplash), utilizadas apenas para demonstrar o layout do site. Não retratam obras de
          Antônio Félix e pertencem a seus respectivos autores.
        </p>

        {credits.length > 0 ? (
          <ol className="mt-14 border-t border-ink">
            {credits.map(({ project, image }, i) => (
              <li key={image.src} className="grid grid-cols-[4rem_1fr] items-center gap-4 border-b border-ink/15 py-4 sm:grid-cols-[3rem_6rem_1fr_1fr_auto]">
                <span className="annot hidden text-redline sm:block">{String(i + 1).padStart(2, "0")}</span>
                <div className="relative aspect-[4/3] overflow-hidden bg-paper-deep">
                  <Image src={image.src} alt="" fill sizes="96px" quality={70} className="object-cover" />
                </div>
                <span className="text-sm">
                  <Link href={`/projetos/${project.slug}`} className="link-draw">{project.title}</Link>
                  <span className="annot mt-1 block text-graphite sm:hidden">Imagem ilustrativa · {creditLabel(image.credit!)}</span>
                </span>
                <span className="annot hidden text-graphite sm:block">Imagem ilustrativa · {creditLabel(image.credit!)}</span>
                <a href={image.credit!.url} target="_blank" rel="noopener noreferrer" className="annot col-start-2 inline-flex items-center gap-2 sm:col-start-auto">
                  <span className="link-draw">Original</span> <ArrowOut />
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-14 text-graphite">Nenhuma imagem de terceiros em uso.</p>
        )}
      </section>
    </Page>
  );
}
