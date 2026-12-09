const assert = require('node:assert/strict');
const { test } = require('node:test');
const { chromium } = require(process.env.COMET_PLAYWRIGHT_MODULE || 'playwright');

const base = process.env.COMET_DOCS_URL || 'http://localhost:3000';

test('the homepage Dashboard language menu fits inside the preview and can be used', async (t) => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.COMET_CHROMIUM_EXECUTABLE
      ? { executablePath: process.env.COMET_CHROMIUM_EXECUTABLE }
      : {}),
  });
  try {
    for (const [locale, width] of [
      ['zh', 1600],
      ['en', 1280],
      ['zh', 390],
    ]) {
      await t.test(`${locale} at ${width}px`, async () => {
        const page = await browser.newPage({ viewport: { width, height: 900 } });
        page.setDefaultTimeout(6000);
        try {
          await page.goto(`${base}/${locale}/home`, {
            waitUntil: 'domcontentloaded',
            timeout: 30000,
          });
          const stage = page.locator('.comet-dashboard-website-stage');
          const trigger = stage.getByRole('button', {
            name: locale === 'zh' ? '界面语言' : 'Interface language',
            exact: true,
          });
          await trigger.waitFor({ timeout: 30000 });
          await trigger.evaluate((button) => {
            window.scrollBy(0, button.getBoundingClientRect().bottom - 680);
          });
          await trigger.click();

          const japanese = page.getByRole('menuitem', { name: '日本語', exact: true });
          const menu = stage.getByRole('menu').filter({ has: japanese });
          await menu.waitFor();
          const items = menu.getByRole('menuitem');
          assert.equal(await items.count(), 12);
          const awaitAnimation = (element) =>
            Promise.all(
              element.parentElement
                .getAnimations()
                .map((animation) => animation.finished.catch(() => {})),
            );
          await menu.evaluate(awaitAnimation);

          const panel = await stage.boundingBox();
          const popup = await menu.boundingBox();
          assert(popup.y >= panel.y - 1, `Menu top ${popup.y} is above preview top ${panel.y}`);
          assert(popup.x >= panel.x - 1, 'Language menu extends past the left edge of the preview');
          assert(
            popup.x + popup.width <= panel.x + panel.width + 1,
            'Language menu extends past the right edge of the preview',
          );
          assert(
            popup.y + popup.height <= panel.y + panel.height + 1,
            'Language menu extends past the bottom of the preview',
          );

          const badge = page.locator('.comet-home__float--pass');
          if (await badge.isVisible()) {
            const bounds = await badge.boundingBox();
            assert(
              bounds.y + bounds.height <= popup.y ||
                bounds.y >= popup.y + popup.height ||
                bounds.x + bounds.width <= popup.x ||
                bounds.x >= popup.x + popup.width,
              'Homepage status badge covers the language menu',
            );
          }

          await menu.scrollIntoViewIfNeeded();
          await japanese.click();
          await stage.getByRole('button', { name: '表示言語', exact: true }).waitFor();
        } finally {
          await page.close();
        }
      });
    }
  } finally {
    await browser.close();
  }
});
