import Decimal from "decimal.js";

/**
 * Display formatting in fr-FR, Europe/Paris (plan, V1 and rule 2.4).
 * Money goes through decimal.js and reaches Intl as a string, never as a
 * binary float. Missing values (null, NaN, Infinity) render as a dash.
 */

const LOCALE = "fr-FR";
const TIME_ZONE = "Europe/Paris";
export const EMPTY = "—";

type DateInput = Date | string;

const eur = (signed: boolean) =>
  new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: signed ? "exceptZero" : "auto",
  });

export function formatEur(
  value: Decimal.Value | null | undefined,
  options: { signed?: boolean } = {},
): string {
  if (value === null || value === undefined) return EMPTY;
  const d = new Decimal(value);
  if (!d.isFinite()) return EMPTY;
  const rounded = d.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toFixed(2);
  return eur(options.signed ?? false).format(rounded as Intl.StringNumericLiteral);
}

export function formatPct(
  ratio: number | null | undefined,
  options: { signed?: boolean; decimals?: number } = {},
): string {
  if (ratio === null || ratio === undefined || !Number.isFinite(ratio)) return EMPTY;
  const decimals = options.decimals ?? 2;
  return new Intl.NumberFormat(LOCALE, {
    style: "percent",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    signDisplay: options.signed ? "exceptZero" : "auto",
  }).format(ratio);
}

export function formatNumber(value: number | null | undefined, decimals = 0): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return EMPTY;
  return new Intl.NumberFormat(LOCALE, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

const dateFormats = {
  short: { day: "2-digit", month: "2-digit", year: "numeric" },
  long: { day: "numeric", month: "long", year: "numeric" },
  datetime: {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  },
} as const satisfies Record<string, Intl.DateTimeFormatOptions>;

export function formatDate(
  value: DateInput,
  style: keyof typeof dateFormats = "short",
): string {
  // A bare 'YYYY-MM-DD' is a trading date (calendar day), not an instant:
  // format it as-is so it never shifts across the Paris offset.
  if (typeof value === "string" && DATE_ONLY.test(value)) {
    return new Intl.DateTimeFormat(LOCALE, { ...dateFormats[style], timeZone: "UTC" }).format(
      new Date(`${value}T12:00:00Z`),
    );
  }
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat(LOCALE, { ...dateFormats[style], timeZone: TIME_ZONE })
    .format(date)
    .replace(" à ", " ");
}

const rtf = new Intl.RelativeTimeFormat(LOCALE, { numeric: "auto" });

const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
  ["year", 365 * 24 * 3600],
  ["month", 30 * 24 * 3600],
  ["day", 24 * 3600],
  ["hour", 3600],
  ["minute", 60],
];

export function formatRelativeTime(value: DateInput, now: Date = new Date()): string {
  const date = typeof value === "string" ? new Date(value) : value;
  const seconds = Math.round((date.getTime() - now.getTime()) / 1000);
  if (Math.abs(seconds) < 60) return "à l’instant";
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.trunc(seconds / size), unit);
  }
  return "à l’instant";
}
