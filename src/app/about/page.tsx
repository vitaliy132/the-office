import type { Metadata } from "next";
import Image from "next/image";
import { CornerHeader } from "@/components/CornerHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Leeds-born DJ collective and events company. Intimate, high-energy nights from The Office.",
};

export default function AboutPage() {
  return (
    <section className="relative min-h-svh bg-black text-white sm:h-svh sm:overflow-hidden">
      <CornerHeader currentHref="/about" />
      <div className="grid min-h-svh sm:h-full sm:grid-cols-2">
        <div className="relative min-h-[42vh] sm:min-h-0">
          <Image
            src="/portfolio/LB-FreedomMillsTheOffice-8467.jpg"
            alt="DJs at The Office, Freedom Mills, Leeds"
            fill
            priority
            sizes="(min-width: 640px) 50vw, 100vw"
            className="object-cover object-[center_30%] grayscale"
          />
        </div>

        <div className="flex flex-col sm:h-full sm:min-h-0 sm:pt-28 lg:pt-36">
          <div
            className="overflow-y-auto overscroll-contain px-5 py-8 sm:min-h-0 sm:flex-1 sm:px-8 sm:py-0 sm:pb-10 lg:px-12"
            data-lenis-prevent
          >
          <p className="max-w-[16em] text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.05] tracking-[-0.03em] uppercase">
            Leeds-born DJ collective and events company
          </p>
          <div className="mt-8 max-w-[36rem] space-y-4 text-sm leading-relaxed">
            <p>
              What started as a simple idea to support grassroots music, and
              create meaningful opportunities for emerging artists, has now grown
              into a collective passionate about community, creativity, and
              connection.
            </p>
            <p>
              At The Office we host intimate, high-energy events that bring people
              together through sound, atmosphere, and shared experience.
            </p>
            <p>
              Our nights are carefully curated to appeal to both long-time fans of
              the genres we promote and those discovering them for the first time.
              Alongside our own events, we collaborate with other collectives,
              brands, and creatives to strengthen the local scene and give artists
              a platform to grow.
            </p>
            <p>
              At the heart of The Office is our ethos: inclusivity, community, and
              creativity. We strive to create safe, welcoming spaces where everyone
              - artists, audience, and staff - feels represented and valued.
            </p>
            <p>
              From working with local designers and small businesses on our
              branding to partnering with Leeds-based photographers and
              videographers, we make sure our work reflects and uplifts the
              community around us.
            </p>
            <p>
              Our goal is simple: to support artists, celebrate culture, and make
              every Office event an unforgettable experience. One that leaves
              people feeling part of something bigger.
            </p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
