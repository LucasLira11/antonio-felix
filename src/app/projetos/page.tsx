import type { Metadata } from "next";
import { Page } from "@/components/layout/page";
import { ProjectIndex } from "@/components/projects/project-index";
import { Provisional, SectionLabel } from "@/components/ui/annotations";
import { getCategories, projectNumber, projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Projetos",
  description: `Projetos de ${site.name}, ${site.discipline.toLowerCase()} em ${site.place}.`,
  alternates: { canonical: "/projetos" },
};

export default function ProjectsPage() {
  const items = projects.map((p) => ({ ...p, number: projectNumber(p.slug) }));
  const hasDemo = projects.some((p) => p.demo);

  return (
    <Page>
      <section aria-labelledby="projects-title" className="pb-[var(--section)]">
        <div className="shell pb-12 pt-12 md:pb-16 md:pt-20">
          <div className="grid-12 items-end gap-y-8">
            <div className="col-span-12 md:col-span-8">
              <SectionLabel index="01" className="mb-6">Trabalhos</SectionLabel>
              <h1 id="projects-title" className="display-xl">
                Projetos<sup className="annot ml-2 align-top text-[0.75rem] text-redline md:ml-3 md:text-sm">({String(projects.length).padStart(2, "0")})</sup>
              </h1>
            </div>
            <div className="col-span-12 md:col-span-4">
              <p className="max-w-[36ch] text-graphite">
                Alguns trabalhos, com fotos, a ideia de cada projeto e as principais informações.
              </p>
              {hasDemo && (
                <p className="mt-4 text-sm text-graphite">
                  <Provisional label="Demonstrativo" className="mr-2" />
                  Projetos e imagens fictícios, apenas para demonstrar a estrutura do portfólio.
                </p>
              )}
            </div>
          </div>
        </div>
        <ProjectIndex items={items} categories={getCategories()} />
      </section>
    </Page>
  );
}
