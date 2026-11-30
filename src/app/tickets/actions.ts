"use server";

import { appendTicketEntry, parseTicketEntry } from "@/lib/google-doc";
import { appendTicketRow } from "@/lib/google-sheet";

export async function submitTicket(formData: FormData) {
  const entry = parseTicketEntry(formData);
  if (!entry) return { ok: false as const };

  const submittedAt = new Date();

  try {
    await appendTicketRow(entry, submittedAt);
    await appendTicketEntry(entry, submittedAt);
  } catch {
    return { ok: false as const };
  }

  return { ok: true as const };
}
