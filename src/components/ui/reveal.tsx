"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: ReactNode;
  as?: ElementType;
  /** "fade" = sobe e aparece; "image" = recorte vertical revelando a imagem. */
  variant?: "fade" | "image";
  delay?: number;
  className?: string;
};

/**
 * Revela o conteúdo quando ele entra na tela.
 * Sem JavaScript ou com movimento reduzido, o conteúdo aparece direto (ver globals.css).
 */
export function Reveal({ children, as: Tag = "div", variant = "fade", delay = 0, className }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.classList.contains("is-in")) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn(variant === "image" ? "reveal-img" : "reveal", className)}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
