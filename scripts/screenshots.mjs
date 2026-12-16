import { chromium } from "@playwright/test";
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
const output = "docs/screenshots";
await mkdir(output, { recursive: true });
const base = process.env.BASE_URL || "http://127.0.0.1:3033";
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL || undefined,
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const save = async (name) => {
    const capture = await page.screenshot({ fullPage: true });
    await sharp(capture)
      .webp({ quality: 91 })
      .toFile(output + "/" + name + ".webp");
  };
  await page.goto(base, { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Skip intro" }).waitFor();
  await page.waitForTimeout(220);
  await save("boot");
  await page.locator(".boot").waitFor({ state: "hidden" });
  await page.evaluate(() => document.fonts.ready);
  await save("home");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [url, name, width, height, part] of [
    ["/", "home-mobile", 390, 844],
    ["/", "home-tablet", 820, 1180],
    ["/loadout", "loadout", 1440, 900],
    ["/loadout", "wrist", 390, 844, "Wrist device"],
    ["/loadout", "rear", 1440, 900, "Rear loadout"],
    ["/projects", "projects", 1440, 900],
    ["/projects/semaphore", "case-study", 1366, 910],
    ["/service-record", "service-record", 1440, 900],
    ["/mission-log", "mission-log", 1366, 910],
    ["/systems", "systems", 1366, 910],
    ["/contact", "contact", 1366, 910],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(base + url);
    await page.evaluate(() => document.fonts.ready);
    if (part)
      await page
        .getByRole("group", { name: "Equipment regions" })
        .getByRole("button", { name: new RegExp(part) })
        .click();
    await page.waitForTimeout(370);
    await save(name);
  }
} finally {
  await browser.close();
}
