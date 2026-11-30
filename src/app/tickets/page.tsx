import type { Metadata } from "next";
import { connection } from "next/server";
import { CornerHeader } from "@/components/CornerHeader";
import { TicketForm } from "@/components/TicketForm";
import { countHousePartyTickets } from "@/lib/google-sheet";
import { housePartyTicketLimit, isTicketNightId, ticketNights } from "@/lib/ticket-nights";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Office — Tickets",
  description: "Request tickets for a night from The Office.",
};

export default async function TicketsPage({
  searchParams,
}: {
  searchParams: Promise<{ night?: string | string[] }>;
}) {
  await connection();
  const { night: value } = await searchParams;
  const night = Array.isArray(value) ? value[0] : value;
  const nightId = night && isTicketNightId(night) ? night : null;
  const nightName = nightId ? ticketNights[nightId] : null;
  let soldOut = false;

  if (nightId === "house-party-3") {
    try {
      soldOut = (await countHousePartyTickets()) >= housePartyTicketLimit;
    } catch {
      soldOut = false;
    }
  }

  return (
    <section className="relative min-h-svh bg-black text-white">
      <CornerHeader currentHref="/events" />
      <div
        className="min-h-svh overflow-y-auto px-5 pt-28 pb-16 md:px-0 md:pt-40 md:pb-16 md:pl-[75px]"
        data-lenis-prevent
      >
        <div>
          <p className="font-mono text-[12px] tracking-[0.42em] uppercase">
            {nightName ?? "Ticket request"}
          </p>
          <TicketForm night={nightName} nightId={nightId} soldOut={soldOut} />
        </div>
      </div>
    </section>
  );
}
