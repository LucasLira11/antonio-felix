import type { Project } from "@/content/projects";
import { site } from "@/content/site";

/**
 * Ficha técnica no formato de CARIMBO de prancha.
 */
export function TitleBlock({ project, number, total }: { project: Project; number: string; total: number }) {
  const rows = [
    { label: "Local", value: project.location },
    { label: "Ano", value: project.year },
    { label: "Categoria", value: project.category },
    { label: "Situação", value: project.status },
    ...project.specs,
  ];
  // Mantém a grade de duas colunas fechada
  if (rows.length % 2) rows.push({ label: "", value: "" });

  return (
    <div className="border border-ink">
      <div className="grid grid-cols-[1fr_auto] border-b border-ink">
        <div className="p-4">
          <p className="annot text-graphite">Projeto</p>
          <p className="display mt-2 text-[1.75rem] leading-none">{project.title}</p>
        </div>
        <div className="flex flex-col justify-between border-l border-ink p-4 text-right">
          <p className="annot text-graphite">Folha</p>
          <p className="annot-lg text-redline">
            {number.replace("P—", "")}/{String(total).padStart(2, "0")}
          </p>
        </div>
      </div>
      <dl className="grid grid-cols-2">
        {rows.map((r, i) => (
          <div
            key={`${r.label}-${i}`}
            className="border-b border-ink/20 p-4 odd:border-r [&:nth-last-child(-n+2)]:border-b-0"
          >
            <dt className="annot text-graphite">{r.label}</dt>
            <dd className="mt-1.5 text-[0.95rem] leading-snug">{r.value}</dd>
          </div>
        ))}
      </dl>
      <div className="flex items-center justify-between gap-4 border-t border-ink p-4">
        <p className="annot text-graphite">{site.name} · {site.discipline}</p>
        {project.demo && <p className="annot text-redline">Demonstrativo</p>}
      </div>
    </div>
  );
}
