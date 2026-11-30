"use server";

import { appendTicketEntry, parseTicketEntry } from "@/lib/google-doc";
import {
  appendTicketRow,
  countHousePartyRows,
  readTicketSheet,
  telephoneAlreadyUsed,
} from "@/lib/google-sheet";
import { housePartyTicketLimit, ticketNights } from "@/lib/ticket-nights";

export async function submitTicket(formData: FormData) {
  const entry = parseTicketEntry(formData);
  if (!entry) return { ok: false as const };

  const submittedAt = new Date();

  try {
    const sheet = await readTicketSheet();

    if (entry.night === ticketNights["house-party-3"]) {
      const taken = countHousePartyRows(sheet.rows);
      if (taken >= housePartyTicketLimit) {
        return { ok: false as const, soldOut: true as const };
      }
    }

    if (telephoneAlreadyUsed(sheet.rows, entry.telephone)) {
      return { ok: false as const, duplicate: true as const };
    }

    await appendTicketRow(entry, submittedAt, sheet);
    await appendTicketEntry(entry, submittedAt);
  } catch {
    return { ok: false as const };
  }

  return { ok: true as const };
}
