"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CornerHeader } from "@/components/CornerHeader";
import { LogoMark } from "@/components/LogoMark";

const copy = "font-mono text-[12px] leading-[1.35] md:text-[10px]";

function Rule({ glyph }: { glyph: "=" | "-" }) {
  return (
    <div
      className="w-full overflow-hidden font-mono text-[11px] leading-none tracking-[0.28em] whitespace-nowrap"
      aria-hidden
    >
      {glyph.repeat(160)}
    </div>
  );
}

function Redaction({
  className,
  label = "Classified",
}: {
  className: string;
  label?: string;
}) {
  return (
    <span
      className={`inline-block h-[0.85em] bg-white align-[-0.05em] ${className}`}
      role="img"
      aria-label={label}
    />
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <div className="my-2">
        <Rule glyph="-" />
      </div>
      <h2 className={`${copy} pl-[0.18em] text-center tracking-[0.18em]`}>{title}</h2>
      <div className="my-1.5">
        <Rule glyph="-" />
      </div>
      {children}
    </>
  );
}

function Signoff() {
  return (
    <div className={`mt-3 ${copy}`}>
      <p>Kind regards,</p>
      <p>The Office</p>
    </div>
  );
}

function BuyTickets({ night, soldOut = false }: { night: string; soldOut?: boolean }) {
  const className = "border border-white px-8 py-3 font-mono text-[11px] tracking-[0.28em] uppercase";

  return (
    <div className="mt-8 flex justify-center pb-4">
      {soldOut ? (
        <p className={className}>Sold out</p>
      ) : (
        <Link
          href={`/tickets?night=${night}`}
          className={`${className} transition-colors duration-300 hover:bg-white hover:text-black`}
        >
          Get Tickets
        </Link>
      )}
    </div>
  );
}

function FaxPage({
  page,
  id,
  children,
}: {
  page: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <article
      id={id}
      className="w-full text-white"
    >
      <p className="pl-[0.42em] text-center font-mono text-[9px] tracking-[0.42em] uppercase">
        {page}
      </p>
      {children}
    </article>
  );
}

const pageEase = [0.16, 1, 0.3, 1] as const;

const pageMotion = {
  enter: (direction: number) => ({ y: direction > 0 ? 72 : -72, opacity: 0 }),
  center: { y: 0, opacity: 1 },
  exit: (direction: number) => ({ y: direction > 0 ? -56 : 56, opacity: 0 }),
};

function Chevron({ direction }: { direction: "up" | "down" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {direction === "up" ? (
        <path d="M6 14.5 12 8.5l6 6" />
      ) : (
        <path d="M6 9.5 12 15.5l6-6" />
      )}
    </svg>
  );
}

const housePartyPoster = {
  src: "/events/house-party-3.jpeg",
  alt: "The Office presents House Party 3.0 at Hyde Park, Saturday 5th December",
};

function AnnouncedPoster() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div
        role="img"
        aria-label="To be announced"
        className="flex aspect-[4/5] h-full max-h-full w-auto max-w-full flex-col items-center justify-center border border-white px-6 text-center text-white"
      >
        <LogoMark alt="" className="h-16 w-auto md:h-24" />
        <p className="mt-10 font-mono text-[12px] tracking-[0.42em] uppercase">
          To be
        </p>
        <p className="mt-2 font-mono text-[12px] tracking-[0.42em] uppercase">
          announced
        </p>
      </div>
    </div>
  );
}

const rooms = [
  ["THE OFFICE", "Drum and Bass"],
  ["THE BOARDROOM", "UKG / Tech House"],
  ["THE SERVER ROOM", "Bounce / Psytrance"],
  ["THE BASEMENT", "Techno / Hard Dance"],
] as const;

