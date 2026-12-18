import { test, expect, type APIRequestContext } from "@playwright/test";
import { randomUUID } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import defaults from "../src/lib/content-defaults.json";

const origin = "http://127.0.0.1:3100";
const credentials = () => ({
  username: process.env.ADMIN_USERNAME!,
  password: process.env.ADMIN_PASSWORD!,
});
async function login(request: APIRequestContext) {
  const response = await request.post("/api/admin/login", {
    headers: { origin, "x-forwarded-for": "test-" + randomUUID() },
    data: credentials(),
  });
  expect(response.status()).toBe(200);
  return response;
}
test.describe.configure({ mode: "serial" });
test.beforeAll(async ({ request }) => {
  await login(request);
  const current = await (await request.get("/api/admin/content")).json();
  const response = await request.put("/api/admin/content", {
    headers: { origin },
    data: { data: defaults, version: current.version },
  });
  expect(response.status()).toBe(200);
});

test("admin is protected, rejects invalid credentials and cross-origin writes", async ({
  request,
}) => {
  expect((await request.get("/api/admin/content")).status()).toBe(401);
  expect(
    (
      await request.put("/api/admin/content", { headers: { origin }, data: {} })
    ).status(),
  ).toBe(401);
  expect(
    (
      await request.post("/api/admin/login", {
        headers: { origin, "x-forwarded-for": "invalid-" + randomUUID() },
        data: { ...credentials(), password: "incorrect" },
      })
    ).status(),
  ).toBe(401);
  const response = await login(request);
  const cookie = response.headers()["set-cookie"];
  expect(cookie).toContain("HttpOnly");
  expect(cookie).toContain("SameSite=strict");
  const current = await (await request.get("/api/admin/content")).json();
  expect(
    (
      await request.put("/api/admin/content", {
        headers: { origin: "https://untrusted.example" },
        data: { data: current.data, version: current.version },
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await request.get("/api/admin/content", {
        headers: { cookie: "bedanie_admin=forged-session" },
      })
    ).status(),
  ).toBe(401);
  const invalid = structuredClone(current.data);
  invalid.profile.linkedin = "javascript:alert(1)";
  expect(
    (
      await request.put("/api/admin/content", {
        headers: { origin },
        data: { data: invalid, version: current.version },
      })
    ).status(),
  ).toBe(400);
});

test("database publishing updates all visitors and newly added project routes", async ({
  request,
}) => {
  await login(request);
  const original = await (await request.get("/api/admin/content")).json();
  try {
    const draft = structuredClone(original.data);
    draft.copy["Turning data"] = "Research that matters";
    draft.projects.push({
      ...draft.projects[0],
      slug: "database-publishing-test",
      title: "A new research chapter",
      number: "07",
    });
    draft.extraSections.push({
      id: "awards-test",
      title: "Awards and recognition",
      label: "A new chapter",
      text: "A new section managed without code.",
      items: ["Research achievement"],
    });
    draft.sections.splice(1, 0, { id: "awards-test", enabled: true });
    const response = await request.put("/api/admin/content", {
      headers: { origin },
      data: { data: draft, version: original.version },
    });
    expect(response.status()).toBe(200);
    const published = await response.json();
    expect(published.version).toBe(original.version + 1);
    const html = await (await request.get("/")).text();
    expect(html).toContain("Research that matters");
    expect(html).toContain("Awards and recognition");
    expect(html).not.toContain(process.env.ADMIN_PASSWORD!);
    expect((await request.get("/work/database-publishing-test")).status()).toBe(
      200,
    );
    const stale = await request.put("/api/admin/content", {
      headers: { origin },
      data: { data: original.data, version: original.version },
    });
    expect(stale.status()).toBe(409);
  } finally {
    const current = await (await request.get("/api/admin/content")).json();
    expect(
      (
        await request.put("/api/admin/content", {
          headers: { origin },
          data: { data: original.data, version: current.version },
        })
      ).status(),
    ).toBe(200);
  }
});

test("nontechnical editor previews an unpublished change and publishes it", async ({
  page,
}) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": "ui-" + randomUUID() });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/admin");
  await page
    .getByLabel("Username", { exact: true })
    .fill(credentials().username);
  await page
    .getByLabel("Password", { exact: true })
    .fill(credentials().password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: /Your work keeps evolving/ }),
  ).toBeVisible();
  await page.screenshot({
    path: "artifacts/admin-overview.png",
    fullPage: true,
    animations: "disabled",
  });
  const overviewA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    overviewA11y.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  const original = await (await page.request.get("/api/admin/content")).json();
  try {
    await page
      .getByRole("button", { name: "Page wording", exact: true })
      .click();
    await page.getByLabel("Find wording anywhere").fill("Turning data");
    await page
      .getByLabel("Turning data", { exact: true })
      .fill("Questions worth exploring");
    await page
      .getByRole("button", { name: "Preview changes", exact: true })
      .click();
    const preview = page.frameLocator(
      'iframe[title="Unpublished portfolio homepage preview"]',
    );
    await expect(preview.getByRole("heading", { level: 1 })).toContainText(
      "Questions worth exploring",
    );
    expect(await (await page.request.get("/")).text()).not.toContain(
      "Questions worth exploring",
    );
    await page.getByRole("button", { name: "Close preview" }).click();
    await page
      .getByRole("button", { name: "Publish changes", exact: true })
      .click();
    await expect(page.getByRole("status")).toContainText("Published.");
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Questions worth exploring",
    );
  } finally {
    const current = await (await page.request.get("/api/admin/content")).json();
    await page.request.put("/api/admin/content", {
      headers: { origin },
      data: { data: original.data, version: current.version },
    });
  }
  await page.goto("/admin");
  await page.getByRole("button", { name: "Experience", exact: true }).click();
  await page.locator(".editor-item summary").first().click();
  await expect(
    page.getByLabel("Organization", { exact: true }).first(),
  ).toBeVisible();
  await page.screenshot({
    path: "artifacts/admin-experience-editor.png",
    fullPage: true,
    animations: "disabled",
  });
  await page.setViewportSize({ width: 390, height: 844 });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Open editor navigation" }).click();
  await page.getByRole("button", { name: "Appearance", exact: true }).click();
  await page.screenshot({
    path: "artifacts/admin-mobile.png",
    fullPage: true,
    animations: "disabled",
  });
  const mobileA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    mobileA11y.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.getByRole("button", { name: "Sign out", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Welcome back." }),
  ).toBeVisible();
});

