import type { Metadata } from "next";
import { CornerPanel } from "@/components/CornerPanel";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email, Instagram, and WhatsApp for The Office.",
};

export default function ContactPage() {
  return (
    <CornerPanel currentHref="/contact">
      <div className="px-[10px] pb-2 text-[10px] leading-[1.6]">
        <p>
          <a
            href="mailto:info@theofficesoundz.com"
            className="text-[14px] leading-none uppercase max-md:inline-flex max-md:min-h-11 max-md:items-center"
          >
            info@theofficesoundz.com
          </a>
        </p>
        <p className="mt-4 text-[14px] leading-none uppercase">Leeds</p>
        <p className="mt-4">
          <a
            href="https://www.instagram.com/theofficesoundz/"
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase hover:opacity-60 max-md:inline-flex max-md:min-h-11 max-md:items-center"
          >
            Instagram
          </a>
        </p>
        <p className="mt-2">
          <a
            href="https://chat.whatsapp.com/J10JggUuroq3DJrfS6hxgT?mode=gi_t"
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase hover:opacity-60 max-md:inline-flex max-md:min-h-11 max-md:items-center"
          >
            WhatsApp
          </a>
        </p>
      </div>
    </CornerPanel>
  );
}