export function EventsFeed({ housePartySoldOut = false }: { housePartySoldOut?: boolean }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();
  const pageCount = 2;

  const go = (next: number) => {
    if (next < 0 || next >= pageCount || next === index) return;
    setDirection(next > index ? 1 : -1);
    setIndex(next);
  };

  return (
    <div className="min-h-svh bg-black text-white md:flex md:h-svh md:min-h-0 md:flex-col md:overflow-hidden">
      <CornerHeader currentHref="/events" />
      <div className="flex flex-col md:grid md:min-h-0 md:flex-1 md:grid-cols-2 lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)]">
        <div className="flex flex-col md:min-h-0 md:h-full">
        <div className="md:relative md:min-h-0 md:flex-1">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={pageMotion}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              ease: pageEase,
            }}
            className="px-5 pt-8 pb-2 md:absolute md:inset-0 md:overflow-y-auto md:px-0 md:pt-40 md:pr-0 md:pb-4 md:pl-10 lg:pl-[75px]"
            data-lenis-prevent
          >
        {index === 0 ? (
        <FaxPage page="Page 1" id="house-party-3">
          <div className="mt-2 space-y-1.5">
            <Rule glyph="=" />
            <h1 className="pl-[0.42em] text-center font-mono text-[12px] tracking-[0.42em]">
              THE OFFICE
            </h1>
            <p className="pl-[0.18em] text-center font-mono text-[11px] tracking-[0.18em]">
              *** HOUSE PARTY 3.0 ***
            </p>
            <Rule glyph="=" />
          </div>

          <div className={`mt-3 space-y-0.5 ${copy}`}>
            <p>TO: All Colleagues</p>
            <p>FROM: The Office, Head Office</p>
            <p>SUBJECT: HOUSE PARTY 3.0</p>
            <p className="flex flex-wrap gap-x-8">
              <span>PRIORITY: URGENT</span>
              <span>STATUS: TOP SECRET</span>
            </p>
          </div>

          <div className="my-2">
            <Rule glyph="-" />
          </div>

          <div className={`space-y-1 ${copy}`}>
            <p>DATE: Saturday 5th December 2026</p>
            <p className="flex flex-wrap items-center gap-x-2">
              <span>LOCATION:</span>
              <Redaction className="w-56 max-w-[70%]" />
            </p>
          </div>

          <Section title="ABOUT THE EVENT">
            <div className={`space-y-2 ${copy}`}>
              <p>
                House Party 3.0 is the next instalment from The Office. One
                house in Hyde Park will be taken over and fully transformed
                into The Office for the night. Expect a fat rig built to be
                felt as much as heard, professional lighting, and a line-up of
                local DJs and artists keeping the floor moving from the first
                track to the last. If you&apos;ve been to one of our house
                parties before, you know how it goes. If you haven&apos;t, this
                is the one to start with. The location stays classified until
                16:00 on the day, when it will be released in the community
                chat. No leaks, no early access, no exceptions.
              </p>
              <p>
                Doors open @22:00. First come, first served. Once we hit
                capacity, doors close. Get down early so you don&apos;t miss
                out.
              </p>
            </div>
          </Section>

          <Section title="DRESS CODE">
            <p className={copy}>
              OFFICE ATTIRE IS MANDATORY. Shirts, ties, suits, blazers.
              Business casual is acceptable. Business chaotic is encouraged.
              Employees found in joggers will be sent to HR.
            </p>
          </Section>

          <Signoff />
          <BuyTickets night="house-party-3" soldOut={housePartySoldOut} />
        </FaxPage>
        ) : (
        <FaxPage page="Page 2" id="file-002">
          <div className="mt-2 space-y-1.5">
            <Rule glyph="=" />
            <h1 className="pl-[0.42em] text-center font-mono text-[12px] tracking-[0.42em]">
              THE OFFICE
            </h1>
            <p className="pl-[0.18em] text-center font-mono text-[11px] tracking-[0.18em]">
              *** FILE #002 ***
            </p>
            <Rule glyph="=" />
          </div>

          <div className={`mt-3 space-y-0.5 ${copy}`}>
            <p>TO: All Colleagues</p>
            <p>FROM: The Office, Head Office</p>
            <p>SUBJECT: SERUM AND Y U QT</p>
            <p>PRIORITY: URGENT</p>
          </div>

          <div className="my-2">
            <Rule glyph="-" />
          </div>

          <div className={`space-y-2 ${copy}`}>
            <p className="pl-[0.16em] text-center tracking-[0.16em]">THE OFFICE PRESENTS</p>
            <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
              <Redaction className="w-36 max-w-[40%]" label="Headliner classified" />
              <span>&</span>
              <Redaction className="w-36 max-w-[40%]" label="Headliner classified" />
            </p>
            <div className="space-y-1">
              <p>DATE: Friday 5th March 2027</p>
              <p>VENUE: Beaver Works, Leeds</p>
              <p>DOORS: 22:00 - 05:00</p>
              <p>FINAL ENTRY: 01:00</p>
              <p>AGE: 18+ with valid ID</p>
            </div>
          </div>

          <Section title="RELOCATION NOTICE">
            <p className={copy}>
              Management is pleased to announce that The Office has a new home.
              Beaver Works, Leeds is now official company headquarters, and
              this is the first night to take place under the new roof.
              We&apos;ve gotten bigger. We&apos;ve gotten better. And we&apos;re
              finally delivering the nights Leeds has been craving. Welcome to
              the Office. Your desk is waiting.
            </p>
          </Section>

          <Section title="ABOUT THE EVENT">
            <div className={`space-y-2 ${copy}`}>
              <p>
                A fully immersive rave. Every room dressed, every corner
                themed, every department built to swallow you whole from the
                moment you clock in until the lights come up.{" "}
                <Redaction className="w-16" label="Headliner classified" />
                {" & "}
                <Redaction className="w-20" label="Headliner classified" />{" "}
                headlining, backing them up: 20+ support acts from the best
                local artists and brands in the city. Full running order
                remains confidential until further notice.
              </p>
              <p className="pl-[0.08em] text-center tracking-[0.08em]">
                FOUR ROOMS. FOUR DEPARTMENTS. NO ESCAPE.
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                {rooms.map(([room, genre]) => (
                  <li key={room}>
                    <p className="tracking-[0.14em]">{room}</p>
                    <p>{genre}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          <Section title="DRESS CODE">
            <p className={copy}>
              OFFICE ATTIRE IS MANDATORY. Shirts, ties, suits, blazers.
              Business casual is acceptable. Business chaotic is encouraged.
              Employees found in joggers will be sent to HR.
            </p>
          </Section>

          <Signoff />
          <BuyTickets night="file-002" />
        </FaxPage>
        )}
          </motion.div>
        </AnimatePresence>
        </div>

        <div className="flex h-16 shrink-0 items-center justify-center gap-6 pb-6 md:pb-0">
        <button
          type="button"
          aria-label="Previous page"
          disabled={index === 0}
          onClick={() => go(index - 1)}
          className="flex h-10 w-10 items-center justify-center border border-white/30 transition-colors duration-300 hover:bg-white hover:text-black disabled:pointer-events-none disabled:opacity-25"
        >
          <Chevron direction="up" />
        </button>
        <p className="min-w-12 text-center font-mono text-[11px] tracking-[0.28em]">
          {index + 1} / {pageCount}
        </p>
        <button
          type="button"
          aria-label="Next page"
          disabled={index === pageCount - 1}
          onClick={() => go(index + 1)}
          className="flex h-10 w-10 items-center justify-center border border-white/30 transition-colors duration-300 hover:bg-white hover:text-black disabled:pointer-events-none disabled:opacity-25"
        >
          <Chevron direction="down" />
        </button>
        </div>
        </div>

        <aside className="order-first px-5 pt-28 md:order-none md:flex md:h-full md:min-h-0 md:items-center md:px-8 md:pt-36 md:pb-8 lg:pr-[75px] lg:pl-10">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-lg md:mx-0 md:aspect-auto md:h-full md:max-h-full md:w-full md:max-w-none">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                variants={pageMotion}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  ease: pageEase,
                }}
                className="absolute inset-0"
              >
                {index === 0 ? (
                  <Image
                    src={housePartyPoster.src}
                    alt={housePartyPoster.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, (min-width: 768px) 46vw, 90vw"
                    className="object-contain object-center"
                  />
                ) : (
                  <AnnouncedPoster />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </aside>
      </div>
    </div>
  );
}
