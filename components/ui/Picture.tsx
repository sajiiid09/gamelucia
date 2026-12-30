import Image from "next/image";
import type { Img } from "@/lib/content/types";

type Props = {
  img: Img;
  sizes: string;
  /** Fixed aspect box; prevents layout shift and keeps grids aligned. */
  ratio?: "2/1" | "16/9" | "3/2" | "4/3" | "1/1" | "21/9" | "5/6";
  priority?: boolean;
  className?: string;
};

export function Picture({ img, sizes, ratio = "16/9", priority = false, className = "" }: Props) {
  return (
    <div className={`relative overflow-hidden bg-paper-3 ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes={sizes}
        {...(priority ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        className="object-cover"
        {...(img.lqip ? { placeholder: "blur" as const, blurDataURL: img.lqip } : {})}
      />
    </div>
  );
}

export function Credit({ img }: { img: Img }) {
  if (!img.caption && !img.credit) return null;
  return (
    <figcaption className="mt-2 flex flex-wrap gap-x-3 text-xs text-muted">
      {img.caption ? <span>{img.caption}</span> : null}
      {img.credit ? (
        <span>
          Image:{" "}
          {img.sourceUrl ? (
            <a href={img.sourceUrl} rel="noopener nofollow" className="underline">
              {img.credit}
            </a>
          ) : (
            img.credit
          )}
        </span>
      ) : null}
    </figcaption>
  );
}
