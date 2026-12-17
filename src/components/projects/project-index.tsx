"use client";

import { useState } from "react";
import type { Project, ServiceType } from "@/content/projects";
import { cn } from "@/lib/cn";
import { ProjectCard } from "./project-card";

/** Lista de projetos em cartões, com filtro por tipo de serviço. */
export function ProjectIndex({ items, types }: { items: Project[]; types: ServiceType[] }) {
  const [filter, setFilter] = useState<ServiceType | "Todos">("Todos");
  const visible = filter === "Todos" ? items : items.filter((p) => p.service === filter);
  const filters: (ServiceType | "Todos")[] = ["Todos", ...types];

  return (
    <div className="shell">
      <div className="flex flex-wrap items-center gap-2 border-b border-ink pb-4" role="group" aria-label="Filtrar por tipo de serviço">
        {filters.map((f) => {
          const count = f === "Todos" ? items.length : items.filter((p) => p.service === f).length;
          const on = filter === f;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={cn(
                "flex items-baseline gap-1.5 border px-4 py-2 text-[0.95rem] font-medium transition-colors duration-300",
                on ? "border-ink bg-ink text-paper" : "border-ink/25 hover:border-ink",
              )}
            >
              {f}
              <span className={cn("text-xs", on ? "text-redline-lt" : "text-redline")}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length} {visible.length === 1 ? "projeto" : "projetos"} exibidos
      </p>
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {visible.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} headingLevel={2} />
          </li>
        ))}
      </ul>
    </div>
  );
}
