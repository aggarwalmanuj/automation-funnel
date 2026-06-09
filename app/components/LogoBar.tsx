import Image, { type StaticImageData } from "next/image";
import microsoft from "@/public/logos/microsoft.png";
import ibm from "@/public/logos/ibm.png";
import tmobile from "@/public/logos/tmobile.png";
import pearson from "@/public/logos/pearson.png";
import un from "@/public/logos/un.png";

const LOGOS: { src: StaticImageData; alt: string; h: string }[] = [
  { src: microsoft, alt: "Microsoft", h: "h-6" },
  { src: ibm, alt: "IBM", h: "h-6" },
  { src: tmobile, alt: "T-Mobile", h: "h-6" },
  { src: pearson, alt: "Pearson", h: "h-6" },
  { src: un, alt: "United Nations", h: "h-9" },
];

export function LogoBar() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-14">
      {LOGOS.map((logo) => (
        <li key={logo.alt} className="flex items-center">
          <Image
            src={logo.src}
            alt={logo.alt}
            sizes="160px"
            className={`logo-mark ${logo.h}`}
          />
        </li>
      ))}
    </ul>
  );
}
