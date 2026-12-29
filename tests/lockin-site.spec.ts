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
        const [heading, glance, screen, meeting, task, locked, distraction] =
          lang === "es"
            ? [
                "Tu horario,",
                "de un vistazo.",
                "pantalla de bloqueo",
                "reuniones",
                "tareas",
                "sin desbloquear",
                "redes"
              ]
            : lang === "en"
              ? [
                  "Your schedule,",
                  "at a glance.",
                  "lock screen",
                  "meetings",
                  "tasks",
                  "without unlocking",
                  "feed"
                ]
              : ["今日安排，", "一目了然。", "锁屏", "会议", "待办事项", "无需解锁", "分心"];
        const headline = page.locator(".lead h1");
        await expect(headline).toContainText(heading);
        await expect(headline.locator("span")).toHaveText(glance);
        const description = page.locator(".lead > p");
        for (const word of [screen, meeting, task, locked, distraction]) {
          await expect(description).toContainText(word);
        }
        const copy = (await description.innerText()).replace(/\s+/g, " ").trim();
        expect(copy.indexOf(screen)).toBeLessThan(copy.indexOf(distraction));
        await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
          "content",
          copy
        );
        await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", copy);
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
        const looks = page.locator(".looks button");
        await expect(looks).toHaveCount(6);
        await looks.nth(1).focus();
        await page.keyboard.press("ArrowRight");
        await expect(looks.nth(2)).toBeFocused();
        await expect(looks.nth(2)).toHaveAttribute("aria-pressed", "true");
        await expect(hero).toHaveAttribute("src", /next-preview\.webp$/);
        await expect(page.locator(".scene-art")).toHaveAttribute("src", /next-scene\.webp$/);
        await expect(page.locator('[data-mode="next"]')).toBeVisible();
        await page.locator('[data-topic="planner"]').click();
        await expect(page.locator('[data-chapter="planner"]')).toBeVisible();
        await expect(page.locator(".steps details")).toHaveCount(33);
        await page.locator('[data-start="updates"]').click();
        const update = page.locator('[data-chapter="updates"]');
        await expect(update).toBeVisible();
        await expect(update.locator(".build-label")).toContainText("0.1.12");
        await update.locator('[data-img="20"] summary').click();
        await expect(update.locator('[data-zoom="20"]:visible')).toHaveCount(1);
        await page.locator('[data-topic="start"]').click();
        await expect(page.locator('[data-chapter="start"]')).toBeVisible();
        await page.locator('[data-layout="student"]').click();
        await expect(page.locator('[data-mode="student"]')).toBeVisible();
        await expect(hero).toHaveAttribute("src", /student-preview\.webp$/);
        await expect(looks.nth(3)).toHaveAttribute("aria-pressed", "true");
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
