import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { Drawing } from "@/components/drawings/drawings";
import { ArrowRight } from "@/components/ui/icons";

/** Cartão de projeto: foto (se houver) ou o desenho do "depois", e o resumo. */
export function ProjectCard({ project, headingLevel = 3 }: { project: Project; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const photo = project.photos[0];
  return (
    <article className="h-full">
      <Link href={`/projetos/${project.slug}`} className="group flex h-full flex-col border border-ink/20 transition-colors duration-300 hover:border-ink">
        {photo ? (
          <div className="img-zoom relative aspect-[16/11] overflow-hidden border-b border-ink/20 bg-paper-deep">
            <Image src={photo.src} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" quality={75} className="object-cover" />
          </div>
        ) : project.after ? (
          <div className="relative border-b border-ink/20 bg-paper-deep/50 p-4 md:p-6">
            <Drawing name={project.after.drawing} title={project.after.caption} />
          </div>
        ) : null}
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <p className="annot flex flex-wrap gap-x-3 gap-y-1">
            <span className="text-redline">{project.service}</span>
            {project.demo ? (
              <span className="text-graphite">· Exemplo ilustrativo</span>
            ) : (
              <span className="text-ink">· Obra real</span>
            )}
          </p>
          <Heading className="mt-3 text-[1.5rem] font-medium leading-tight">
            <span className="link-draw">{project.title}</span>
          </Heading>
          <p className="mt-3 text-graphite">{project.summary}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 font-medium">
            {project.demo ? "Ver como foi feito" : "Ver fotos da obra"}
            <ArrowRight className="arrow" />
          </span>
        </div>
      </Link>
    </article>
  );
}
