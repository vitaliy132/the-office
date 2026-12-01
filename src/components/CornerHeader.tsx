"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { LogoMark } from "@/components/LogoMark";
import { navLinks } from "@/lib/nav";

const menuRow = 24;
const menuGap = 24;
const textTags = new Set([
  "P",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "LI",
  "SPAN",
  "A",
  "BUTTON",
  "LABEL",
  "LEGEND",
  "INPUT",
  "TEXTAREA",
  "SELECT",
  "FORM",
]);

function textCoversLogo(logo: HTMLElement) {
  const rect = logo.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;

  const xs = [rect.left + 8, rect.left + rect.width / 2, rect.right - 8];
  const ys = [rect.top + 6, rect.top + rect.height / 2, rect.bottom - 6];
  const points = xs.flatMap((x) => ys.map((y) => [x, y]));

  return points.some(([x, y]) => {
    if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) {
      return false;
    }

    for (const node of document.elementsFromPoint(x, y)) {
      if (!(node instanceof Element)) continue;
      if (node === logo || logo.contains(node) || node.contains(logo)) continue;
      if (node.closest("[data-corner-ui]")) continue;

      const tag = node.tagName;
      if (!textTags.has(tag)) return false;
      if (
        tag === "P" ||
        tag.startsWith("H") ||
        tag === "LABEL" ||
        tag === "LEGEND" ||
        tag === "FORM" ||
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT"
      ) {
        return true;
      }
      if (node.querySelector("img, picture, video")) {
        const ownText = Array.from(node.childNodes).some(
          (child) => child.nodeType === Node.TEXT_NODE && child.textContent?.trim(),
        );
        return ownText;
      }
      return Boolean(node.textContent?.trim() || node.getAttribute("aria-label"));
    }

    return false;
  });
}

export const cornerListClass =
  "overflow-y-auto max-h-[calc(100svh-var(--corner-max))] md:max-h-[calc(100svh-var(--corner-max-md))]";

export function cornerListStyle(): CSSProperties {
  const block = menuRow + menuGap;
  return {
    "--corner-max": `${20 + 20 + block}px`,
    "--corner-max-md": `${75 + 75 + block}px`,
  } as CSSProperties;
}

export function CornerHeader({ currentHref }: { currentHref: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoCovered, setLogoCovered] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const currentLink = navLinks.find((link) => link.href === currentHref);
  const otherLinks = navLinks.filter((link) => link.href !== currentHref);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;

    const check = () => {
      frame = 0;
      const logo = logoRef.current;
      if (!logo || menuOpen) {
        setLogoCovered(false);
        return;
      }
      const covered = textCoversLogo(logo);
      setLogoCovered((current) => (current === covered ? current : covered));
    };

    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(check);
    };

    document.addEventListener("scroll", schedule, true);
    window.addEventListener("scroll", schedule, true);
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", schedule, true);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
    };
  }, [menuOpen]);

  return (
    <>
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[25] bg-black transition-opacity duration-[400ms] ease-linear motion-reduce:transition-none ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <Link
        ref={logoRef}
        href="/"
        aria-label="The Office"
        aria-hidden={logoCovered}
        tabIndex={logoCovered ? -1 : undefined}
        data-corner-ui=""
        className={`fixed top-5 left-5 z-30 transition-opacity duration-300 ease-linear motion-reduce:transition-none md:top-[75px] md:left-[75px] ${
          logoCovered ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <LogoMark
          priority
          alt=""
          className="h-12 w-auto md:h-[80px]"
        />
      </Link>

      <div
        ref={menuRef}
        data-corner-ui=""
        className="fixed top-5 right-5 z-30 md:top-[75px] md:right-[75px]"
      >
        <div className="flex items-start justify-end gap-5">
          <div className="text-right font-sans text-[12px] leading-6 uppercase md:text-[14px]">
            {currentLink ? (
              <Link
                href={currentLink.href}
                aria-current="page"
                className="block whitespace-nowrap"
              >
                {currentLink.label}
              </Link>
            ) : null}
            <ul className="max-h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain md:max-h-[calc(100svh-123px)]">
              {otherLinks.map((link) => (
                <li
                  key={link.href}
                  inert={menuOpen ? undefined : true}
                  className={`grid transition-[grid-template-rows] duration-[400ms] ease-[cubic-bezier(0.45,0,0.55,1)] motion-reduce:transition-none ${
                    menuOpen ? "grid-rows-[1fr]" : "pointer-events-none grid-rows-[0fr]"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <Link
                      href={link.href}
                      tabIndex={menuOpen ? 0 : -1}
                      className="whitespace-nowrap opacity-100 transition-opacity duration-300 ease-linear hover:opacity-100 focus-visible:opacity-100 max-md:flex max-md:min-h-11 max-md:items-center max-md:justify-end md:block [@media(hover:hover)]:opacity-20"
                    >
                      {link.label}
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="relative mt-[-10px] mr-[-7px] h-11 w-11 shrink-0"
          >
            <span className="absolute top-[13px] right-[7px] h-[18px] w-[30px]">
            <span
              className={`absolute right-0 h-0.5 bg-white transition-all duration-500 ease-in-out motion-reduce:transition-none ${
                menuOpen
                  ? "top-1/2 w-full -translate-y-1/2 rotate-45"
                  : "top-0 w-full"
              }`}
            />
            <span
              className={`absolute top-1/2 right-0 h-0.5 -translate-y-1/2 bg-white transition-all duration-500 ease-in-out motion-reduce:transition-none ${
                menuOpen ? "w-0 opacity-0" : "w-4/5 opacity-100"
              }`}
            />
            <span
              className={`absolute right-0 h-0.5 bg-white transition-all duration-500 ease-in-out motion-reduce:transition-none ${
                menuOpen
                  ? "top-1/2 w-full -translate-y-1/2 -rotate-45"
                  : "top-4 w-3/5"
              }`}
            />
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
