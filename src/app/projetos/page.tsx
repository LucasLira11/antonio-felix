import type { Metadata } from "next";
import { Page } from "@/components/layout/page";
import { ProjectIndex } from "@/components/projects/project-index";
import { SectionLabel } from "@/components/ui/annotations";
import { getServiceTypes, projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Projetos",
  description: `Reforma, mais um andar, casa nova e legalização: como funciona cada tipo de projeto de ${site.name}, ${site.discipline.toLowerCase()} em ${site.place}.`,
  alternates: { canonical: "/projetos" },
};

export default function ProjectsPage() {
  const hasDemo = projects.some((p) => p.demo);

  return (
    <Page>
      <section aria-labelledby="projects-title" className="pb-[var(--section)]">
        <div className="shell pb-10 pt-12 md:pt-20">
          <SectionLabel>Projetos</SectionLabel>
          <h1 id="projects-title" className="display-lg mt-4 max-w-[20ch]">
            Como fica cada tipo de projeto
          </h1>
          <p className="body-lg mt-6 max-w-[56ch] text-graphite">
            Em cada um: o que a família pediu, o que precisava resolver, o que o projeto fez e o que foi entregue —
            com o desenho de antes e depois.
          </p>
          {hasDemo && (
            <p className="mt-5 max-w-[60ch] border-l-2 border-redline pl-4 text-sm text-graphite">
              Por enquanto são <strong className="font-medium text-ink">exemplos ilustrativos</strong>, com desenhos
              esquemáticos — não são obras reais. Em vermelho, o que o projeto muda.
            </p>
          )}
        </div>
        <ProjectIndex items={projects} types={getServiceTypes()} />
      </section>
    </Page>
  );
}
