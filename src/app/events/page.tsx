import type { Metadata } from "next";
import { EventsFeed } from "@/components/EventsFeed";

export const metadata: Metadata = {
  title: "The Office — Upcoming Events",
  description: "Upcoming nights from The Office.",
};

export default function EventsPage() {
  return <EventsFeed />;
}
