export type GateNight = {
  id: string;
  title: string;
  date: string;
  venue: string;
  city: string;
  href: string;
  action: string;
  coverVenue?: boolean;
};

export const gateNights: GateNight[] = [
  {
    id: "house-party-3",
    title: "House Party 3.0",
    date: "05/12/2026",
    venue: "Hyde Park",
    city: "Leeds",
    href: "/events",
    action: "Get Tickets",
  },
  {
    id: "file-002",
    title: "File #002",
    date: "05/03/2027",
    venue: "Beaverworks",
    city: "Leeds",
    href: "/events?page=2",
    action: "Coming soon",
    coverVenue: true,
  },
];
