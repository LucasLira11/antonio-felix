import { ViewTransition } from "react";

/**
 * Envolve o conteúdo de cada página para a transição entre páginas
 * (View Transitions API, via React). Navegadores sem suporte apenas
 * trocam a página normalmente.
 */
export function Page({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
