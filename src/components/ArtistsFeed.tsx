"use client";

import Image from "next/image";
import { useState } from "react";
import {
  CornerHeader,
  cornerListClass,
  cornerListStyle,
} from "@/components/CornerHeader";
import type { ArtistEntry } from "@/lib/artists";

export function ArtistsFeed({ artists }: { artists: ArtistEntry[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <div className="relative min-h-svh bg-black text-white">
      <CornerHeader currentHref="/artists" />

      <ul
        className={`fixed right-5 bottom-5 z-20 text-right md:right-[75px] md:bottom-[75px] ${cornerListClass}`}
        data-lenis-prevent
        style={cornerListStyle()}
        onMouseLeave={() => {
          if (window.matchMedia("(pointer: coarse)").matches) return;
          setActiveId(null);
        }}
      >
        {artists.map((artist) => {
          const active = activeId === artist.id;
          const dimmed = activeId !== null && !active;
          return (
            <li key={artist.id} className="md:mt-2.5 md:first:mt-0">
              <button
                type="button"
                className={`block min-h-11 py-3 font-sans text-[15px] leading-[15px] uppercase transition-opacity duration-300 ease-linear md:min-h-0 md:py-0 ${
                  dimmed ? "opacity-20" : "opacity-100"
                }`}
                onMouseEnter={() => setActiveId(artist.id)}
                onFocus={() => setActiveId(artist.id)}
                onClick={() => setActiveId(artist.id)}
              >
                {artist.name}
              </button>
              <div
                className="pointer-events-none fixed top-28 bottom-28 left-5 z-0 flex w-[56%] flex-col transition-opacity duration-300 ease-linear md:top-[10%] md:bottom-auto md:left-[30%] md:h-[80%] md:w-[40%]"
                style={{ opacity: active ? 1 : 0 }}
                aria-hidden={!active}
              >
                <div className="relative min-h-0 flex-1">
                  <Image
                    src={artist.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 40vw, 56vw"
                    className="object-contain object-bottom grayscale"
                  />
                </div>
                <p className="mt-3 shrink-0 text-center font-sans text-[12px] tracking-[0.18em] uppercase">
                  {artist.role ?? "DJ/Producer"}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
