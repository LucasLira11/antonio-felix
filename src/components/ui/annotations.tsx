import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { LevelTriangle } from "./icons";

/**
 * Rótulo curto acima do título de cada seção.
 * `index` é mantido por compatibilidade, mas não é mais exibido.
 */
export function SectionLabel({
  children,
  className,
  tone = "light",
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <p className={cn("annot-lg", tone === "dark" ? "text-redline-lt" : "text-redline", className)}>
      {children}
    </p>
  );
}

/**
 * Indicação de conteúdo provisório. Só aparece enquanto `site.demoMode` for true.
 */
export function Provisional({
  label = "Provisório",
  className,
  tone = "light",
}: {
  label?: string;
  className?: string;
  tone?: "light" | "dark";
}) {
  if (!site.demoMode) return null;
  return (
    <span
      className={cn(
        "annot inline-flex items-center gap-1.5 border border-dashed px-1.5 py-0.5 align-middle whitespace-nowrap",
        tone === "dark" ? "border-redline-lt/60 text-redline-lt" : "border-redline/50 text-redline",
        className,
      )}
    >
      <span aria-hidden="true">[</span>
      {label}
      <span aria-hidden="true">]</span>
    </span>
  );
}

/** Linha de nível ±0,00 — a "linha de terra" do site. */
export function LevelLine({
  label = "±0,00",
  className,
  animated = false,
  tone = "light",
}: {
  label?: string;
  className?: string;
  animated?: boolean;
  tone?: "light" | "dark";
}) {
  const color = tone === "dark" ? "text-redline-lt" : "text-redline";
  return (
    <div className={cn("relative flex items-end gap-2", color, className)} aria-hidden="true">
      <span className="annot flex shrink-0 items-center gap-1.5 pb-1.5">
        <LevelTriangle />
        {label}
      </span>
      <span className={cn("block h-px flex-1 bg-current", animated && "hero-ground")} />
    </div>
  );
}
