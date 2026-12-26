import { expect, test } from "@playwright/test";

for (const [folder, lang] of [
  ["", "en"],
  ["es/", "es"],
  ["zh/", "zh-Hans"]
]) {
  test("LockIn product tour, galleries and privacy in " + lang, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (res) => {
      if (res.status() >= 400) errors.push(res.url());
    });
    const base = "/lockin/" + folder;
    for (const path of ["", "gallery/", "art/", "support/", "privacy/"]) {
      const response = await page.goto(base + path);
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("h1")).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true
      );
      await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
      await expect(page.locator("body")).not.toContainText(/[\w.+-]+@[\w.-]+\.[a-z]+/i);
      if (path === "") {
        const widgets = page.locator(".widgets");
        await expect(widgets.locator(".widget-note")).toHaveCount(4);
        for (const note of await widgets.locator(".widget-note").all()) {
          await expect(note).toContainText(/\S+/);
        }
        const toggle = widgets.locator("summary");
        const requirements = widgets.getByText(/API\s+36\.1/);
        await expect(requirements).toBeHidden();
        await toggle.click();
        await expect(requirements).toBeVisible();
        await expect(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
        ).toBe(true);
        await toggle.press("Enter");
        await expect(requirements).toBeHidden();
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
        const words =
          lang === "es"
            ? ["Instagram", "sin desbloquear"]
            : lang === "en"
              ? ["Instagram", "without unlocking"]
              : ["刷起了手机", "锁屏"];
        for (const word of words) await expect(page.locator(".lead")).toContainText(word);
        await expect(page.locator(".phones .center img")).toBeVisible();
        const title = page.locator(".carousel strong");
        const initial = await title.innerText();
        const hero = page.locator(".phones .center img");
        await expect(hero).toHaveAttribute("src", /week-preview\.webp$/);
        await hero.click();
        await expect(page.getByRole("dialog").locator("img")).toHaveJSProperty(
          "naturalWidth",
          1080
        );
        await page.keyboard.press("Escape");
        await page.locator('[data-slide="1"]').click();
        await expect(title).not.toHaveText(initial);
        await page.locator('[data-topic="planner"]').click();
        await expect(page.locator('[data-chapter="planner"]')).toBeVisible();
        await expect(page.locator(".steps details")).toHaveCount(29);
        await page.locator('[data-layout="student"]').click();
        await expect(page.locator('[data-mode="student"]')).toBeVisible();
      } else if (path === "gallery/") {
        await expect(page.locator(".tiles .shot")).toHaveCount(43);
        await page.locator('[data-filter="5"]').click();
        await page.locator(".tiles:visible .shot").first().click();
        const dialog = page.getByRole("dialog");
        await expect(dialog).toBeVisible();
        await dialog.locator(".next").click();
        await dialog.locator("img").evaluate((image: HTMLImageElement) => image.decode());
        await page.keyboard.press("Escape");
        await expect(dialog).toBeHidden();
      } else if (path === "art/") {
        await expect(page.locator("figure[data-group]")).toHaveCount(39);
        await page.locator('[data-collection="1"]').click();
        await expect(page.locator("figure[data-group]:visible")).toHaveCount(15);
      }
    }
    expect(errors).toEqual([]);
  });
}
