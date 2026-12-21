import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  as: Tag = "h2",
  light = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2";
  light?: boolean;
}) {
  return (
    <div data-reveal className={cn("max-w-4xl", align === "center" ? "mx-auto text-center" : "text-left", className)}>
      {eyebrow && <span className={cn("eyebrow", light && "text-brand-300")}>{eyebrow}</span>}
      <Tag className={cn("display-md mt-5", light && "text-white")}>{title}</Tag>
      {description && (
        <p
          className={cn(
            "mt-6 max-w-2xl text-base leading-relaxed sm:text-lg",
            align === "center" && "mx-auto",
            light ? "text-white/60" : "text-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
