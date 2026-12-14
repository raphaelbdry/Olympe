import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import { cn } from "cn";
import { formatPct } from "@/lib/format";

/**
 * A rise or fall shown with colour AND sign AND icon, never colour alone
 * (WCAG 1.4.1). `value` is a ratio: 0.0523 → +5,23 %.
 */
export function Change({ value, className }: { value: number | null; className?: string }) {
  if (value === null || !Number.isFinite(value)) {
    return <span className={cn("nums text-muted-foreground", className)}>—</span>;
  }
  const direction = value > 0 ? "up" : value < 0 ? "down" : "flat";
  const Icon = direction === "up" ? ArrowUpRight : direction === "down" ? ArrowDownRight : Minus;
  const label = direction === "up" ? "hausse" : direction === "down" ? "baisse" : "stable";
  return (
    <span
      className={cn(
        "nums inline-flex items-center gap-0.5 font-medium",
        direction === "up" && "text-gain",
        direction === "down" && "text-loss",
        direction === "flat" && "text-muted-foreground",
        className,
      )}
    >
      <Icon aria-hidden className="size-3.5 shrink-0" />
      <span className="sr-only">{label} </span>
      {formatPct(value, { signed: true })}
    </span>
  );
}
