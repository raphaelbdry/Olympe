import { describe, expect, it } from "vitest";
import Decimal from "decimal.js";
import { formatDate, formatEur, formatNumber, formatPct, formatRelativeTime } from "./format";

// fr-FR uses a narrow no-break space (U+202F) for thousands and a no-break
// space (U+00A0) before units; normalise both to plain spaces for readability.
const n = (s: string) => s.replace(/[  ]/g, " ");

describe("formatEur", () => {
  it("formats a decimal amount with two decimals", () => {
    expect(n(formatEur(new Decimal("94995")))).toBe("94 995,00 €");
  });
  it("accepts a string without losing precision", () => {
    expect(n(formatEur("1234567890123.45"))).toBe("1 234 567 890 123,45 €");
  });
  it("rounds half away from zero to the cent", () => {
    expect(n(formatEur("2.405"))).toBe("2,41 €");
  });
  it("shows the sign when asked", () => {
    expect(n(formatEur("400", { signed: true }))).toBe("+400,00 €");
    expect(n(formatEur("-12.5", { signed: true }))).toBe("-12,50 €");
  });
  it("renders null as a dash", () => {
    expect(formatEur(null)).toBe("—");
  });
});

describe("formatPct", () => {
  it("formats a ratio as a percentage", () => {
    expect(n(formatPct(0.0523))).toBe("5,23 %");
  });
  it("is signed on demand, zero stays unsigned", () => {
    expect(n(formatPct(0.089, { signed: true }))).toBe("+8,90 %");
    expect(n(formatPct(-0.1, { signed: true }))).toBe("-10,00 %");
    expect(n(formatPct(0, { signed: true }))).toBe("0,00 %");
  });
  it("honours the number of decimals", () => {
    expect(n(formatPct(0.12345, { decimals: 1 }))).toBe("12,3 %");
  });
  it("renders null and non-finite values as a dash", () => {
    expect(formatPct(null)).toBe("—");
    expect(formatPct(Number.NaN)).toBe("—");
    expect(formatPct(Number.POSITIVE_INFINITY)).toBe("—");
  });
});

describe("formatNumber", () => {
  it("groups thousands and uses a decimal comma", () => {
    expect(n(formatNumber(1833.456, 2))).toBe("1 833,46");
  });
  it("defaults to no decimals", () => {
    expect(n(formatNumber(1500))).toBe("1 500");
  });
  it("renders null as a dash", () => {
    expect(formatNumber(null)).toBe("—");
  });
});

describe("formatDate", () => {
  it("displays a UTC instant in Europe/Paris", () => {
    // 23:30 UTC on 31 Dec is already 1 Jan in Paris (UTC+1).
    expect(formatDate("2026-12-31T23:30:00Z")).toBe("01/01/2027");
  });
  it("has a long style", () => {
    expect(formatDate("2026-04-07T10:00:00Z", "long")).toBe("7 avril 2026");
  });
  it("has a date-time style", () => {
    // Summer time: UTC+2.
    expect(n(formatDate("2026-07-14T08:05:00Z", "datetime"))).toBe("14/07/2026 10:05");
  });
  it("treats a bare trading date as a calendar date, not a UTC instant", () => {
    expect(formatDate("2026-04-07")).toBe("07/04/2026");
  });
});

describe("formatRelativeTime", () => {
  const now = new Date("2026-12-14T12:00:00Z");
  it.each([
    ["2026-12-14T11:59:30Z", "à l’instant"],
    ["2026-12-14T11:55:00Z", "il y a 5 minutes"],
    ["2026-12-14T09:00:00Z", "il y a 3 heures"],
    ["2026-12-13T12:00:00Z", "hier"],
    ["2026-12-09T12:00:00Z", "il y a 5 jours"],
    ["2026-10-14T12:00:00Z", "il y a 2 mois"],
    ["2024-12-14T12:00:00Z", "il y a 2 ans"],
  ])("%s → %s", (date, expected) => {
    expect(formatRelativeTime(date, now)).toBe(expected);
  });
});
