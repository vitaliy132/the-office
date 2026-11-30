export type EventItem = {
  id: string;
  title: string;
  date: string;
  venue: string;
  city: string;
  announce?: boolean;
};

export const upcomingEvents: EventItem[] = [
  {
    id: "announce",
    title: "To be announced...",
    date: "Soon",
    venue: "The Office",
    city: "Leeds",
    announce: true,
  },
  {
    id: "house-party-2",
    title: "House Party 2.0",
    date: "07/02/2026",
    venue: "Hyde Park",
    city: "Leeds",
  },
  {
    id: "file-001",
    title: "The Office House party",
    date: "15/11/2025",
    venue: "Hyde Park",
    city: "Leeds",
  },
  {
    id: "file-001-250925",
    title: "File #001",
    date: "25/09/25",
    venue: "Freedom Mills",
    city: "Leeds",
  },
];
