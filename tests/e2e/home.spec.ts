import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { brand } from "../../src/lib/brand";

test("home shows the provisional name and the demo banner", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(brand.name);
  await expect(page.getByText("Données de démonstration")).toBeVisible();
  await expect(page.getByText("En construction")).toBeVisible();
});

test("site is not indexable", async ({ request }) => {
  const res = await request.get("/");
  expect(res.headers()["x-robots-tag"]).toContain("noindex");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
});

test("home has no serious accessibility violation", async ({ page }) => {
  await page.goto("/");
  const { violations } = await new AxeBuilder({ page }).analyze();
  const blocking = violations.filter((v) => v.impact === "critical" || v.impact === "serious");
  expect(blocking).toEqual([]);
});
