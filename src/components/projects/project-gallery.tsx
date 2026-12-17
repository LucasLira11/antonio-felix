"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectImage } from "@/content/projects";
import { cn } from "@/lib/cn";
import { ArrowLeft, ArrowRight, Close } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";

type Block =
  | { kind: "wide"; index: number; variant: number }
  | { kind: "pair"; indexes: [number, number] }
  | { kind: "single-portrait"; index: number; variant: number };

/**
 * Organiza a galeria em um ritmo editorial a partir da orientação das fotos:
 * horizontais ocupam faixas largas (alternando o alinhamento),
 * verticais consecutivas formam pares desencontrados.
 */
function compose(images: ProjectImage[]): Block[] {
  const blocks: Block[] = [];
  let wide = 0;
  let single = 0;
  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    if (img.orientation === "portrait" && images[i + 1]?.orientation === "portrait") {
      blocks.push({ kind: "pair", indexes: [i, i + 1] });
      i++;
    } else if (img.orientation === "portrait") {
      blocks.push({ kind: "single-portrait", index: i, variant: single++ });
    } else {
      blocks.push({ kind: "wide", index: i, variant: wide++ });
    }
  }
  return blocks;
}

const pad = (n: number) => String(n).padStart(2, "0");

export function ProjectGallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const [current, setCurrent] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchX = useRef<number | null>(null);
  const blocks = compose(images);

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

  const renderThumb = ({ i, ratio, sizes, className }: { i: number; ratio: string; sizes: string; className?: string }) => {
    const img = images[i];
    return (
      <figure className={className}>
        <Reveal variant="image">
          <button
            type="button"
            onClick={(e) => open(i, e.currentTarget)}
            className="group img-zoom relative block w-full cursor-zoom-in overflow-hidden bg-paper-deep"
            style={{ aspectRatio: ratio }}
            aria-label={`Ampliar imagem ${i + 1} de ${images.length}: ${img.alt}`}
          >
            <Image src={img.src} alt={img.alt} fill sizes={sizes} quality={80} className="object-cover" />
            <span className="annot absolute right-3 top-3 bg-paper/90 px-2 py-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
              Ampliar +
            </span>
          </button>
        </Reveal>
        <figcaption className="annot mt-3 flex gap-3 text-graphite">
          <span className="text-redline">Foto {pad(i + 2)}</span>
          {img.caption && <span>{img.caption}</span>}
        </figcaption>
      </figure>
    );
  };

  return (
    <>
      <div className="space-y-[clamp(3.5rem,8vw,8rem)]">
        {blocks.map((b, bi) => {
          if (b.kind === "wide") {
            const variants = [
              "col-span-12",
              "col-span-12 md:col-span-9 md:col-start-4",
              "col-span-12 md:col-span-10",
            ];
            return (
              <div key={bi} className="grid-12">
                {renderThumb({ i: b.index, ratio: "3 / 2", sizes: "(min-width: 768px) 80vw, 100vw", className: variants[b.variant % variants.length] })}
              </div>
            );
          }
          if (b.kind === "pair") {
            return (
              <div key={bi} className="grid-12 gap-y-14">
                {renderThumb({ i: b.indexes[0], ratio: "4 / 5", sizes: "(min-width: 768px) 42vw, 100vw", className: "col-span-12 sm:col-span-6 md:col-span-5" })}
                {renderThumb({ i: b.indexes[1], ratio: "4 / 5", sizes: "(min-width: 768px) 34vw, 100vw", className: "col-span-12 sm:col-span-6 md:col-span-4 md:col-start-8 md:mt-[28%]" })}
              </div>
            );
          }
          const variants = ["md:col-span-5 md:col-start-7", "md:col-span-5 md:col-start-2"];
          return (
            <div key={bi} className="grid-12">
              {renderThumb({ i: b.index, ratio: "4 / 5", sizes: "(min-width: 768px) 42vw, 100vw", className: cn("col-span-12 sm:col-span-8 sm:col-start-3", variants[b.variant % 2]) })}
            </div>
          );
        })}
      </div>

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
