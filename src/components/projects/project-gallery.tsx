"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectImage } from "@/content/projects";
import { ArrowLeft, ArrowRight, Close } from "@/components/ui/icons";

const pad = (n: number) => String(n).padStart(2, "0");

export function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const [current, setCurrent] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);

  const open = (i: number, el: HTMLElement) => {
    triggerRef.current = el;
    setCurrent(i);
    dialogRef.current?.showModal();
  };

  const close = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => setCurrent((c) => (c === null ? c : (c + dir + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      setCurrent(null);
      triggerRef.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    d.addEventListener("close", onClose);
    d.addEventListener("keydown", onKey);
    return () => {
      d.removeEventListener("close", onClose);
      d.removeEventListener("keydown", onKey);
    };
  }, [go]);

  // Rola a página de fundo travada enquanto o visualizador está aberto
  useEffect(() => {
    if (current === null) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [current]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {images.map((img, i) => (
          <li key={img.src}>
            <figure>
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                className="group img-zoom relative block aspect-[3/4] w-full cursor-zoom-in overflow-hidden bg-paper-deep"
                aria-label={`Ampliar foto ${i + 1} de ${images.length}: ${img.alt}`}
              >
                <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 50vw" quality={80} className="object-cover" />
              </button>
              {img.caption && <figcaption className="mt-2 text-sm text-graphite">{img.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>

      {/* Visualizador em tela cheia */}
      <dialog
        ref={dialogRef}
        aria-label={`Galeria — ${title}`}
        className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-0 text-paper backdrop:bg-ink"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current !== null && (
          <div
            className="flex h-full flex-col"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="shell flex h-[var(--header-h)] shrink-0 items-center justify-between">
              <p className="annot text-fog" aria-live="polite">
                <span className="text-paper">{pad(current + 1)}</span> / {pad(images.length)}
                <span className="ml-4 hidden sm:inline">{title}</span>
              </p>
              <button type="button" onClick={close} className="annot-lg flex items-center gap-3 py-3" autoFocus>
                Fechar <Close className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="relative min-h-0 flex-1">
              <span className="annot absolute inset-0 flex items-center justify-center text-fog" aria-hidden="true">
                Carregando…
              </span>
              {/* Pré-carrega as imagens vizinhas para navegação instantânea */}
              {[1, -1].map((dir) => {
                const n = images[(current + dir + images.length) % images.length];
                return <Image key={`pre-${n.src}`} src={n.src} alt="" fill sizes="100vw" quality={80} className="invisible object-contain" aria-hidden="true" />;
              })}
              <Image
                key={images[current].src}
                src={images[current].src}
                alt={images[current].alt}
                fill
                sizes="100vw"
                quality={80}
                className="object-contain [animation:fade_0.5s_var(--ease-arch)_both]"
              />
            </div>

            <div className="shell flex shrink-0 items-center justify-between gap-6 py-4">
              <button type="button" onClick={() => go(-1)} className="group annot-lg flex items-center gap-3 py-3" aria-label="Imagem anterior">
                <ArrowLeft className="transition-transform duration-500 group-hover:-translate-x-1" />
                <span className="hidden sm:inline">Anterior</span>
              </button>
              <p className="annot line-clamp-2 text-center text-fog">{images[current].caption ?? images[current].alt}</p>
              <button type="button" onClick={() => go(1)} className="group annot-lg flex items-center gap-3 py-3" aria-label="Próxima imagem">
                <span className="hidden sm:inline">Próxima</span>
                <ArrowRight className="arrow" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
