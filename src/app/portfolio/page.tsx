import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { CornerHeader } from "@/components/CornerHeader";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Guest photos from nights at The Office.",
};

const gap = "12px";

const aspectClass = {
  "2/3": "aspect-[2/3]",
  "3/2": "aspect-[3/2]",
} as const;

function Frame({
  src,
  aspect,
  className = "",
  style,
  priority = false,
  sizes,
}: {
  src: string;
  aspect: keyof typeof aspectClass;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  sizes: string;
}) {
  return (
    <div className={`relative ${aspectClass[aspect]} ${className}`} style={style}>
      <Image
        src={src}
        alt="Guests at The Office"
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover grayscale"
      />
    </div>
  );
}

export default function PortfolioPage() {
  const side = "calc((8 * 100% - 10 * var(--g)) / 25)";
  const wide = "calc(18 / 31 * (100% - var(--g)))";

  return (
    <section className="relative min-h-svh bg-black text-white">
      <CornerHeader currentHref="/portfolio" />
      <div
        className="flex flex-col gap-[var(--g)] px-[var(--g)] pt-20 pb-[var(--g)] md:pt-[10.5rem]"
        style={{ "--g": gap } as CSSProperties}
      >
        <div className="flex items-start gap-[var(--g)]">
          <Frame
            src="/portfolio/LB-THEOFFICE-0397.jpg"
            aspect="2/3"
            className="shrink-0"
            style={{ width: side }}
            priority
            sizes="32vw"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-[var(--g)]">
            <Frame
              src="/portfolio/LB-THEOFFICE-0701.jpg"
              aspect="3/2"
              className="w-full"
              priority
              sizes="36vw"
            />
            <Frame
              src="/portfolio/house-party-2-3.jpeg"
              aspect="3/2"
              className="w-full"
              priority
              sizes="36vw"
            />
          </div>
          <Frame
            src="/portfolio/LB-THEOFFICE-0751.jpg"
            aspect="2/3"
            className="shrink-0"
            style={{ width: side }}
            priority
            sizes="32vw"
          />
        </div>

        <div className="flex items-start gap-[var(--g)]">
          <div
            className="flex shrink-0 flex-col gap-[var(--g)]"
            style={{ width: wide }}
          >
            <Frame
              src="/portfolio/LB-FreedomMillsTheOffice-8678.jpg"
              aspect="3/2"
              className="w-full"
              sizes="58vw"
            />
            <Frame
              src="/portfolio/LB-THEOFFICE-0456.jpg"
              aspect="2/3"
              className="w-full"
              sizes="58vw"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-[var(--g)]">
            <Frame
              src="/portfolio/LB-THEOFFICE-0491.jpg"
              aspect="2/3"
              className="w-full"
              sizes="42vw"
            />
            <Frame
              src="/portfolio/house-party-2-1.jpeg"
              aspect="2/3"
              className="w-full"
              sizes="42vw"
            />
          </div>
        </div>

        <div className="flex items-start gap-[var(--g)]">
          <Frame
            src="/portfolio/LB-THEOFFICE-0518.jpg"
            aspect="2/3"
            className="shrink-0"
            style={{ width: side }}
            sizes="32vw"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-[var(--g)]">
            <Frame
              src="/portfolio/LB-FreedomMillsTheOffice-8400.jpg"
              aspect="3/2"
              className="w-full"
              sizes="36vw"
            />
            <Frame
              src="/portfolio/LB-FreedomMillsTheOffice-8402.jpg"
              aspect="3/2"
              className="w-full"
              sizes="36vw"
            />
          </div>
          <Frame
            src="/portfolio/LB-FreedomMillsTheOffice-8618-2.jpg"
            aspect="2/3"
            className="shrink-0"
            style={{ width: side }}
            sizes="32vw"
          />
        </div>

        <div className="flex items-start gap-[var(--g)]">
          <div
            className="flex shrink-0 flex-col gap-[var(--g)]"
            style={{ width: wide }}
          >
            <Frame
              src="/portfolio/LB-FreedomMillsTheOffice-8887.jpg"
              aspect="3/2"
              className="w-full"
              sizes="58vw"
            />
            <Frame
              src="/portfolio/LB-FreedomMillsTheOffice-8941.jpg"
              aspect="2/3"
              className="w-full"
              sizes="58vw"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-[var(--g)]">
            <Frame
              src="/portfolio/LB-FreedomMillsTheOffice-8978.jpg"
              aspect="2/3"
              className="w-full"
              sizes="42vw"
            />
            <Frame
              src="/portfolio/LB-FreedomMillsTheOffice-9014.jpg"
              aspect="2/3"
              className="w-full"
              sizes="42vw"
            />
          </div>
        </div>

        <div className="flex items-start gap-[var(--g)]">
          <Frame
            src="/portfolio/LB-FreedomMillsTheOffice-9161.jpg"
            aspect="2/3"
            className="min-w-0 flex-1"
            sizes="50vw"
          />
          <Frame
            src="/portfolio/house-party-2-2.jpeg"
            aspect="2/3"
            className="min-w-0 flex-1"
            sizes="50vw"
          />
        </div>
      </div>
    </section>
  );
}
