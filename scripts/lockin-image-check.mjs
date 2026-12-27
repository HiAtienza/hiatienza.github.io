// Run after deployment, once per language with an empty browser cache.
// Timings describe the current network and are not a pass/fail threshold.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const origin = "https://hiatienza.github.io";
const browser = await chromium.launch();
try {
  for (const lang of ["es", "en", "zh"]) {
    const path = "/lockin/" + (lang === "en" ? "" : lang + "/");
    const dir = "/lockin/assets/" + lang + "/";
    const full = dir + "week.avif";
    const fallback = dir + "week.webp";
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 3
    });
    page.setDefaultTimeout(120000);
    const originals = [];
    page.on("request", (r) => {
      if ([origin + full, origin + fallback].includes(r.url())) originals.push(r.url());
    });
    try {
      const loaded = page.waitForResponse(origin + full);
      await page.goto(origin + path, { waitUntil: "domcontentloaded" });
      const hero = page.locator(".phones .center img");
      await hero.evaluate((img) => img.decode());
      const start = await page.evaluate(() => performance.now());
      await hero.click();
      const image = page.getByRole("dialog").locator("img");
      await image.waitFor({ state: "visible" });
      const opened = await page.evaluate(() => performance.now());
      const res = await loaded;
      assert.equal(res.status(), 200);
      assert.ok(
        (await res.body()).equals(await readFile("public" + full)),
        lang + " AVIF mismatch"
      );
      await page.waitForFunction(
        (url) => document.querySelector("dialog img")?.currentSrc === url,
        origin + full
      );
      await image.evaluate((img) => img.decode());
      const end = await page.evaluate(() => performance.now());
      assert.deepEqual(
        await image.evaluate((img) => [img.naturalWidth, img.naturalHeight]),
        [1080, 2424]
      );
      assert.deepEqual(originals, [origin + full]);
      // Fetch the old encoding separately for comparison after the UI test.
      const timings = await page.evaluate(async (url) => {
        const avif = performance.getEntriesByName(
          document.querySelector("dialog img").currentSrc
        )[0];
        const response = await fetch(url, { cache: "no-store" });
        if (!response.ok) throw new Error("Missing WebP fallback");
        const webp = await response.arrayBuffer();
        const digest = await crypto.subtle.digest("SHA-256", webp);
        return {
          avifMs: Math.round(avif.duration),
          webpMs: Math.round(performance.getEntriesByName(url)[0].duration),
          webpHash: Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, "0")).join(
            ""
          )
        };
      }, origin + fallback);
      const old = await readFile("public" + fallback);
      const digest = await crypto.subtle.digest("SHA-256", old);
      assert.equal(timings.webpHash, Buffer.from(digest).toString("hex"));
      console.log(
        lang,
        "click to visible (ms)",
        Math.round(opened - start),
        "click to full (ms)",
        Math.round(end - start),
        "AVIF transfer (ms)",
        timings.avifMs,
        "WebP transfer (ms)",
        timings.webpMs
      );
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
