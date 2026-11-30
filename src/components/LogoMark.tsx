import Image from "next/image";

type LogoMarkProps = {
  size?: "hero" | "custom";
  className?: string;
  priority?: boolean;
  alt?: string;
};

const intrinsic = { width: 635, height: 393 };

const sizes = {
  hero: {
    className: "w-[min(78vw,520px)]",
    style: { height: "auto" },
    ...intrinsic,
  },
  custom: { className: "", style: undefined, ...intrinsic },
};

export function LogoMark({
  size = "custom",
  className = "",
  priority = false,
  alt = "The Office",
}: LogoMarkProps) {
  const dims = sizes[size];

  return (
    <Image
      src="/brand/logo.png"
      alt={alt}
      width={dims.width}
      height={dims.height}
      priority={priority}
      style={dims.style}
      className={`object-contain ${dims.className} ${className}`}
    />
  );
}
