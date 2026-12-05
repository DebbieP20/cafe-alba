import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("English page: headline, menu, order by phone, and the concept note", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Good coffee. Homemade food. Every morning.");
  await expect(page.getByRole("heading", { name: "Made fresh, every day" })).toBeVisible();
  await expect(page.getByText("$5.25")).toBeVisible();
  await expect(page.getByRole("link", { name: /Order for pickup/ }).first()).toHaveAttribute("href", "tel:+15550100123");
  await expect(page.getByText("Café Nogal is not a real business")).toBeVisible();
});

test("Spanish page and the language switch", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Español/ }).click();
  await expect(page).toHaveURL("/es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Buen café. Comida casera. Cada mañana.");
  await expect(page.getByText("Café Nogal no es un negocio real")).toBeVisible();
  await page.getByRole("link", { name: /English/ }).click();
  await expect(page).toHaveURL("/");
});

test("See the menu jumps to the menu", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "See the menu" }).click();
  await expect(page).toHaveURL(/#menu$/);
});

test("search engines are asked not to list this concept site", async ({ page, request }) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /");
  await page.goto("/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

test("unknown addresses are a real 404", async ({ page }) => {
  expect((await page.goto("/nope"))?.status()).toBe(404);
});

test("both pages pass the accessibility checks and fit a small phone", async ({ page }) => {
  for (const path of ["/", "/es"]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    expect(results.violations.map((v) => `${path}: ${v.id} ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
  }
  if (test.info().project.name === "phone") {
    await page.setViewportSize({ width: 360, height: 740 });
    for (const path of ["/", "/es"]) {
      await page.goto(path);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(360);
    }
  }
});
