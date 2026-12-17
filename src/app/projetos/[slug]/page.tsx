import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Page } from "@/components/layout/page";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { TitleBlock } from "@/components/projects/title-block";
import { LevelLine, Provisional, SectionLabel } from "@/components/ui/annotations";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { creditLabel, getAdjacentProjects, getProject, projectNumber, projects } from "@/content/projects";
import { site } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = project.title;
  const description = `${project.summary} ${project.category} · ${project.location} · ${project.year}.`;
  return {
    title,
    description,
    alternates: { canonical: `/projetos/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${title} — ${site.name}`,
      description,
      url: `/projetos/${project.slug}`,
      images: [{ url: project.cover.src, alt: project.cover.alt }],
    },
    twitter: { card: "summary_large_image", title: `${title} — ${site.name}`, description, images: [project.cover.src] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const number = projectNumber(project.slug);
  const { next, prev } = getAdjacentProjects(project.slug);

  return (
    <Page>
      <article aria-labelledby="project-title">
        {/* Cabeçalho */}
        <header className="shell pt-10 md:pt-16">
          <nav aria-label="Navegação estrutural" className="annot flex flex-wrap items-center gap-3 text-graphite">
            <Link href="/projetos" className="group inline-flex items-center gap-2">
              <ArrowLeft className="h-2.5 w-4 transition-transform duration-500 group-hover:-translate-x-1" />
              <span className="link-draw">Projetos</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-redline" aria-current="page">{number}</span>
            {project.demo && <Provisional label="Projeto demonstrativo · conteúdo fictício" className="ml-auto" />}
          </nav>

          <div className="grid-12 mt-10 items-end gap-y-6 md:mt-16">
            <h1 id="project-title" className="display-xl col-span-12 lg:col-span-9">
              {project.title}
            </h1>
            <p className="lede col-span-12 text-[clamp(1.125rem,1.6vw,1.5rem)] text-graphite lg:col-span-3 lg:pb-3">
              {project.subtitle}
            </p>
          </div>
          <LevelLine className="mt-8" />
        </header>

        {/* Capa */}
        <figure className="mt-10 md:mt-14">
          <div className="hero-photo relative aspect-[4/5] overflow-hidden bg-paper-deep sm:aspect-[16/10] lg:aspect-[21/10]">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              priority
              quality={80}
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="shell annot mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 text-graphite">
            <span>
              <span className="text-redline">Foto 01</span> {project.cover.caption ?? project.title}
            </span>
            {project.cover.credit && (
              <span>
                Imagem ilustrativa · {creditLabel(project.cover.credit)}
              </span>
            )}
          </figcaption>
        </figure>

        {/* Conceito + ficha técnica */}
        <section aria-labelledby="concept-title" className="shell section-y">
          <div className="grid-12 gap-y-14">
            <div className="col-span-12 lg:col-span-7">
              <SectionLabel index="A">A ideia</SectionLabel>
              <h2 id="concept-title" className="sr-only">A ideia do projeto</h2>
              <Reveal>
                <p className="lede mt-8 text-[clamp(1.5rem,2.6vw,2.375rem)] leading-[1.15]">{project.concept[0]}</p>
              </Reveal>
              {project.concept.slice(1).map((para, i) => (
                <Reveal key={i} delay={100}>
                  <p className="body-lg mt-6 max-w-[60ch] text-graphite">{para}</p>
                </Reveal>
              ))}
            </div>
            <aside aria-label="Ficha do projeto" className="col-span-12 md:col-span-8 lg:col-span-4 lg:col-start-9">
              <p className="annot mb-4 text-graphite">Ficha do projeto</p>
              <TitleBlock project={project} number={number} total={projects.length} />
            </aside>
          </div>
        </section>

        {/* Galeria */}
        {project.gallery.length > 0 && (
          <section aria-labelledby="gallery-title" className="shell pb-[var(--section)]">
            <div className="mb-12 flex items-end justify-between border-b border-ink pb-4">
              <h2 id="gallery-title" className="display-md">Fotos</h2>
              <p className="annot text-graphite">
                {String(project.gallery.length).padStart(2, "0")} fotos
                {project.demo && " · ilustrativas"}
              </p>
            </div>
            <ProjectGallery images={project.gallery} title={project.title} />
          </section>
        )}

        {/* Descrição */}
        <section aria-labelledby="description-title" className="shell pb-[var(--section)]">
          <div className="grid-12 gap-y-8">
            <div className="col-span-12 md:col-span-3">
              <SectionLabel index="B">O projeto</SectionLabel>
              <h2 id="description-title" className="sr-only">Descrição</h2>
            </div>
            <div className="col-span-12 md:col-span-8 md:col-start-5 md:columns-2 md:gap-[var(--gutter)]">
              {project.description.map((para, i) => (
                <p key={i} className="mb-5 break-inside-avoid text-graphite first:text-ink">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </section>
      </article>

      {/* Próximo projeto */}
      <nav aria-label="Outros projetos" className="border-t border-ink">
        <Link href={`/projetos/${next.slug}`} className="group block">
          <div className="shell grid-12 items-center gap-y-6 py-12 md:py-16">
            <div className="col-span-12 md:col-span-6">
              <p className="annot text-graphite">
                Próximo projeto · <span className="text-redline">{projectNumber(next.slug)}</span>
              </p>
              <p className="display-xl mt-4">
                <span className="link-draw">{next.title}</span>
              </p>
              <p className="annot mt-5 flex items-center gap-3 text-graphite">
                {next.category} · {next.location} · {next.year}
                <ArrowRight className="arrow text-ink" />
              </p>
            </div>
            <div className="img-zoom relative col-span-12 aspect-[16/9] overflow-hidden bg-paper-deep md:col-span-5 md:col-start-8">
              <Image src={next.cover.src} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" quality={70} className="object-cover" />
            </div>
          </div>
        </Link>
        <div className="shell annot flex justify-between border-t border-ink/15 py-5 text-graphite">
          <Link href={`/projetos/${prev.slug}`} className="group inline-flex items-center gap-3">
            <ArrowLeft className="transition-transform duration-500 group-hover:-translate-x-1" />
            <span className="link-draw">{prev.title}</span>
          </Link>
          <Link href="/projetos" className="link-draw">
            Todos os projetos
          </Link>
        </div>
      </nav>
    </Page>
  );
}
