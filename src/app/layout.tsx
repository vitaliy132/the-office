import type { Metadata } from "next";
import localFont from "next/font/local";
import { Providers } from "@/components/Providers";
import "./globals.css";

const neueMontreal = localFont({
  src: [
    {
      path: "../fonts/ppneuemontreal-book.otf",
      weight: "375",
      style: "normal",
    },
    {
      path: "../fonts/ppneuemontreal-medium.otf",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-neue-montreal",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Office",
    template: "The Office — %s",
  },
  description: "The Office — music, events, and culture.",
  icons: {
    icon: [
      {
        url: "/brand/icon-light.png",
        type: "image/png",
        sizes: "512x512",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/brand/icon-dark.png",
        type: "image/png",
        sizes: "512x512",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${neueMontreal.variable} ${neueMontreal.className} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col text-black">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
