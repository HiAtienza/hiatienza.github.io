import { expect, test, type Page } from "@playwright/test";

async function setNetwork(page: Page, saveData: boolean) {
  await page.addInitScript((saveData) => {
    Object.defineProperty(navigator, "connection", { value: { saveData, effectiveType: "4g" } });
  }, saveData);
}

test("the featured preview leads and its original is reused for zoom", async ({ page }) => {
  await setNetwork(page, false);
  const originals: string[] = [];
  page.on("request", (req) => {
    if (/\/(week|month|agenda|next|student|focus)\.webp$/.test(req.url()))
      originals.push(req.url());
  });
  const ready = page.waitForResponse(/\/es\/week\.webp$/);
  await page.goto("/lockin/es/");
  const hero = page.locator(".phones .center img");
  await expect(hero).toHaveAttribute("fetchpriority", "high");
  await expect(page.locator('.phones img[fetchpriority="high"]')).toHaveCount(1);
  await hero.scrollIntoViewIfNeeded();
  expect(await (await ready).finished()).toBeNull();
  await hero.click();
  const image = page.getByRole("dialog").locator("img");
  await expect(image).toHaveJSProperty("naturalWidth", 1080);
  await expect(image).toHaveJSProperty("naturalHeight", 2424);
  expect(originals).toHaveLength(1);
});

test("data saver waits for a click and a late original never replaces the next slide", async ({
  page
}) => {
  await setNetwork(page, true);
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  let requests = 0;
  await page.route("**/zh/week.webp", async (route) => {
    requests++;
    await gate;
    await route.continue();
  });
  await page.goto("/lockin/zh/gallery/");
  const first = page.locator('.tiles [data-zoom="week"]');
  await first.focus();
  await first.locator("img").evaluate((img: HTMLImageElement) => img.decode());
  expect(requests).toBe(0);
  const download = page.waitForResponse(/\/zh\/week\.webp$/);
  await first.click();
  const dialog = page.getByRole("dialog");
  const image = dialog.locator("img");
  await expect(image).toHaveJSProperty("naturalWidth", 480);
  await expect.poll(() => requests).toBe(1);
  await dialog.locator(".next").click();
  await expect(image).toHaveAttribute("src", /\/zh\/month\.webp$/);
  release();
  await (await download).finished();
  await page.evaluate(async () => {
    const week = new Image();
    week.src = "/lockin/assets/zh/week.webp";
    await week.decode();
  });
  await expect(image).toHaveAttribute("src", /\/zh\/month\.webp$/);
  await expect(image).toHaveJSProperty("naturalWidth", 1080);
});

test("a failed original keeps the preview and can be retried", async ({ page }) => {
  await setNetwork(page, true);
  await page.route("**/en/week.webp", (route) => route.abort(), { times: 1 });
  await page.goto("/lockin/");
  const hero = page.locator(".phones .center img");
  const failed = page.waitForEvent("requestfailed", (req) => req.url().endsWith("/en/week.webp"));
  await hero.click();
  await failed;
  const image = page.getByRole("dialog").locator("img");
  await expect(image).toHaveJSProperty("naturalWidth", 480);
  await page.keyboard.press("Escape");
  await hero.click();
  await expect(image).toHaveJSProperty("naturalWidth", 1080);
});
