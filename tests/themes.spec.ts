import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { writeFileSync } from "node:fs";

for (const theme of ["light", "dark"] as const) {
  test(
    theme + " theme renders all content and passes accessibility checks",
    async ({ page }) => {
      await page.addInitScript((value) => {
        if (!localStorage.getItem("bedanie-theme"))
          localStorage.setItem("bedanie-theme", value);
      }, theme);
      await page.setViewportSize({ width: 1440, height: 1000 });
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto("/");
      await expect(page.locator("html")).toHaveClass(new RegExp(theme));
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator(".surface-display")).toHaveAttribute(
        "data-ready",
        "true",
      );
      await page.screenshot({
        path: "artifacts/hero-" + theme + ".png",
        animations: "disabled",
      });
      for (const reveal of await page.locator(".reveal").all())
        await expect(reveal).toHaveCSS("opacity", "1");
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      writeFileSync(
        "artifacts/accessibility-" + theme + ".json",
        JSON.stringify(result.violations, null, 2),
      );
      expect(
        result.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
      await page.screenshot({
        path: "artifacts/full-" + theme + ".png",
        fullPage: true,
        animations: "disabled",
      });
      await page.getByRole("button", { name: "Toggle color theme" }).click();
      const other = theme === "light" ? "dark" : "light";
      await expect(page.locator("html")).toHaveClass(new RegExp(other));
      await page.reload();
      await expect(page.locator("html")).toHaveClass(new RegExp(other));
      await page.goto("/work/survey-machine-learning");
      await expect(page.locator("html")).toHaveClass(new RegExp(other));
      expect(errors).toEqual([]);
    },
  );
}
test("theme follows the system until a choice is saved", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveClass(/light/);
});
test("research model controls and methodology are interactive", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Machine learning", exact: true })
    .click();
  await expect(page.locator(".scene-caption")).toContainText(
    "Finding structure",
  );
  await expect(
    page.getByRole("button", { name: "Machine learning", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page
    .getByRole("button", { name: "Statistical inference", exact: true })
    .click();
  await expect(page.locator(".scene-caption")).toContainText(
    "Connecting observations",
  );
  await page.getByRole("button", { name: "Pause research animation" }).click();
  await expect(
    page.getByRole("button", { name: "Play research animation" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Play research animation" }).click();
  await page.locator(".process-step").nth(2).click();
  await expect(page.locator(".process-visual-bottom")).toContainText(
    "Make the evidence matter.",
  );
});
test("dark mobile layout and navigation remain accessible", async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem("bedanie-theme", "dark"));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: "artifacts/hero-dark-mobile.png",
    animations: "disabled",
  });
  await page.getByRole("button", { name: "Open navigation" }).click();
  let result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    result.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  await page.keyboard.press("Escape");
  await page.goto("/work/watershed-intelligence");
  result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    result.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  await page.screenshot({
    path: "artifacts/project-dark-mobile.png",
    fullPage: true,
    animations: "disabled",
  });
});

test("scrolling transforms the research workflow", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => localStorage.setItem("bedanie-theme", "dark"));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  for (const [progress, expected] of [
    [0.5, 1],
    [0.95, 2],
  ] as const) {
    await page.evaluate((fraction) => {
      const section = document.querySelector(".process-section")!;
      const rect = section.getBoundingClientRect();
      window.scrollTo({
        top: scrollY + rect.top + (rect.height - innerHeight) * fraction,
        behavior: "instant",
      });
    }, progress);
    await expect(page.locator(".process-step").nth(expected)).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  }
  await page.screenshot({
    path: "artifacts/scroll-research-dark.png",
    animations: "disabled",
  });
});
