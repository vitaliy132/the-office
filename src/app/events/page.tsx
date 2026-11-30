import type { Metadata } from "next";
import { connection } from "next/server";
import { EventsFeed } from "@/components/EventsFeed";
import { countHousePartyTickets } from "@/lib/google-sheet";
import { housePartyTicketLimit } from "@/lib/ticket-nights";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Office — Upcoming Events",
  description: "Upcoming nights from The Office.",
};

export default async function EventsPage() {
  await connection();
  let housePartySoldOut = false;

  try {
    housePartySoldOut = (await countHousePartyTickets()) >= housePartyTicketLimit;
  } catch {
    housePartySoldOut = false;
  }

  return <EventsFeed housePartySoldOut={housePartySoldOut} />;
}
