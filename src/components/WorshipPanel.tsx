"use client";

import type { ReactNode } from "react";
import { CornerHeader, cornerListStyle } from "@/components/CornerHeader";

export function WorshipPanel({
  currentHref,
  children,
}: {
  currentHref: string;
  children: ReactNode;
}) {
  return (
    <div className="relative min-h-svh bg-black text-white">
      <CornerHeader currentHref={currentHref} />
      <div
        className="fixed top-28 right-5 bottom-5 left-5 z-10 overflow-y-auto md:top-auto md:right-[75px] md:bottom-[75px] md:left-auto md:max-h-[calc(100svh-var(--corner-max-md))] md:min-w-[55%]"
        style={cornerListStyle()}
      >
        {children}
      </div>
    </div>
  );
}
