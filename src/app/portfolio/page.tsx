import Image from "next/image";
import { CornerHeader } from "@/components/CornerHeader";

const guests = [
  {
    src: "/portfolio/LB-THEOFFICE-0397.jpg",
    aspect: "aspect-[3/4]",
    phone: "w-[58%]",
    desk: "md:top-[14%] md:left-[5%] md:w-[22%]",
  },
  {
    src: "/portfolio/LB-THEOFFICE-0751.jpg",
    aspect: "aspect-[4/5]",
    phone: "ml-auto w-[86%]",
    desk: "md:top-[12%] md:left-[54%] md:w-[34%]",
  },
  {
    src: "/portfolio/LB-THEOFFICE-0701.jpg",
    aspect: "aspect-[4/3]",
    phone: "w-[72%]",
    desk: "md:top-[27%] md:left-[15%] md:z-10 md:w-[26%]",
  },
  {
    src: "/portfolio/LB-THEOFFICE-0456.jpg",
    aspect: "aspect-[4/3]",
    phone: "w-[92%]",
    desk: "md:top-[32.5%] md:left-[46%] md:z-10 md:w-[28%]",
  },
  {
    src: "/portfolio/house-party-2-3.jpeg",
    aspect: "aspect-[4/3]",
    phone: "ml-auto w-[68%]",
    desk: "md:top-[48%] md:left-[6%] md:w-[30%]",
  },
  {
    src: "/portfolio/LB-THEOFFICE-0491.jpg",
    aspect: "aspect-[3/4]",
    phone: "w-[50%]",
    desk: "md:top-[50%] md:left-[64%] md:w-[20%]",
  },
  {
    src: "/portfolio/house-party-2-1.jpeg",
    aspect: "aspect-[5/4]",
    phone: "ml-[18%] w-[70%]",
    desk: "md:top-[68%] md:left-[18%] md:w-[24%]",
  },
  {
    src: "/portfolio/LB-FreedomMillsTheOffice-8678.jpg",
    aspect: "aspect-[3/2]",
    phone: "ml-auto w-[88%]",
    desk: "md:top-[82%] md:left-[42%] md:w-[34%]",
  },
];

export default function PortfolioPage() {
  return (
    <section className="relative min-h-svh bg-black text-white">
      <CornerHeader currentHref="/portfolio" />
      <ul className="relative flex flex-col gap-10 px-5 pt-24 pb-16 md:block md:h-[185vw] md:px-0 md:pt-0 md:pb-0">
        {guests.map((photo, index) => (
          <li
            key={photo.src}
            className={`relative md:absolute md:ml-0 ${photo.phone} ${photo.desk}`}
          >
            <div className={`relative ${photo.aspect}`}>
              <Image
                src={photo.src}
                alt="Guests at The Office"
                fill
                priority={index < 2}
                sizes="(min-width: 768px) 34vw, 92vw"
                className="object-cover"
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
