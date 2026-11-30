import type { Metadata } from "next";
import { CornerHeader } from "@/components/CornerHeader";
import { TicketForm } from "@/components/TicketForm";
import { isTicketNightId, ticketNights } from "@/lib/ticket-nights";

export const metadata: Metadata = {
  title: "The Office — Tickets",
  description: "Request tickets for a night from The Office.",
};

export default async function TicketsPage({
  searchParams,
}: {
  searchParams: Promise<{ night?: string | string[] }>;
}) {
  const { night: value } = await searchParams;
  const night = Array.isArray(value) ? value[0] : value;
  const nightId = night && isTicketNightId(night) ? night : null;
  const nightName = nightId ? ticketNights[nightId] : null;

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
          <TicketForm night={nightName} nightId={nightId} />
        </div>
      </div>
    </section>
  );
}
