"use server";

import { appendTicketEntry, parseTicketEntry } from "@/lib/google-doc";

export async function submitTicket(formData: FormData) {
  const entry = parseTicketEntry(formData);
  if (!entry) return { ok: false as const };

  try {
    await appendTicketEntry(entry);
  } catch {
    return { ok: false as const };
  }

  return { ok: true as const };
}
