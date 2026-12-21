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
          <LogoMark className="h-9 w-9" />
          <span className={cn("font-display text-lg font-bold tracking-tight", light ? "text-white" : "text-ink")}>
            Advolv<span className={light ? "text-brand-300" : "text-brand-600"}> Media</span>
          </span>
        </>
      )}
    </Link>
  );
}
