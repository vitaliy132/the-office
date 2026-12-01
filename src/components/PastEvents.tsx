"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { CornerHeader } from "@/components/CornerHeader";
import { pastEvents, type PastEvent } from "@/lib/past-events";

const ease = [0.16, 1, 0.3, 1] as const;
const routeFadeMs = 400;

function PosterFrame({
  event,
  colored,
  layout,
}: {
  event: PastEvent;
  colored?: boolean;
  layout: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      layoutId={layout ? `poster-${event.id}` : undefined}
      initial={layout ? false : undefined}
      transition={{ duration: reduceMotion ? 0 : 0.65, ease }}
      className="relative aspect-[4/5] w-full"
    >
      <Image
        src={event.poster}
        alt=""
        fill
        priority
        sizes="(min-width: 768px) 288px, 68vw"
        className={`object-contain transition duration-500 ${
          colored
            ? ""
            : "grayscale group-hover:grayscale-0 group-focus-visible:grayscale-0"
        }`}
      />
    </motion.div>
  );
}

function EventName({ title }: { title: string }) {
  return (
    <p className="mt-3 text-center text-[13px] tracking-[0.16em] uppercase">
      {title}
    </p>
  );
}

export function PastEvents() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [layoutOn, setLayoutOn] = useState(false);
  const reduceMotion = useReducedMotion();
  const active = pastEvents.find((event) => event.id === activeId) ?? null;

  useEffect(() => {
    if (reduceMotion === null) return;

    if (reduceMotion) {
      setLayoutOn(true);
      return;
    }

    const timeout = window.setTimeout(() => setLayoutOn(true), routeFadeMs);
    return () => window.clearTimeout(timeout);
  }, [reduceMotion]);

  useEffect(() => {
    if (!activeId) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId]);

  return (
    <div className="min-h-svh bg-black text-white">
      <CornerHeader currentHref="/previous-events" />
      <LayoutGroup>
        <motion.div
          layoutRoot
          className="flex min-h-svh flex-col pt-28 pb-8 md:pt-40"
        >
          {active ? (
            <div className="flex min-h-0 flex-1 flex-col gap-6 px-5 pb-8 md:flex-row md:items-center md:px-10 lg:px-16">
              <button
                type="button"
                onClick={() => setActiveId(null)}
                aria-label={`Close ${active.title}`}
                className="mx-auto w-[70vw] max-w-sm shrink-0 md:mx-0 md:w-[min(34vw,420px)]"
              >
                <PosterFrame event={active} colored layout={layoutOn} />
                <EventName title={active.title} />
              </button>
              <motion.ul
                initial={{ opacity: 0, x: reduceMotion ? 0 : 48 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, ease, delay: reduceMotion ? 0 : 0.12 }}
                className="flex min-w-0 flex-1 touch-pan-x gap-3 overflow-x-auto overscroll-x-contain pb-2"
                data-lenis-prevent
              >
                {active.photos.map((photo) => (
                  <li
                    key={photo.src}
                    className={`relative h-[32vh] shrink-0 md:h-[52vh] ${
                      photo.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={photo.src}
                      alt={`${active.title} at The Office`}
                      fill
                      sizes={
                        photo.tall
                          ? "(min-width: 768px) 39vh, 24vh"
                          : "(min-width: 768px) 69vh, 43vh"
                      }
                      className="object-cover grayscale"
                      style={photo.focus ? { objectPosition: photo.focus } : undefined}
                    />
                  </li>
                ))}
              </motion.ul>
            </div>
          ) : (
            <ul
              className="mx-auto flex w-max max-w-full touch-pan-x items-start gap-6 overflow-x-auto overscroll-x-contain px-5 pb-10 md:px-16"
              data-lenis-prevent
            >
              {pastEvents.map((event) => (
                <li key={event.id} className="w-[68vw] shrink-0 sm:w-64 md:w-72">
                  <button
                    type="button"
                    onClick={() => setActiveId(event.id)}
                    className="group w-full text-left"
                  >
                    <PosterFrame event={event} layout={layoutOn} />
                    <EventName title={event.title} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </LayoutGroup>
    </div>
  );
}
