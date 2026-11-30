import type { Metadata } from "next";
import { CornerHeader } from "@/components/CornerHeader";

export const metadata: Metadata = {
  title: "The Office — Previous Events",
  description: "Previous nights from The Office.",
};

export default function PreviousEventsPage() {
  return (
    <div className="min-h-svh bg-black text-white">
      <CornerHeader currentHref="/previous-events" />
    </div>
  );
}
