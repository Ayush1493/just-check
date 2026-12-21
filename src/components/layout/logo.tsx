import Link from "next/link";
import Image from "next/image";
import { LogoMark } from "../icons";
import { cn } from "@/lib/utils";

export function Logo({ logoUrl, name, light, className }: { logoUrl?: string; name: string; light?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("flex shrink-0 items-center gap-2.5", className)} aria-label={`${name}: home`}>
      {logoUrl ? (
        <Image src={logoUrl} alt={name} width={160} height={40} className="h-9 w-auto object-contain" priority />
      ) : (
        <>
          <LogoMark light={light} className="h-10 w-10" />
          <span className={cn("text-[1.45rem] font-bold leading-none tracking-[-0.02em]", light ? "text-white" : "text-[#33264f]")}>Advolv</span>
        </>
      )}
    </Link>
  );
}
