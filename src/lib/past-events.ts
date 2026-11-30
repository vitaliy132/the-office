export type PastPhoto = {
  src: string;
  tall: boolean;
};

export type PastEvent = {
  id: string;
  title: string;
  poster: string;
  photos: PastPhoto[];
};

export const pastEvents: PastEvent[] = [
  {
    id: "house-party-2",
    title: "House Party 2.0",
    poster: "/events/house-party-2.png",
    photos: [
      { src: "/portfolio/WhatsApp Image 2026-05-14 at 16.42.31.jpeg", tall: false },
      { src: "/portfolio/WhatsApp Image 2026-05-14 at 16.42.34 (1).jpeg", tall: false },
      { src: "/portfolio/WhatsApp Image 2026-05-14 at 16.42.41.jpeg", tall: true },
    ],
  },
  {
    id: "house-party-1",
    title: "House Party 1.0",
    poster: "/events/instagram-3.png",
    photos: [
      { src: "/portfolio/LB-THEOFFICE-0397.jpg", tall: false },
      { src: "/portfolio/LB-THEOFFICE-0456.jpg", tall: false },
      { src: "/portfolio/LB-THEOFFICE-0491.jpg", tall: true },
      { src: "/portfolio/LB-THEOFFICE-0518.jpg", tall: false },
      { src: "/portfolio/LB-THEOFFICE-0701.jpg", tall: false },
      { src: "/portfolio/LB-THEOFFICE-0751.jpg", tall: true },
    ],
  },
  {
    id: "file-001",
    title: "File #001",
    poster: "/events/poster-without-qr.png",
    photos: [
      { src: "/portfolio/LB-FreedomMillsTheOffice-8400.jpg", tall: true },
      { src: "/portfolio/LB-FreedomMillsTheOffice-8402.jpg", tall: false },
      { src: "/portfolio/LB-FreedomMillsTheOffice-8618-2.jpg", tall: false },
      { src: "/portfolio/LB-FreedomMillsTheOffice-8678.jpg", tall: true },
      { src: "/portfolio/LB-FreedomMillsTheOffice-8887.jpg", tall: false },
      { src: "/portfolio/LB-FreedomMillsTheOffice-8941-2.jpg", tall: false },
      { src: "/portfolio/LB-FreedomMillsTheOffice-8941.jpg", tall: true },
      { src: "/portfolio/LB-FreedomMillsTheOffice-8978.jpg", tall: false },
      { src: "/portfolio/LB-FreedomMillsTheOffice-9014.jpg", tall: false },
      { src: "/portfolio/LB-FreedomMillsTheOffice-9161.jpg", tall: true },
    ],
  },
];
