import Image from "next/image";
import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";

type Props = {
  src: string;
  alt: string;
  /** Proporção CSS, ex.: "4 / 5", "16 / 10". Use `null` para definir a proporção por classes. */
  ratio?: string | null;
  sizes: string;
  priority?: boolean;
  /** Legenda curta, exibida como "Foto 03 — legenda". */
  caption?: React.ReactNode;
  fig?: string;
  zoom?: boolean;
  reveal?: boolean;
  className?: string;
  frameClassName?: string;
  imgClassName?: string;
};

/** Imagem editorial com proporção fixa, revelação e legenda técnica. */
export function Figure({
  src,
  alt,
  ratio = "4 / 3",
  sizes,
  priority,
  caption,
  fig,
  zoom,
  reveal = true,
  className,
  frameClassName,
  imgClassName,
}: Props) {
  const frame = (
    <div
      className={cn("relative overflow-hidden bg-paper-deep", zoom && "img-zoom", frameClassName)}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={80}
        className={cn("object-cover", imgClassName)}
      />
    </div>
  );

  return (
    <figure className={className}>
      {reveal && !priority ? <Reveal variant="image">{frame}</Reveal> : frame}
      {(caption || fig) && (
        <figcaption className="annot mt-3 flex gap-3 text-graphite">
          {fig && <span className="text-redline">Foto {fig}</span>}
          {caption && <span>{caption}</span>}
        </figcaption>
      )}
    </figure>
  );
}

/** Quadro reservado para uma fotografia que ainda será fornecida. */
export function PhotoSlot({
  ratio = "4 / 5",
  label,
  className,
}: {
  ratio?: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={cn("photo-slot relative flex items-end", className)}
      style={{ aspectRatio: ratio }}
      role="img"
      aria-label={label}
    >
      <span className="annot m-3 bg-paper-deep px-2 py-1 text-graphite">{label}</span>
    </div>
  );
}
