import { Fragment, type ReactNode } from "react";

/**
 * Converte *trechos entre asteriscos* em itálico serifado e
 * quebras de linha "\n" em <br>. Usado nos textos editáveis.
 */
export function rich(text: string, emClass = "em-serif"): ReactNode {
  return text.split("\n").map((line, li, lines) => (
    <Fragment key={li}>
      {line.split(/(\*[^*]+\*)/g).map((chunk, ci) =>
        chunk.startsWith("*") && chunk.endsWith("*") ? (
          <em key={ci} className={emClass}>
            {chunk.slice(1, -1)}
          </em>
        ) : (
          <Fragment key={ci}>{chunk}</Fragment>
        ),
      )}
      {li < lines.length - 1 && <br />}
    </Fragment>
  ));
}
