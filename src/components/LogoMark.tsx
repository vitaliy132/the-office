import Image from "next/image";

type LogoMarkProps = {
  className?: string;
  priority?: boolean;
  alt?: string;
};

export function LogoMark({
  className = "",
  priority = false,
  alt = "The Office",
}: LogoMarkProps) {
  return (
    <Image
      src="/brand/logo.png"
      alt={alt}
      width={635}
      height={393}
      priority={priority}
      className={`object-contain ${className}`}
    />
  );
}
