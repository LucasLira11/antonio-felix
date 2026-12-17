/** Setas desenhadas com traço fino, coerentes com a linguagem técnica. */
type IconProps = { className?: string; title?: string };

export function ArrowRight({ className }: IconProps) {
  return (
    <svg className={className} width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden="true">
      <path d="M0 5h20.5M16.5 1l4 4-4 4" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function ArrowLeft({ className }: IconProps) {
  return (
    <svg className={className} width="22" height="10" viewBox="0 0 22 10" fill="none" aria-hidden="true">
      <path d="M22 5H1.5M5.5 1l-4 4 4 4" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function ArrowDiag({ className }: IconProps) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1 1l10 10M11 3.5V11H3.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function ArrowOut({ className }: IconProps) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1 11L11 1M3.5 1H11v7.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Close({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** Marca de nível (triângulo invertido) usada em cortes e fachadas. */
export function LevelTriangle({ className }: IconProps) {
  return (
    <svg className={className} width="11" height="9" viewBox="0 0 11 9" fill="none" aria-hidden="true">
      <path d="M0.8 0.5h9.4L5.5 8.2z" stroke="currentColor" strokeWidth="1" />
      <path d="M5.5 8.2V0.5" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Check({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2.5 8.5l3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function Cross({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}
