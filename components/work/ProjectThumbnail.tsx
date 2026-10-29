"use client";

import Image from "next/image";
import { useState } from "react";
import { PLACEHOLDER_LABEL } from "@/lib/design/placeholder-label";

interface ProjectThumbnailProps {
  /** Already resolved against public/ (null when the file is missing). */
  src: string | null;
  alt: string;
}

/**
 * Project index thumbnail: a fixed 16:10 box so every row is the same
 * height regardless of the source image's shape. The image is contained
 * (never cropped) over a blurred, cover-scaled copy of itself, so logos,
 * charts, and screenshots all fill the box without hard letterbox bars.
 *
 * Same skeleton-until-loaded treatment as HeroPhotoCard (globals.css
 * `.skeleton`).
 */
export function ProjectThumbnail({ src, alt }: ProjectThumbnailProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-rule">
      {src ? (
        <>
          <div className={`absolute inset-0 ${loaded ? "" : "skeleton"}`} />
          <Image
            src={src}
            alt=""
            aria-hidden="true"
            fill
            sizes="288px"
            className={`scale-110 object-cover blur-xl transition-opacity duration-300 motion-reduce:transition-none ${
              loaded ? "opacity-60" : "opacity-0"
            }`}
          />
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(min-width: 768px) 288px, 100vw"
            // Covers an image that finished loading before hydration, when onLoad never fires.
            ref={(img) => {
              if (img?.complete) setLoaded(true);
            }}
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            className={`object-contain transition-opacity duration-300 motion-reduce:transition-none ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </>
      ) : (
        <div className="relative flex h-full items-center justify-center bg-raised grain font-mono text-[10px] uppercase tracking-wide text-ink-muted">
          {PLACEHOLDER_LABEL}
        </div>
      )}
    </div>
  );
}
