import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { projects } from "../../src/data/projects";
const routes = [
  "/",
  "/loadout",
  "/systems",
  "/projects",
  "/projects/semaphore",
  "/service-record",
  "/mission-log",
  "/contact",
];
test("menu navigation and accessible downloadable resume", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Jeremiah Sosa/i,
  );
  await expect(page.getByRole("button", { name: "Sound off" })).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download résumé" }).click();
  expect((await download).suggestedFilename()).toBe("jeremiah-sosa.pdf");
  const menu = page.getByRole("navigation", { name: "Main menu" });
  await menu.getByRole("link").first().focus();
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects$/);
  await page.keyboard.press("Escape");
  await expect(page).toHaveURL(/\/$/);
});
test("boot can be skipped and Lite setting persists", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect(page.locator(".boot")).toHaveCount(0);
  await page.reload();
  await page.waitForTimeout(350);
  await expect(page.locator(".boot")).toHaveCount(0);
  await page.getByLabel("Interface settings", { exact: true }).first().click();
  await page.getByRole("button", { name: /Lite mode/ }).click();
  await page.getByRole("button", { name: "Close settings" }).click();
  await page.reload();
  await expect(page.locator("[data-lite=true]")).toBeVisible();
});
test("all regions, direct switching, rear pose and overview reset", async ({
  page,
}) => {
  await page.goto("/loadout");
  await page.getByRole("button", { name: "Inspect Helmet" }).click();
  const controls = page
    .getByRole("group", { name: "Equipment regions" })
    .getByRole("button");
  await expect(controls).toHaveCount(8);
  for (let i = 0; i < 8; i++) {
    const button = controls.nth(i);
    await button.click();
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".spec a")).toBeVisible();
    if (i === 4 || i === 6)
      await expect(
        page.locator('.camera img[style*="opacity: 1"]'),
      ).toHaveAttribute(
        "src",
        i === 4 ? "/images/wrist.webp" : "/images/rear.webp",
      );
  }
  await page.keyboard.press("Escape");
  await expect(page.getByText("Start inspection")).toBeVisible();
  await page
    .getByRole("button", { name: /Rear loadout Specializations/i })
    .click();
  await page.getByRole("button", { name: "Overview" }).click();
  await expect(page.locator(".pin")).toHaveCount(8);
});
test("each operation opens a valid case study", async ({ page }) => {
  for (const [i, p] of projects.entries()) {
    await page.goto("/projects");
    await page
      .getByRole("group", { name: "Select project" })
      .getByRole("button")
      .nth(i)
      .click();
    await expect(page.locator(".briefing h2").first()).toHaveText(p.name);
    await page.getByRole("link", { name: "Case study" }).click();
    await expect(page).toHaveURL(new RegExp("/projects/" + p.slug + "$"));
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(p.name);
    await expect(page.locator('.study .product img:not([alt=""])')).toHaveCount(
      p.slug === "movewise" ? 0 : 1,
    );
    if (p.slug !== "movewise")
      await expect
        .poll(() =>
          page
            .locator(".study .product img")
            .evaluate((el) => (el as HTMLImageElement).naturalWidth),
        )
        .toBeGreaterThan(0);
  }
  expect((await page.goto("/projects/missing-record"))?.status()).toBe(404);
});
test("mobile navigation, system selection and mission filters", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByLabel("Navigation menu").click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /systems/i })
    .click();
  await page.getByRole("button", { name: "AI & ML" }).click();
  await expect(page.getByText("TensorFlow")).toBeVisible();
  await page.getByLabel("Navigation menu").click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: /mission log/i })
    .click();
  for (const state of ["Active", "Completed", "Long-term"]) {
    await page.getByRole("button", { name: new RegExp(state) }).click();
    await expect(page.locator(".log li").first()).toBeVisible();
    await expect(
      page.locator('.log li:not([data-state="' + state + '"])'),
    ).toHaveCount(0);
  }
});
test("unconfigured contact draft, no transmission", async ({ page }) => {
  let sent = false;
  await page.route("**/api/contact", (route) => {
    if (route.request().method() !== "GET") sent = true;
    return route.fulfill({ json: { enabled: false } });
  });
  await page.goto("/contact");
  const copy = page.getByRole("button", { name: "Copy draft" });
  await copy.click();
  await expect(page.getByLabel("Name", { exact: true })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await page.getByLabel("Name", { exact: true }).fill("Test Visitor");
  await page.getByLabel("Email", { exact: true }).fill("visitor@example.org");
  await page
    .getByLabel(/^Message/)
    .fill("Testing the local portfolio form without sending email.");
  await copy.click();
  await expect(page.getByRole("status")).toContainText(/copied|clipboard/i);
  expect(sent).toBe(false);
});
for (const [width, height] of [
  [1440, 900],
  [1024, 768],
  [820, 1180],
  [390, 844],
  [320, 640],
]) {
  test("layout at " + width + " pixels", async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const route of routes) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const result = await page.evaluate(() => {
        const outside = Array.from(
          document.querySelectorAll("button,a,input,textarea,h1,h2,h3"),
        ).filter((el) => {
          if (!el.getClientRects().length || el.matches(".operator,.skip"))
            return false;
          const r = el.getBoundingClientRect();
          return r.x < -2 || r.right > window.innerWidth + 2;
        });
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          clipped: outside.map((el) => el.textContent),
        };
      });
      expect.soft(result, route).toEqual({ overflow: false, clipped: [] });
    }
  });
}
test("WCAG automated checks on main views", async ({ page }) => {
  test.setTimeout(120000);
  for (const route of routes) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const scan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect
      .soft(
        scan.violations.map((v) => [
          v.id,
          v.nodes.map((n) => [n.target, n.failureSummary]),
        ]),
        route,
      )
      .toEqual([]);
  }
});
