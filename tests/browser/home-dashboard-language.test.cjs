const assert = require('node:assert/strict');
const { test } = require('node:test');
const { chromium } = require(process.env.COMET_PLAYWRIGHT_MODULE || 'playwright');

const base = process.env.COMET_DOCS_URL || 'http://localhost:3000';

test('the homepage Dashboard language menu stays attached to its trigger', async (t) => {
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.COMET_CHROMIUM_EXECUTABLE
      ? { executablePath: process.env.COMET_CHROMIUM_EXECUTABLE }
      : {}),
  });
  try {
    for (const [locale, width, reducedMotion = 'no-preference'] of [
      ['zh', 1600],
      ['en', 1280],
      ['zh', 390],
      ['zh', 1600, 'reduce'],
      ['en', 390, 'reduce'],
    ]) {
      await t.test(`${locale} at ${width}px (${reducedMotion})`, async () => {
        const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion });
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
          const button = await trigger.boundingBox();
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

          assert(
            Math.abs(popup.x + popup.width - (button.x + button.width)) <= 2,
            'The menu right edge must align with the language button',
          );
          const verticalGap = popup.y - (button.y + button.height);
          assert(verticalGap >= 0 && verticalGap <= 8, 'The menu must open just below the button');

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
