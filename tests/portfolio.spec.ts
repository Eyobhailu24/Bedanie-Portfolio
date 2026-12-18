import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { writeFileSync } from "node:fs";

test("project filters, timeline, research tabs, and contact controls work", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Turning data",
  );
  const work = page.locator("#work");
  await expect(work.locator("article")).toHaveCount(6);
  await work.getByRole("button", { name: "Research", exact: true }).click();
  await expect(work.locator("article")).toHaveCount(2);
  await expect(work.locator("article").first()).toContainText(
    "missing responses",
  );
  await work.getByRole("button", { name: "Consulting", exact: true }).click();
  await expect(work.locator("article")).toHaveCount(2);
  await work.getByRole("button", { name: "All work" }).click();
  await expect(work.locator("article")).toHaveCount(6);
  const journey = page.locator("#experience");
  await journey.getByRole("button", { name: "Teaching", exact: true }).click();
  await expect(
    journey.getByRole("button", { name: /Ambo & Jimma/ }),
  ).toBeVisible();
  await journey.getByRole("button", { name: /Ambo & Jimma/ }).click();
  await expect(
    journey.getByText(/Served as Department Chair for six years/),
  ).toBeVisible();
  const research = page.locator("#research");
  await research.getByRole("tab", { name: "Teaching", exact: true }).click();
  await expect(
    research.getByRole("heading", { name: /Building places/ }),
  ).toBeVisible();
  await research.getByRole("tab", { name: "Credentials" }).click();
  await expect(
    research.getByRole("heading", { name: "Responsible Conduct of Research" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Copy email address" }).click();
  await expect(page.getByRole("status")).toContainText("Email copied");
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("bultyb@lincolnu.edu");
  expect(errors).toEqual([]);
});

test("all six detail routes and the missing-page response render", async ({
  page,
}) => {
  const slugs = [
    "watershed-intelligence",
    "wind-spatiotemporal-modeling",
    "survey-machine-learning",
    "electoral-sampling",
    "market-feasibility",
    "national-field-research",
  ];
  for (const slug of slugs) {
    const response = await page.goto("/work/" + slug);
    expect(response?.status()).toBe(200);
    await expect(page.locator(".project-narrative")).toContainText(
      "CONTRIBUTION",
    );
    await expect(page.locator(".project-cover img")).toBeVisible();
    await expect(page.locator(".next-project")).toHaveAttribute(
      "href",
      /^\/work\//,
    );
  }
  const response = await page.goto("/work/does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Return home" })).toBeVisible();
});

test("CV download returns a Word document", async ({ request }) => {
  const response = await request.get("/bedanie-bulty-cv.docx");
  expect(response.status()).toBe(200);
  expect((await response.body()).subarray(0, 2).toString()).toBe("PK");
});

for (const viewport of [
  { width: 1440, height: 1000 },
  { width: 390, height: 844 },
  { width: 320, height: 740 },
  { width: 768, height: 1024 },
]) {
  test("responsive layout at " + viewport.width + "px", async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: "artifacts/hero-" + viewport.width + ".png",
      animations: "disabled",
    });
    if (viewport.width < 701) {
      await page.getByRole("button", { name: "Open navigation" }).click();
      const dialog = page.getByRole("dialog");
      await expect(dialog).toBeVisible();
      await dialog.getByRole("link", { name: /Education/ }).click();
      await expect(dialog).not.toBeVisible();
      await expect(page).toHaveURL(/#education$/);
      await page.getByRole("button", { name: "Open navigation" }).click();
      await page.keyboard.press("Escape");
      await expect(dialog).not.toBeVisible();
    }
    for (const id of [
      "about",
      "work",
      "expertise",
      "experience",
      "research",
      "education",
      "contact",
    ]) {
      await page.locator("#" + id).scrollIntoViewIfNeeded();
      await expect(page.locator("#" + id)).toBeVisible();
      for (const reveal of await page.locator("#" + id + " .reveal").all())
        await expect(reveal).toHaveCSS("opacity", "1");
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({
      path: "artifacts/full-" + viewport.width + ".png",
      fullPage: true,
      animations: "disabled",
    });
    await page.goto("/work/watershed-intelligence");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: "artifacts/project-" + viewport.width + ".png",
      fullPage: true,
      animations: "disabled",
    });
  });
}

test("homepage meets automated WCAG accessibility checks", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  for (const id of [
    "about",
    "work",
    "expertise",
    "experience",
    "research",
    "education",
    "contact",
  ])
    await page.locator("#" + id).scrollIntoViewIfNeeded();
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  writeFileSync(
    "artifacts/accessibility.json",
    JSON.stringify(result.violations, null, 2),
  );
  expect(
    result.violations.map((v) => ({
      id: v.id,
      count: v.nodes.length,
      description: v.description,
    })),
  ).toEqual([]);
});

test("mobile navigation, alternate tabs, and project details pass accessibility checks", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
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
  const research = page.locator("#research");
  for (const tab of ["Teaching", "Credentials"]) {
    await research.getByRole("tab", { name: tab, exact: true }).click();
    result = await new AxeBuilder({ page })
      .include("#research")
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      result.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  }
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
});

test("entrance animations reveal content with normal motion enabled", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  for (const id of [
    "about",
    "work",
    "expertise",
    "experience",
    "research",
    "education",
  ]) {
    const heading = page.locator("#" + id + " h2").first();
    await heading.scrollIntoViewIfNeeded();
    await expect(
      heading.locator("xpath=ancestor::div[contains(@class,'reveal')][1]"),
    ).toHaveCSS("opacity", "1");
  }
});
