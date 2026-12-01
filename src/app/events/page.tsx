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

export default async function EventsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  await connection();
  const { page } = await searchParams;
  const requested = Array.isArray(page) ? page[0] : page;
  const initialPage = requested === "2" ? 1 : 0;
  let housePartySoldOut = false;

  try {
    housePartySoldOut = (await countHousePartyTickets()) >= housePartyTicketLimit;
  } catch {
    housePartySoldOut = false;
  }

  return (
    <EventsFeed
      key={initialPage}
      housePartySoldOut={housePartySoldOut}
      initialPage={initialPage}
    />
  );
}
