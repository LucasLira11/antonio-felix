import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Page } from "@/components/layout/page";
import { Drawing } from "@/components/drawings/drawings";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { SectionLabel } from "@/components/ui/annotations";
import { ArrowLeft, ArrowRight, Check } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { getAdjacentProjects, getProject, projects } from "@/content/projects";
import { site, whatsappUrl } from "@/content/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const title = project.title;
  const description = `${project.summary} ${project.service} — ${site.name}, ${site.discipline.toLowerCase()} em ${site.place}.`;
  const image = project.photos[0];
  return {
    title,
    description,
    alternates: { canonical: `/projetos/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${title} — ${site.name}`,
      description,
      url: `/projetos/${project.slug}`,
      ...(image && { images: [{ url: image.src, alt: image.alt }] }),
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { next, prev } = getAdjacentProjects(project.slug);
  const wa = whatsappUrl(`Olá, Antonio! Vi o exemplo "${project.title}" no site e tenho um caso parecido.`);

  return (
    <Page>
      <article aria-labelledby="project-title">
        <header className="shell pt-10 md:pt-16">
          <nav aria-label="Navegação estrutural" className="flex flex-wrap items-center gap-3 text-sm text-graphite">
            <Link href="/projetos" className="group inline-flex items-center gap-2">
              <ArrowLeft className="h-2.5 w-4 transition-transform duration-500 group-hover:-translate-x-1" />
              <span className="link-draw">Projetos</span>
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{project.title}</span>
          </nav>

          <SectionLabel className="mt-10">{project.service}</SectionLabel>
          <h1 id="project-title" className="display-lg mt-4 max-w-[18ch]">
            {project.title}
          </h1>
          <p className="body-lg mt-6 max-w-[56ch] text-graphite">{project.summary}</p>
          {project.demo ? (
            <p className="mt-5 max-w-[60ch] border-l-2 border-redline pl-4 text-sm text-graphite">
              <strong className="font-medium text-ink">Exemplo ilustrativo</strong> de um tipo de trabalho que o
              Antonio faz. Não é uma obra real; os desenhos são esquemáticos.
            </p>
          ) : (
            <p className="mt-5 flex flex-wrap gap-2 text-sm">
              <span className="inline-flex items-center gap-2 bg-ink px-3 py-1.5 font-medium text-paper">
                <Check className="h-3.5 w-3.5 text-redline-lt" /> Obra real
              </span>
              {project.role && <span className="border border-ink/25 px-3 py-1.5 font-medium">{project.role}</span>}
            </p>
          )}
        </header>

        {/* Antes e depois */}
        {project.before && project.after && (
        <section aria-labelledby="compare-title" className="shell mt-12">
          <h2 id="compare-title" className="sr-only">Antes e depois</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { label: "Antes", ...project.before },
              { label: "Depois", ...project.after },
            ].map((d) => (
              <figure key={d.label}>
                <div className="border border-ink/25 p-4 md:p-6">
                  <p className={d.label === "Depois" ? "annot-lg text-redline" : "annot-lg text-graphite"}>{d.label}</p>
                  <Drawing name={d.drawing} title={d.caption} className="mt-3" />
                </div>
                <figcaption className="mt-3 text-sm text-graphite">{d.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        )}

        {/* Fotos da obra (obras reais vêm logo no começo) */}
        {!project.demo && project.photos.length > 0 && (
          <section aria-labelledby="gallery-title" className="shell mt-12">
            <h2 id="gallery-title" className="sr-only">Fotos da obra</h2>
            <ProjectGallery images={project.photos} title={project.title} />
            <p className="mt-3 text-sm text-graphite">Toque numa foto para ampliar.</p>
          </section>
        )}

        {/* O pedido + ficha */}
        <section aria-labelledby="request-title" className="shell section-y">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-7">
              {project.request ? (
                <>
                  <SectionLabel>1. O pedido</SectionLabel>
                  <h2 id="request-title" className="display-md mt-4">O que a família queria</h2>
                  <p className="body-lg mt-6 max-w-[60ch]">{project.request}</p>
                </>
              ) : (
                <>
                  <SectionLabel>A obra</SectionLabel>
                  <h2 id="request-title" className="display-md mt-4">Sobre o trabalho</h2>
                  {project.description?.map((para, i) => (
                    <p key={i} className={i === 0 ? "body-lg mt-6 max-w-[60ch]" : "mt-4 max-w-[60ch] text-graphite"}>{para}</p>
                  ))}
                </>
              )}
            </div>
            <aside aria-label="Resumo do projeto" className="col-span-12 md:col-span-8 lg:col-span-4 lg:col-start-9">
              <dl className="border border-ink">
                {project.specs.map((s) => (
                  <div key={s.label} className="flex justify-between gap-4 border-b border-ink/15 px-5 py-3.5 last:border-b-0">
                    <dt className="text-graphite">{s.label}</dt>
                    <dd className="text-right font-medium">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        {/* Problemas e solução */}
        {project.problems && project.solution && project.deliverables && (
        <section aria-label="O que precisava resolver e o que o projeto fez" className="shell pb-[var(--section)]">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="border border-ink/20 p-6 md:p-8">
              <SectionLabel>2. O desafio</SectionLabel>
              <h2 className="mt-3 text-2xl font-medium">O que precisava resolver</h2>
              <ol className="mt-6 space-y-4">
                {project.problems.map((item, i) => (
                  <li key={item} className="flex gap-4">
                    <span className="display w-6 shrink-0 text-2xl leading-none text-redline">{i + 1}</span>
                    <span className="text-graphite">{item}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
            <Reveal delay={100} className="on-dark border border-ink bg-ink p-6 text-paper md:p-8">
              <SectionLabel tone="dark">3. A solução</SectionLabel>
              <h2 className="mt-3 text-2xl font-medium">O que o projeto fez</h2>
              <ul className="mt-6 space-y-4">
                {project.solution.map((item) => (
                  <li key={item} className="flex gap-3">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-redline-lt" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="mt-6 border border-ink/20 p-6 md:p-8">
            <SectionLabel>4. A entrega</SectionLabel>
            <h2 className="mt-3 text-2xl font-medium">O que a família recebeu</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {project.deliverables.map((d) => (
                <li key={d} className="border border-ink/25 bg-paper-deep/60 px-3.5 py-2 text-[0.95rem]">
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </section>
        )}

        {/* Fotos dos exemplos, quando houver */}
        {project.demo && project.photos.length > 0 && (
          <section aria-labelledby="gallery-title" className="shell pb-[var(--section)]">
            <h2 id="gallery-title" className="display-md mb-10 border-b border-ink pb-4">Fotos da obra</h2>
            <ProjectGallery images={project.photos} title={project.title} />
          </section>
        )}

        {/* Chamada */}
        <section aria-labelledby="cta-title" className="shell pb-[var(--section)]">
          <div className="flex flex-col items-start justify-between gap-6 bg-paper-deep p-6 md:flex-row md:items-center md:p-10">
            <div>
              <h2 id="cta-title" className="text-2xl font-medium">Tem um caso parecido?</h2>
              <p className="mt-2 max-w-[48ch] text-graphite">Conta como está a sua casa. O Antonio responde e vocês combinam uma visita.</p>
            </div>
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-solid group shrink-0">
                Chamar no WhatsApp
                <ArrowRight className="arrow" />
              </a>
            ) : (
              <Link href="/contato" className="btn btn-solid group shrink-0">
                Entrar em contato
                <ArrowRight className="arrow" />
              </Link>
            )}
          </div>
        </section>
      </article>

      <nav aria-label="Outros projetos" className="border-t border-ink">
        <div className="shell grid gap-4 py-8 sm:grid-cols-2">
          <Link href={`/projetos/${prev.slug}`} className="group flex items-center gap-3">
            <ArrowLeft className="shrink-0 transition-transform duration-500 group-hover:-translate-x-1" />
            <span>
              <span className="block text-sm text-graphite">Anterior</span>
              <span className="link-draw font-medium">{prev.title}</span>
            </span>
          </Link>
          <Link href={`/projetos/${next.slug}`} className="group flex items-center justify-end gap-3 text-right">
            <span>
              <span className="block text-sm text-graphite">Próximo</span>
              <span className="link-draw font-medium">{next.title}</span>
            </span>
            <ArrowRight className="arrow shrink-0" />
          </Link>
        </div>
      </nav>
    </Page>
  );
}
