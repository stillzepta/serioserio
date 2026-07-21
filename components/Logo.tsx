import Image from "next/image";

export default function Logo({
  size = 40,
  className = "",
  variant = "mark",
}: {
  size?: number;
  className?: string;
  variant?: "mark" | "full";
}) {
  return (
    <Image
      src={variant === "mark" ? "/logo-mark.png" : "/logo.png"}
      alt="Serio Social"
      width={size}
      height={size}
      className={`rounded-full ${className}`}
      priority
    />
  );
}
