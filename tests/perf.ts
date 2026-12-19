import { chromium } from "playwright";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const client = await page.context().newCDPSession(page);
  await client.send("Network.enable");
  await client.send("Network.setCacheDisabled", { cacheDisabled: true });
  await client.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 200000,
    uploadThroughput: 90000,
  });
  await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.addInitScript(() => {
    const metrics = { lcp: 0, cls: 0 };
    Object.assign(window, { metrics });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) metrics.lcp = e.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries())
        if (!Reflect.get(e, "hadRecentInput"))
          metrics.cls += Reflect.get(e, "value");
    }).observe({ type: "layout-shift", buffered: true });
  });
  for (const path of [
    "/",
    "/scaler-nset-referral-code",
    "/guides/scaler-nset-admission",
    "/mentorship",
  ]) {
    await page.goto("http://127.0.0.1:48219" + path);
    await page.waitForTimeout(1200);
    console.log(
      path,
      await page.evaluate(() => Reflect.get(window, "metrics")),
    );
  }
  await page.tap("header button");
  await page.tap('header a[href="/tools"]');
  await page.waitForURL("**/tools");
  console.log("Touch navigation passed");
} finally {
  await browser.close();
}
