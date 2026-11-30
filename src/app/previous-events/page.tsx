import type { Metadata } from "next";
import { PastEvents } from "@/components/PastEvents";

export const metadata: Metadata = {
  title: "The Office — Previous Events",
  description: "Previous nights from The Office.",
};

export default function PreviousEventsPage() {
  return <PastEvents />;
}
