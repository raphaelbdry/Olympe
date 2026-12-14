import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const variants = ["editorial", "terminal", "fintech"] as const;

for (const v of variants) {
  test.describe(`styleguide ${v}`, () => {
    test("has no serious accessibility violation", async ({ page }) => {
      await page.goto(`/styleguide/${v}`);
      const { violations } = await new AxeBuilder({ page }).analyze();
      const blocking = violations
        .filter((x) => x.impact === "critical" || x.impact === "serious")
        .map((x) => `${x.id}: ${x.nodes.map((n) => n.target.join(" ")).join(", ")}`);
      expect(blocking).toEqual([]);
    });

    test("does not scroll horizontally on a phone", async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 800 });
      await page.goto(`/styleguide/${v}`);
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width).toBeLessThanOrEqual(375);
    });

    test("opens a themed dialog", async ({ page }) => {
      await page.goto(`/styleguide/${v}`);
      await page.getByRole("button", { name: "Confirmer l’ordre" }).click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await expect(page.locator("body")).toHaveClass(new RegExp(`variant-${v}`));
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
    });
  });
}
