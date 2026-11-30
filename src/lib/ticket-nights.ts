export const ticketNights = {
  "house-party-3": "House Party 3.0",
  "file-002": "File #002",
} as const;

export const housePartyTicketLimit = 400;

export type TicketNightId = keyof typeof ticketNights;

export function isTicketNightId(value: string): value is TicketNightId {
  return value in ticketNights;
}
