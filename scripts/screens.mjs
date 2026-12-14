// Captures each page at 375, 768 and 1280 px into docs/screens/<step>/.
// Usage: pnpm screens [step]   (default step: V0). Expects the site on $BASE_URL
// (default http://localhost:3000): run `pnpm dev` or `pnpm start` first.
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const step = process.argv[2] ?? "V0";
const base = process.env.BASE_URL ?? "http://localhost:3000";
// Every page built so far; add new routes here at each step.
const pages = [
  { name: "accueil", path: "/" },
  { name: "styleguide", path: "/styleguide" },
  { name: "styleguide-1-editorial", path: "/styleguide/editorial" },
  { name: "styleguide-2-terminal", path: "/styleguide/terminal" },
  { name: "styleguide-3-fintech", path: "/styleguide/fintech" },
];
const widths = [375, 768, 1280];

const outDir = new URL(`../docs/screens/${step}/`, import.meta.url);
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
for (const width of widths) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  for (const p of pages) {
    await page.goto(base + p.path, { waitUntil: "networkidle" });
    const file = fileURLToPath(new URL(`${p.name}-${width}.png`, outDir));
    await page.screenshot({ path: file, fullPage: true });
    console.log(`docs/screens/${step}/${p.name}-${width}.png`);
  }
  await ctx.close();
}
await browser.close();
