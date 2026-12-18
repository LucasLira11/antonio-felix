import Link from "next/link";
import { home } from "@/content/home";
import { getProject, type Project } from "@/content/projects";
import { SectionLabel } from "@/components/ui/annotations";
import { ArrowRight } from "@/components/ui/icons";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";

/** Exemplos de projeto na página inicial. */
export function SelectedProjects() {
  const list = home.selectedProjects.map(getProject).filter((p): p is Project => Boolean(p));
  if (list.length === 0) return null;
  const hasDemo = list.some((p) => p.demo);

  return (
    <section aria-labelledby="selected-title" className="shell section-y">
      <SectionLabel>Na prática</SectionLabel>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h2 id="selected-title" className="display-md max-w-[22ch]">Obras e exemplos de projeto</h2>
        <Link href="/projetos" className="group inline-flex items-center gap-2 font-medium">
          <span className="link-draw">Ver todos</span>
          <ArrowRight className="arrow" />
        </Link>
      </div>
      {hasDemo && (
        <p className="mt-4 max-w-[60ch] text-sm text-graphite">
          Obras reais estão marcadas como “Obra real”. Os demais são exemplos ilustrativos, com desenhos
          esquemáticos — em vermelho, o que o projeto muda.
        </p>
      )}
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {list.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={(i % 2) * 80}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
