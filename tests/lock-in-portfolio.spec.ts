import { expect, test } from "@playwright/test";

for (const locale of ["en", "es"] as const) {
  const en = locale === "en";
  const prefix = en ? "" : "/es";
  const home = prefix + "/";
  const story = home + "projects/lock-in/";
  const assets = "/lockin/assets/" + locale + "/";

  test(
    "LockIn portfolio gallery uses localised Android captures in " + locale,
    async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(home);
      await page.locator('.profile-proof a[href="' + home + '#lock-in"]').click();
      await expect(page).toHaveURL(new RegExp(home + "#lock-in$"));
      const gallery = page.locator("#lock-in .lock-looks");
      const buttons = gallery.getByRole("button");
      const capture = gallery.locator(".look-phone img");
      const looks = ["week", "next", "student", "month", "agenda", "focus"];
      await expect(buttons).toHaveCount(looks.length);
      await expect(gallery.locator("figcaption")).toHaveAttribute("aria-live", "polite");
      await expect(gallery.locator("figcaption")).toHaveAttribute("aria-atomic", "true");
      for (const [i, key] of looks.entries()) {
        const button = buttons.nth(i);
        await button.click();
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await expect(gallery.getByRole("button", { pressed: true })).toHaveCount(1);
        await expect(gallery.locator("figcaption strong")).toHaveText(
          (await button.innerText()).trim()
        );
        await expect(capture).toHaveAttribute("src", assets + key + "-preview.webp");
        await expect(gallery.locator(".look-phone")).toHaveAttribute(
          "href",
          assets + key + ".webp"
        );
        await expect
          .poll(() => capture.evaluate((el) => (el as HTMLImageElement).naturalWidth))
          .toBe(480);
        expect((await button.boundingBox())?.height).toBeGreaterThanOrEqual(44);
      }
      await buttons.last().press("ArrowDown");
      await expect(buttons.first()).toBeFocused();
      await buttons.first().press("End");
      await expect(buttons.last()).toBeFocused();
      await buttons.last().press("Home");
      await expect(buttons.first()).toHaveAttribute("aria-pressed", "true");
      await page.locator("#lock-in .arrow-link").click();
      await expect(page).toHaveURL(new RegExp(story + "$"));
    }
  );

  test(
    "LockIn on the CV and About pages links to the privacy demo in " + locale,
    async ({ page }) => {
      await page.goto(home + "cv/");
      const first = page.locator(".cv-project").first();
      await expect(first.locator("h3")).toHaveText("LockIn");
      await expect(first.locator("img").first()).toHaveAttribute("src", assets + "7.webp");
      await expect(first.locator("img").last()).toHaveAttribute(
        "src",
        assets + "next-preview.webp"
      );
      await expect(first.locator("a")).toHaveAttribute("href", story);
      await page.goto(home + "about/");
      await page.locator(".story-copy a").click();
      await expect(page).toHaveURL(new RegExp(story + "#lock-demo$"));
      const demo = page.locator(".lock-preview");
      const busyOnly = demo.getByRole("button", {
        name: en ? "Busy times only" : "Solo horas ocupadas"
      });
      await expect(demo).toContainText(en ? "Doctor’s appointment" : "Cita médica");
      await busyOnly.click();
      await expect(demo).not.toContainText(/Doctor|Cita médica|A302/);
      await expect(demo.locator(".lock-agenda time")).toHaveText(["10:00", "13:00", "15:00"]);
      await demo.locator(".lock-week button").first().click();
      await expect(demo).not.toContainText(/Algorit|A201/);
      await expect(demo.locator(".lock-agenda strong")).toHaveText(
        en ? ["Busy", "Busy"] : ["Ocupado", "Ocupado"]
      );
      await busyOnly.click();
      await expect(demo).toContainText("A201");
    }
  );
}
