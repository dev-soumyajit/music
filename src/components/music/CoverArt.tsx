import Image from "next/image";
import { cn } from "@/lib/utils";

interface CoverArtProps {
  title: string;
  /** Second line on the typographic plate, e.g. "2006 · C.A.R. Records". */
  meta?: string;
  cover?: { src: string; blurDataURL?: string; alt?: string };
  sizes: string;
  priority?: boolean;
  className?: string;
}

/**
 * Square release artwork. When no official cover has been supplied, renders
 * a typographic plate in the site's own design language rather than
 * imitating artwork that does not exist.
 */
export function CoverArt({ title, meta, cover, sizes, priority, className }: CoverArtProps) {
  return (
    <div className={cn("relative aspect-square overflow-hidden bg-graphite", className)}>
      {cover ? (
        <Image
          src={cover.src}
          alt={cover.alt ?? `${title} cover artwork`}
          fill
          sizes={sizes}
          priority={priority}
          placeholder={cover.blurDataURL ? "blur" : "empty"}
          blurDataURL={cover.blurDataURL}
          className="object-cover"
        />
      ) : (
        <div
          className="absolute inset-0 flex flex-col justify-between p-[9%] text-bone @container"
          role="img"
          aria-label={`${title} — typographic plate`}
        >
          <span className="h-px w-full bg-brass/70" />
          <span
            className="font-serif italic leading-[0.9] tracking-tight"
            style={{ fontSize: "clamp(0.9rem, 17cqw, 7rem)" }}
          >
            {title}
          </span>
          {meta ? (
            <span
              className="font-display uppercase tracking-[0.2em] text-brass"
              style={{ fontSize: "clamp(0.4rem, 3cqw, 0.8rem)" }}
            >
              {meta}
            </span>
          ) : (
            <span />
          )}
        </div>
      )}
    </div>
  );
}
