import { WorshipPanel } from "@/components/WorshipPanel";

export default function ContactPage() {
  return (
    <WorshipPanel currentHref="/contact">
      <div className="px-[10px] pb-2 text-[10px] leading-[1.6]">
        <p>
          <a
            href="mailto:info@theofficesoundz.com"
            className="text-[14px] leading-none uppercase"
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
            className="uppercase hover:opacity-60"
          >
            Instagram
          </a>
        </p>
        <p className="mt-2">
          <a
            href="https://chat.whatsapp.com/J10JggUuroq3DJrfS6hxgT?mode=gi_t"
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase hover:opacity-60"
          >
            WhatsApp
          </a>
        </p>
      </div>
    </WorshipPanel>
  );
}
