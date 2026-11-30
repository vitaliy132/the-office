"use server";

import { isValidEmail } from "@/lib/email";
import { appendTicketEntry, parseTicketEntry } from "@/lib/google-doc";
import {
  appendTicketRow,
  countHousePartyRows,
  readTicketSheet,
  telephoneAlreadyUsed,
} from "@/lib/google-sheet";
import { housePartyTicketLimit, ticketNights } from "@/lib/ticket-nights";

export async function submitTicket(formData: FormData) {
  const email = formData.get("email");
  if (typeof email === "string" && email.trim() && !isValidEmail(email.trim())) {
    return { ok: false as const, invalidEmail: true as const };
  }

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
