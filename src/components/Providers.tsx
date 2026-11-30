"use client";

import { PageTransition } from "@/components/PageTransition";
import { SmoothScroll } from "@/lib/lenis";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll>
      <PageTransition>{children}</PageTransition>
    </SmoothScroll>
  );
}
