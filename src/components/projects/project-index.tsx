"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Category, Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { ArrowRight } from "@/components/ui/icons";

type Item = Project & { number: string };

/**
 * Índice de projetos — lista tipográfica (como a "lista de folhas" de um
 * caderno de projeto) com uma janela de visualização fixa à direita no desktop.
 * No celular e tablet, cada linha traz a própria imagem.
 */
export function ProjectIndex({ items, categories }: { items: Item[]; categories: Category[] }) {
  const [filter, setFilter] = useState<Category | "Todos">("Todos");
  const visible = useMemo(
    () => (filter === "Todos" ? items : items.filter((p) => p.category === filter)),
    [filter, items],
  );
  const [active, setActive] = useState(items[0]?.slug);
  const shown = visible.some((p) => p.slug === active) ? active : visible[0]?.slug;
  const activeItem = items.find((p) => p.slug === shown);

  const filters: (Category | "Todos")[] = ["Todos", ...categories];

  return (
    <div>
      {/* Filtros */}
      <div className="shell">
        <div className="flex flex-wrap items-center gap-x-1 gap-y-2 border-b border-ink pb-4" role="group" aria-label="Filtrar por categoria">
          <span className="annot mr-4 text-graphite">Filtrar</span>
          {filters.map((f) => {
            const count = f === "Todos" ? items.length : items.filter((p) => p.category === f).length;
            const on = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f)}
                className={cn(
                  "annot-lg flex items-baseline gap-1.5 border px-3 py-2 transition-colors duration-300",
                  on ? "border-ink bg-ink text-paper" : "border-transparent hover:border-ink/30",
                )}
              >
                {f}
                <sup className={cn("text-[0.6rem]", on ? "text-redline-lt" : "text-redline")}>{count}</sup>
              </button>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          {visible.length} {visible.length === 1 ? "projeto" : "projetos"} exibidos
        </p>
      </div>

      <div className="shell mt-2">
        <div className="grid-12">
          {/* Lista */}
          <ol className="col-span-12 lg:col-span-7">
            {visible.map((p) => (
              <li key={p.slug} className="border-b border-ink/15">
                <Link
                  href={`/projetos/${p.slug}`}
                  onMouseEnter={() => setActive(p.slug)}
                  onFocus={() => setActive(p.slug)}
                  className="group block py-6 md:py-8"
                >
                  {/* Imagem — apenas abaixo de lg */}
                  <div className="img-zoom relative mb-5 aspect-[4/3] overflow-hidden bg-paper-deep sm:aspect-[16/9] lg:hidden">
                    <Image src={p.cover.src} alt="" fill sizes="(min-width: 640px) 90vw, 100vw" quality={70} className="object-cover" />
                  </div>

                  <div className="grid grid-cols-[3.25rem_1fr] items-baseline gap-x-4 md:grid-cols-[4.5rem_1fr_auto]">
                    <span className={cn("annot transition-colors", shown === p.slug ? "text-redline" : "text-graphite")}>{p.number}</span>
                    <span>
                      <span
                        className={cn(
                          "display block text-[clamp(2rem,4.4vw,4rem)] transition-transform duration-700 ease-[var(--ease-arch)]",
                          shown === p.slug && "lg:translate-x-3",
                        )}
                      >
                        {p.title}
                      </span>
                      <span className="mt-3 block max-w-[52ch] text-graphite lg:hidden">{p.summary}</span>
                    </span>
                    <ArrowRight className="arrow hidden text-graphite md:block" />
                    <span className="annot col-start-2 mt-3 flex flex-wrap gap-x-5 gap-y-1 text-graphite md:col-span-2">
                      <span>{p.category}</span>
                      <span>{p.location}</span>
                      <span>{p.year}</span>
                      {p.demo && <span className="text-redline">Demonstrativo</span>}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>

          {/* Janela de visualização — desktop */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--header-h)+1.5rem)] mt-6 pl-[10%]">
              <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
                {visible.map((p) => (
                  <Image
                    key={p.slug}
                    src={p.cover.src}
                    alt=""
                    fill
                    sizes="36vw"
                    quality={70}
                    className={cn(
                      "object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-arch)]",
                      shown === p.slug ? "scale-100 opacity-100" : "scale-[1.04] opacity-0",
                    )}
                  />
                ))}
              </div>
              {activeItem && (
                <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-4" aria-hidden="true">
                  <span className="annot text-redline">{activeItem.number}</span>
                  <p className="text-sm text-graphite">{activeItem.summary}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
