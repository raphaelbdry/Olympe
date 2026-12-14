import { cn } from "cn";

export type Tier = "bronze" | "argent" | "or" | "platine" | "diamant";

export const TIERS: readonly Tier[] = ["bronze", "argent", "or", "platine", "diamant"];

const LABELS: Record<Tier, string> = {
  bronze: "Bronze",
  argent: "Argent",
  or: "Or",
  platine: "Platine",
  diamant: "Diamant",
};

const DOT: Record<Tier, string> = {
  bronze: "bg-tier-bronze",
  argent: "bg-tier-argent",
  or: "bg-tier-or",
  platine: "bg-tier-platine",
  diamant: "bg-tier-diamant",
};

/** Tier shown as text plus a coloured mark: the colour is never the only cue. */
export function TierBadge({ tier, className }: { tier: Tier; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 text-xs font-medium text-card-foreground",
        className,
      )}
    >
      <span aria-hidden className={cn("size-2.5 rotate-45 rounded-[2px]", DOT[tier])} />
      {LABELS[tier]}
    </span>
  );
}

/** Shown instead of a tier until the portfolio has enough history. */
export function UnrankedBadge({ days, required }: { days: number; required: number }) {
  return (
    <span className="nums inline-flex h-6 items-center rounded-full border border-dashed border-border px-2.5 text-xs text-muted-foreground">
      Non classé : {days} / {required} jours
    </span>
  );
}
