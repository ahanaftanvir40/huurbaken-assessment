import Image from "next/image";

type Props = {
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
};

export function Logo({ tone = "dark", className = "", priority = false }: Props) {
  return (
    <Image
      src={tone === "light" ? "/brand/logo-light.svg" : "/brand/logo.svg"}
      alt="Huurbaken"
      width={319}
      height={64}
      unoptimized
      priority={priority}
      className={`h-9 w-auto sm:h-10 ${className}`}
    />
  );
}
