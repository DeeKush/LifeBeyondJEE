import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { pages } from "../src/pages";
import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
import sharp from "sharp";
import config from "../vercel.json";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--disable-gpu"],
});
const ctx = await browser.newContext({
  baseURL: "http://127.0.0.1:48219",
  reducedMotion: "reduce",
});
const page = await ctx.newPage();
const issues: string[] = [];
page.on("pageerror", (err) => issues.push(err.message));
mkdirSync("qa", { recursive: true });
try {
  for (const r of config.redirects.filter(
    (r) => !r.source.includes(":") && !r.source.endsWith("/"),
  )) {
    const res = await ctx.request.get(r.source + "/?src=test", {
      maxRedirects: 0,
    });
    assert.equal(res.status(), 308);
    assert.equal(res.headers().location, r.destination + "?src=test");
  }
  assert.equal((await page.goto("/missing"))?.status(), 404);
  for (const width of [1440, 390, 360, 320, 375, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    const thumbs = [];
    for (const [i, p] of pages.entries()) {
      const res = await page.goto(p.path === "/404" ? "/missing" : p.path);
      assert.equal(res?.status(), p.path === "/404" ? 404 : 200);
      await page.evaluate(() => document.fonts.ready);
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        issues.push("overflow " + width + p.path);
      if (width === 1440 || width === 390) {
        const path =
          "qa/" +
          width +
          "-" +
          (p.path.slice(1).replaceAll("/", "-") || "home") +
          ".png";
        const png = await page
          .screenshot({ path, fullPage: true })
          .catch(() => page.screenshot({ path, fullPage: true }));
        const input = await sharp(png)
          .resize(290, 365, {
            fit: "contain",
            position: "top",
            background: "white",
          })
          .png()
          .toBuffer();
        thumbs.push({
          input,
          left: (i % 4) * 300,
          top: Math.floor(i / 4) * 370,
        });
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
          .analyze();
        for (const v of violations)
          issues.push(width + p.path + " " + v.id + " " + v.nodes[0].target);
      }
      if (width === 768) {
        await page.addStyleTag({ content: "body{zoom:2}" });
        if (
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          )
        )
          issues.push("zoom " + p.path);
      }
    }
    if (thumbs.length)
      await sharp({
        create: { width: 1200, height: Math.ceil(pages.length / 4) * 370, channels: 3, background: "white" },
      })
        .composite(thumbs)
        .png()
        .toFile("qa/overview" + width + ".png");
    console.log(width, pages.length, "routes", issues);
  }
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").innerText(), "Skip to content");
  await page.click("header button");
  await page.click('header a[href="/guides"]');
  await page.fill("input", "xyz");
  assert.ok(await page.isVisible("#empty"));
  await page.fill("input", "");
  await page.selectOption("select", "Student life");
  assert.equal(await page.locator("#library a:visible").count(), 1);
  for (const fee of [true, false]) {
    await page.goto(
      "/tools/" +
        (fee ? "fee-savings" : "percentage") +
        "-calculator?private=hidden",
    );
    await page.fill("#a", fee ? "1000" : "480");
    await page.fill("#b", fee ? "50" : "600");
    await page.locator("#calculator button").first().click();
    assert.match(await page.locator("#calculator output").innerText(), fee ? /500 saved/ : /80.00%/);
    const events = await page.evaluate(() =>
      JSON.stringify(Reflect.get(window, "dataLayer")),
    );
    assert.equal(events.match(/tool_complete/g)?.length, 1);
    assert.doesNotMatch(events, /hidden|480|1000/);
    await page.locator("#calculator [type=reset]").click();
    assert.equal(await page.locator("#calculator output").innerText(), "");
  }
  for (const fail of [false, true]) {
    for (const [id, expected, url] of [
      ["sst-nset", "DEEP6F37", "/scaler-nset-referral-code"],
      ["delta", "DEEP2894", "/delta-education-referral-code"],
    ]) {
      await page.goto(url);
      await page.addScriptTag({content:"Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>{if("+fail+")throw Error();window.copied=s}}})"});
      const group = page.locator('[data-copy-offer="' + id + '"]');
      await group.locator("button").click();
      assert.equal(new URL(page.url()).pathname, url);
      assert.equal(
        await page.evaluate(
          (f) =>
            f ? getSelection()?.toString() : Reflect.get(window, "copied"),
          fail,
        ),
        expected,
      );
      assert.match(
        (await group.locator("[role=status]").textContent()) || "",
        fail ? /selected/ : /copied/,
      );
    }
  }
  await page.goto(
    "/?utm_source=instagram&utm_medium=social&utm_campaign=nset_2027&private=hidden",
  );
  const view = await page.evaluate(() =>
    JSON.stringify(Reflect.get(window, "dataLayer")),
  );
  assert.match(view, /instagram/);
  assert.doesNotMatch(view, /hidden/);
  await page.addScriptTag({
    content: "document.addEventListener('click',e=>e.preventDefault())",
  });
  await page.click('footer a[href*="scaler.com"]');
  const sourceEvents = await page.evaluate(() =>
    JSON.stringify(Reflect.get(window, "dataLayer")),
  );
  assert.equal(sourceEvents.split("official_source_click").length, 2);
  await page.goto("/guides/scaler-nset-admission");
  const guideEvents = await page.evaluate(() =>
    JSON.stringify(Reflect.get(window, "dataLayer")),
  );
  assert.equal(guideEvents.split("guide_view").length, 2);
  await page.goto("/ssb-ug-referral-code");
  assert.equal(await page.locator("[data-copy-offer] button").count(), 0);
  await page.goto("/delta-education-referral-code");
  assert.equal(await page.locator("[data-copy-offer] button").count(), 1);
  assert.equal(
    await page.locator('main a[rel~="sponsored"]').getAttribute("href"),
    "https://www.thedelta.co.in/r/DEEP2894",
  );
  await page.addScriptTag({
    content: "document.addEventListener('click',e=>e.preventDefault())",
  });
  await page.click('main a[rel~="sponsored"]');
  const events = await page.evaluate(() =>
    JSON.stringify(Reflect.get(window, "dataLayer")),
  );
  for (const name of ["offer_view", "referral_outbound_click"])
    assert.equal(events.split(name).length, 2);
  await page.goto("/mentorship");
  assert.equal(await page.locator('[data-mentorship-event="mentorship_book_click"]').count(), 3);
  await page.addScriptTag({ content: "document.addEventListener('click', e => e.preventDefault())" });
  await page.locator('[data-mentorship-event="mentorship_book_click"][data-service-id="nset-guidance"]').click();
  const mentorshipEvents = await page.evaluate(() => Array.from(Reflect.get(window, "dataLayer"), (item: IArguments) => Array.from(item)));
  const booking = mentorshipEvents.filter(event => event[1] === "mentorship_book_click");
  assert.equal(booking.length, 1);
  assert.deepEqual(booking[0][2], {
    page_path: "/mentorship",
    page_location: "http://127.0.0.1:48219/mentorship",
    page_referrer: "",
    service_id: "nset-guidance",
    service_price: "49",
    placement: "mentorship",
  });
  assert.ok(mentorshipEvents.some(event => event[1] === "mentorship_page_visit"));
  assert.ok(!mentorshipEvents.some(event => event[1] === "referral_outbound_click"));
  await page.goto("/nset-preparation-resources");
  assert.equal(await page.locator("[data-copy-offer]").count(), 1);
  await page.addScriptTag({content: "Object.defineProperty(navigator,'clipboard',{value:{writeText:async s=>window.qaCopied=s}});document.addEventListener('click',e=>{if(e.target.closest('a')) e.preventDefault()})"});
  await page.locator('[data-resource-id="Zryrco_IrsA"]').click();
  await page.locator('[data-resource-solution="direction-sense"] summary').click();
  assert.ok(await page.locator('[data-resource-solution="direction-sense"]').getAttribute("open") !== null);
  await page.locator('[data-copy-offer="delta"] button').click();
  assert.equal(await page.evaluate(() => Reflect.get(window,"qaCopied")), "DEEP2894");
  await page.locator('[data-referral-offer="delta"]').click();
  await page.locator('[data-mentorship-event="mentorship_book_click"][data-service-id="nset-guidance"]').click();
  const hubEvents = await page.evaluate(() => Array.from(Reflect.get(window,"dataLayer"), (item: IArguments) => Array.from(item)));
  for(const name of ["resource_hub_view", "resource_open", "resource_solution_open", "referral_copy", "referral_outbound_click", "mentorship_book_click"]) {
    const matching = hubEvents.filter(event => event[1] === name);
    assert.equal(matching.length,1,name);
    assert.equal((matching[0][2] as { placement: string }).placement,"resource_hub",name);
  }
  await page.goto("/");
  assert.equal(await page.locator("[data-copy-offer]").count(), 0);
  await page.locator("[data-v2-search]").fill("college cost");
  assert.ok(await page.locator("[data-home-results] a:visible").count() > 0);
  await page.locator("[data-v2-search]").press("Escape");
  assert.ok(await page.locator("[data-home-results]").isHidden());
  await page.goto("/tools/jee-main-marks-calculator");
  for (const [i,c,w] of [[0,18,3],[1,15,4],[2,12,3]]) {
    await page.locator(`input[name=correct${i}]`).fill(String(c));
    await page.locator(`input[name=wrong${i}]`).fill(String(w));
  }
  assert.match(await page.locator("[data-jee-result]").innerText(), /170 \/ 300/);
  await page.locator("input[name=wrong0]").fill("9");
  assert.match(await page.locator("[data-jee-result]").innerText(), /up to 25/);
  await page.goto("/nset-preparation-resources");
  await page.locator("[data-plan-form] button").first().click();
  assert.equal(await page.locator("[data-plan-tasks] input").count(),3);
  await page.locator("[data-plan-tasks] input").first().check();
  assert.match(await page.locator("[data-plan-status]").innerText(),/1 of 3/);
  await page.reload();
  assert.match(await page.locator("[data-plan-status]").innerText(),/1 of 3/);
  await page.locator("[data-plan-form] [type=reset]").click();
  assert.equal(await page.locator("[data-plan-tasks] input").count(),0);
  console.log("Interactions passed");
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