test("CV uploads are authenticated, validated, and persist in PostgreSQL", async ({
  request,
}) => {
  expect(
    (await request.post("/api/admin/cv", { headers: { origin } })).status(),
  ).toBe(401);
  await login(request);
  const cv = await request.get("/cv");
  expect(cv.status()).toBe(200);
  const original = await cv.body();
  try {
    const bad = await request.post("/api/admin/cv", {
      headers: { origin },
      multipart: {
        file: {
          name: "bad.txt",
          mimeType: "text/plain",
          buffer: Buffer.from("not a CV"),
        },
      },
    });
    expect(bad.status()).toBe(400);
    const upload = await request.post("/api/admin/cv", {
      headers: { origin },
      multipart: {
        file: {
          name: "test-cv.pdf",
          mimeType: "application/pdf",
          buffer: Buffer.from("%PDF-1.4\nTest portfolio CV\n%%EOF"),
        },
      },
    });
    expect(upload.status()).toBe(200);
    const saved = await request.get("/cv");
    expect(saved.headers()["content-type"]).toBe("application/pdf");
    expect((await saved.body()).subarray(0, 5).toString()).toBe("%PDF-");
  } finally {
    const response = await request.post("/api/admin/cv", {
      headers: { origin },
      multipart: {
        file: {
          name: "bedanie-bulty-cv.docx",
          mimeType:
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          buffer: original,
        },
      },
    });
    expect(response.status()).toBe(200);
  }
});

test("public pages have no diagonal-arrow icons, photo cards, or overlay annotation", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".surface-annotation")).toHaveCount(0);
  await expect(page.locator("#work img")).toHaveCount(0);
  await expect(page.locator(".hero-portrait-image")).toHaveCount(1);
  await expect(page.locator(".project-watermark,.research-index,.expertise-card-top > span")).toHaveCount(0);
  const labels = await page.locator(".section-label").allTextContents();
  expect(labels.every((label) => !/0[1-7]/.test(label))).toBe(true);
  await expect(
    page.locator(
      ".lucide-arrow-up-right,.lucide-arrow-down-right,.lucide-move-up-right",
    ),
  ).toHaveCount(0);
  await expect(page.locator(".career-card")).toHaveCount(7);
  await expect(page.locator(".career-card").first()).toContainText(
    "random forests",
  );
  await expect(page.locator(".career-card").last()).toContainText(
    "Department Chair",
  );
});
