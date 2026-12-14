/**
 * Single source of truth for the product name (plan, rule 2.13).
 * Change it here and it changes everywhere.
 */
export const brand = {
  name: "Corbeille",
  tagline: "La communauté francophone des investisseurs particuliers",
  /** Shown until the owner picks a final name. */
  isProvisional: true,
} as const;
