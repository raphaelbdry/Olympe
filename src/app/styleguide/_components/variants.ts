export type Variant = "editorial" | "terminal" | "fintech";

export const VARIANTS: Record<Variant, { number: number; name: string; description: string; bodyClass: string }> = {
  editorial: {
    number: 1,
    name: "Clair et éditorial",
    description:
      "Un journal financier : fond papier, encre bleu nuit, titres en serif (Source Serif), texte en Inter. Pour la lecture longue des fils et des thèses.",
    bodyClass: "variant-editorial",
  },
  terminal: {
    number: 2,
    name: "Sombre et dense",
    description:
      "Un terminal de marché : fond sombre, accent ambre, titres et chiffres en chasse fixe (JetBrains Mono), coins presque droits. Pour suivre beaucoup de chiffres d’un coup d’œil.",
    bodyClass: "variant-terminal dark",
  },
  fintech: {
    number: 3,
    name: "Neutre fintech moderne",
    description:
      "Une application financière actuelle : blanc, indigo, Inter partout, coins arrondis. Sobre, accessible, familière.",
    bodyClass: "variant-fintech",
  },
};
