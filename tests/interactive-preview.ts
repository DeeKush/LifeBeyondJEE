import { chromium } from "playwright";
import { readFileSync, existsSync, mkdirSync } from "node:fs";
import { extname } from "node:path";
import assert from "node:assert/strict";
import { AxeBuilder } from "@axe-core/playwright";
import { pages } from "../src/pages";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--disable-gpu"],
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  reducedMotion: "reduce",
});
await context.route("https://preview.test/**", async (route) => {
  const path = new URL(route.request().url()).pathname;
  const file =
    "dist" +
    (path === "/" ? "/index.html" : path + (extname(path) ? "" : ".html"));
  const type: Record<string, string> = {
    ".html": "text/html",
    ".js": "application/javascript",
    ".css": "text/css",
    ".webp": "image/webp",
    ".woff2": "font/woff2",
    ".svg": "image/svg+xml",
    ".png": "image/png",
  };
  await route.fulfill({
    status: existsSync(file) ? 200 : 404,
    contentType: type[extname(file)] || "application/octet-stream",
    body: existsSync(file) ? readFileSync(file) : "",
  });
});
await context.route(/^https:\/\/(?!preview\.test)/, (r) => r.abort());
const page = await context.newPage();
const errors: string[] = [];
page.on("pageerror", (e) => errors.push(e.message));
mkdirSync("qa", { recursive: true });
const issues: string[] = [];
for (const width of [390, 1440, 320, 768]) {
  await page.setViewportSize({ width, height: 844 });
  for (const p of pages) {
    await page.goto("https://preview.test" + p.path);
    await page.evaluate(() => document.fonts.ready);
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
    )
      issues.push(width + " overflow " + p.path);
    if (
      width !== 320 &&
      [
        "/",
        "/nset-preparation-resources",
        "/tools/college-cost-calculator",
        "/tools/college-roi-calculator",
        "/nset-registration-guide",
        "/mentorship",
      ].includes(p.path)
    ) {
      await page.screenshot({
        path:
          "qa/interactive-" +
          width +
          "-" +
          (p.path.slice(1).replaceAll("/", "-") || "home") +
          ".png",
        fullPage: true,
      });
      const audit = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      for (const v of audit.violations)
        issues.push(
          width + " " + p.path + " " + v.id + " " + v.nodes[0].target,
        );
    }
  }
}
await page.goto("https://preview.test/nset-registration-guide");
await page.locator("[data-check-index]").first().check();
await page.reload();
assert.ok(await page.locator("[data-check-index]").first().isChecked());
await page.locator("[data-check-reset]").click();
assert.ok(!(await page.locator("[data-check-index]").first().isChecked()));
await page.goto("https://preview.test/nset-preparation-resources");
await page.locator("[data-res-search]").fill("notfoundxyz");
assert.match(await page.locator("[data-res-count]").innerText(), /No matches/);
await page.locator("[data-res-search]").fill("");
await page.locator("[data-saved]").first().click();
await page.locator("[data-res-saved]").check();
assert.equal(await page.locator("[data-resource-entry]:visible").count(), 1);
await page.goto("https://preview.test/tools/college-cost-calculator");
await page.locator("[data-cost-preset]").selectOption("cs");
await page.locator("[data-college-tool] button[type=submit]").click();
assert.match(
  await page.locator("[data-financial-result]").innerText(),
  /23,88,000/,
);
await page.goto("https://preview.test/tools/college-roi-calculator");
await page.locator("[name=annual]").fill("120000");
await page.locator("[data-college-tool] button[type=submit]").click();
assert.match(
  await page.locator("[data-financial-result]").innerText(),
  /Comparative ROI/,
);
await page.goto("https://preview.test/tools/college-cost-calculator");
await page.locator("[data-cost-preset]").selectOption("cs");
assert.match(await page.locator("[data-financial-result]").innerText(), /23,88,000/);
await page.locator("[data-transfer-cost]").click();
await page.waitForURL("**/college-roi-calculator");
assert.equal(await page.locator("[name=cost]").inputValue(),"2388000");
assert.equal(await page.locator("[name=scholarship]").inputValue(),"0");
assert.equal(await page.locator("[data-financial-chart] svg").count(),1);
await page.locator("[name=tuitionPortion]").fill("99999999");
assert.match(await page.locator("[data-financial-result]").innerText(),/Enter valid values/);
await page.goto("https://preview.test/nset-registration-guide");
await page.locator("details").filter({has:page.locator("[data-help-topic]")}).locator("summary").click();
await page.locator("[data-help-topic]").selectOption("Payment");
assert.match(await page.locator("[data-help-message]").inputValue(),/payment status/);
await page.goto("https://preview.test/mentorship");
assert.ok(await page.locator(".mentor-portrait").isVisible());
assert.equal(await page.evaluate(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches),true);
await page.keyboard.press("Tab");
assert.ok(await page.locator(":focus").count());
await page.addScriptTag({content:"Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>{window.copiedUrl=v;}}})"});
await page.locator("[data-share-copy]").first().click();
assert.equal(await page.evaluate(()=>Reflect.get(window,"copiedUrl")),"https://lifebeyondjee.in/mentorship");
console.log("Browser errors", errors, "Layout/accessibility findings", issues);
assert.deepEqual(errors, []);
assert.deepEqual(issues, []);
await browser.close();
