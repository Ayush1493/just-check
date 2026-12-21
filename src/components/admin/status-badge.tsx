import { cn } from "@/lib/utils";

export const statusStyles: Record<string, string> = {
  new: "bg-brand-100 text-brand-800",
  contacted: "bg-sky-100 text-sky-800",
  qualified: "bg-amber-100 text-amber-800",
  won: "bg-emerald-100 text-emerald-800",
  lost: "bg-slate-200 text-slate-700",
  spam: "bg-red-100 text-red-700",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize", statusStyles[status] ?? statusStyles.new, className)}>
      {status}
    </span>
  );
}
