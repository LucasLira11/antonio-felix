import Link from "next/link";
import { home } from "@/content/home";
import { getProject, projectNumber, type Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { SectionLabel } from "@/components/ui/annotations";
import { Figure } from "@/components/ui/figure";
import { ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

/**
 * Projetos em destaque — cada um com uma composição diferente,
 * como páginas de uma revista. O padrão se repete a cada três projetos.
 */
export function SelectedProjects() {
  const list = home.selectedProjects.map(getProject).filter((p): p is Project => Boolean(p));
  if (list.length === 0) return null;

  return (
    <section aria-labelledby="selected-title" className="pb-[var(--section)]">
      <div className="shell">
        <div className="flex items-end justify-between gap-6 border-b border-ink pb-4">
          <div>
            <SectionLabel index="03" className="mb-3">Trabalhos</SectionLabel>
            <h2 id="selected-title" className="display-lg">Projetos</h2>
          </div>
          <Link href="/projetos" className="group annot-lg flex items-center gap-3 pb-2">
            <span className="link-draw">Ver todos</span>
            <ArrowRight className="arrow" />
          </Link>
        </div>
      </div>

      <div className="mt-16 space-y-[clamp(5rem,11vw,10rem)] md:mt-24">
        {list.map((project, i) => (
          <ProjectFeature key={project.slug} project={project} layout={(["a", "b", "c"] as const)[i % 3]} />
        ))}
      </div>
    </section>
  );
}

function Meta({ project, className }: { project: Project; className?: string }) {
  return (
    <dl className={cn("annot grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-graphite", className)}>
      <dt>Local</dt>
      <dd className="text-ink">{project.location}</dd>
      <dt>Ano</dt>
      <dd className="text-ink">{project.year}</dd>
      <dt>Tipo</dt>
      <dd className="text-ink">{project.category}</dd>
    </dl>
  );
}

function Caption({ project }: { project: Project }) {
  return (
    <>
      <p className="annot mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-redline">{projectNumber(project.slug)}</span>
        {project.demo && <span className="text-graphite">Projeto demonstrativo</span>}
      </p>
      <h3 className="display-md">
        <span className="link-draw">{project.title}</span>
      </h3>
      <p className="mt-4 max-w-[38ch] text-graphite">{project.summary}</p>
      <Meta project={project} className="mt-6" />
    </>
  );
}

function ProjectFeature({ project, layout }: { project: Project; layout: "a" | "b" | "c" }) {
  const href = `/projetos/${project.slug}`;
  const label = `${project.title} — ver projeto`;

  if (layout === "a") {
    // Imagem larga sangrando à esquerda; texto deslocado à direita, alinhado à base
    return (
      <article className="shell">
        <Link href={href} aria-label={label} className="group grid-12 items-end gap-y-8">
          <Figure
            src={project.cover.src}
            alt={project.cover.alt}
            ratio="16 / 10"
            sizes="(min-width: 768px) 66vw, 100vw"
            zoom
            className="col-span-12 -ml-[var(--margin)] md:col-span-8"
          />
          <Reveal className="col-span-12 md:col-span-4 md:pl-[8%]" delay={150}>
            <Caption project={project} />
          </Reveal>
        </Link>
      </article>
    );
  }

  if (layout === "b") {
    // Texto à esquerda no topo; imagem vertical deslocada para a direita
    return (
      <article className="shell">
        <Link href={href} aria-label={label} className="group grid-12 gap-y-8">
          <Reveal className="order-2 col-span-12 md:order-1 md:col-span-4 md:col-start-2 md:pt-[12%]">
            <Caption project={project} />
          </Reveal>
          <Figure
            src={(project.gallery.find((g) => g.orientation === "portrait") ?? project.cover).src}
            alt={(project.gallery.find((g) => g.orientation === "portrait") ?? project.cover).alt}
            ratio="4 / 5"
            sizes="(min-width: 768px) 42vw, 100vw"
            zoom
            className="order-1 col-span-12 sm:col-span-10 sm:col-start-3 md:order-2 md:col-span-5 md:col-start-7"
          />
        </Link>
      </article>
    );
  }

  // Layout C — imagem em faixa panorâmica de borda a borda, título sobreposto à margem
  return (
    <article>
      <Link href={href} aria-label={label} className="group block">
        <Figure
          src={project.cover.src}
          alt={project.cover.alt}
          ratio={null}
          sizes="100vw"
          zoom
          frameClassName="aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
        />
        <div className="shell">
          <Reveal className="grid-12 gap-y-6 pt-8">
            <div className="col-span-12 md:col-span-5 md:col-start-6">
              <p className="annot mb-4 flex gap-3">
                <span className="text-redline">{projectNumber(project.slug)}</span>
                {project.demo && <span className="text-graphite">Projeto demonstrativo</span>}
              </p>
              <h3 className="display-md">
                <span className="link-draw">{project.title}</span>
              </h3>
              <p className="mt-4 max-w-[44ch] text-graphite">{project.summary}</p>
            </div>
            <Meta project={project} className="col-span-12 self-end md:col-span-2 md:col-start-11" />
          </Reveal>
        </div>
      </Link>
    </article>
  );
}
