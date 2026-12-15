const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const url = process.env.ATLAS_URL || 'http://127.0.0.1:4173/';
const failures = [];
const records = [];

function check(condition, message) {
  records.push({ pass: Boolean(condition), message });
  if (!condition) failures.push(message);
}

async function inspect(page, viewport, screenshot) {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
  const response = await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
  check(response?.status() === 200, `${viewport}: HTTP 200`);
  await page.locator('.case-card').first().waitFor();
  const count = await page.locator('.case-card').count();
  check(count === 14, `${viewport}: rendered ${count} case cards`);
  const caseImages = page.locator('.case-card img');
  for (let index = 0; index < await caseImages.count(); index += 1) {
    await caseImages.nth(index).scrollIntoViewIfNeeded();
    await caseImages.nth(index).evaluate((image) => image.decode().catch(() => undefined));
  }
  const imageStatus = await caseImages.evaluateAll((images) => images.map((image) => image.complete && image.naturalWidth > 0));
  check(imageStatus.length > 0 && imageStatus.every(Boolean), `${viewport}: all visible case screenshots loaded`);
  const repoImages = page.locator('.repo-preview img');
  for (let index = 0; index < await repoImages.count(); index += 1) {
    await repoImages.nth(index).scrollIntoViewIfNeeded();
    await repoImages.nth(index).evaluate((image) => image.decode().catch(() => undefined));
  }
  const repoStatus = await repoImages.evaluateAll((images) => images.map((image) => image.complete && image.naturalWidth > 0));
  check(repoStatus.length === 4 && repoStatus.every(Boolean), `${viewport}: four GitHub showcase screenshots loaded`);
  const mechanismImages = page.locator('.mechanism-image img');
  for (let index = 0; index < await mechanismImages.count(); index += 1) {
    await mechanismImages.nth(index).scrollIntoViewIfNeeded();
    await mechanismImages.nth(index).evaluate((image) => image.decode().catch(() => undefined));
  }
  const mechanismStatus = await mechanismImages.evaluateAll((images) => images.map((image) => image.complete && image.naturalWidth > 0));
  check(mechanismStatus.length === 3 && mechanismStatus.every(Boolean), `${viewport}: three annotated screenshot maps loaded`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  check(overflow <= 1, `${viewport}: horizontal overflow ${overflow}px`);
  check(errors.length === 0, `${viewport}: browser errors ${JSON.stringify(errors)}`);
  if (viewport === '1440x900' || viewport === '390x844') {
    const mechanismScreenshot = viewport === '1440x900' ? 'mechanism-desktop.png' : 'mechanism-mobile.png';
    await page.locator('.mechanism-story').first().screenshot({ path: path.join(__dirname, mechanismScreenshot) });
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  if (viewport === '1440x900' || viewport === '390x844') {
    await page.screenshot({ path: path.join(__dirname, `hero-${viewport.slice(0, viewport.indexOf('x'))}.png`) });
  }
  await page.screenshot({ path: path.join(__dirname, screenshot), fullPage: true });
  return { viewport, count, overflow, errors, screenshot };
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    await inspect(desktop, '1440x900', 'desktop-1440.png');
    const sources = await desktop.evaluate(async () => {
      const { cases, repositories } = await import(new URL('data.js', location.href).href);
      return {
        cases: cases.length,
        repositories: repositories.length,
        complete: cases.every((item) => item.id && item.name && item.maker && item.image && item.alt && item.url.startsWith('https://') && item.source.startsWith('https://') && item.capture && item.boundary)
          && repositories.every((item) => item.url.startsWith('https://github.com/') && item.live.startsWith('https://') && item.license)
      };
    });
    check(sources.cases === 14 && sources.repositories === 5 && sources.complete, 'all 14 cases and 5 repositories have links, source fields, and evidence boundary');
    check((await desktop.locator('img:not([alt])').count()) === 0, 'all rendered images have alt attributes');
    await desktop.locator('[data-filter="system"]').click();
    const systemCount = await desktop.locator('.case-card').count();
    check(systemCount > 0 && systemCount < 14, `system filter shows ${systemCount} cases`);
    await desktop.locator('[data-filter="world"]').focus();
    await desktop.keyboard.press('Enter');
    check((await desktop.locator('[data-filter="world"]').getAttribute('aria-pressed')) === 'true', 'keyboard Enter activates filter and updates pressed state');
    await desktop.locator('#case-search').fill('zzzz-no-match');
    check(await desktop.locator('#empty-state').isVisible(), 'empty search state is visible');
    await desktop.locator('#reset-filters').click();
    check(await desktop.locator('.case-card').count() === 14, 'reset restores all cases');
    await desktop.locator('[data-case-id="nesterov"]').click();
    check(await desktop.locator('#case-dialog').isVisible(), 'case detail dialog opens');
    check(await desktop.evaluate(() => document.querySelector('#case-dialog').contains(document.activeElement)), 'opening dialog moves focus inside it');
    await desktop.keyboard.press('Tab');
    check(await desktop.evaluate(() => document.querySelector('#case-dialog').contains(document.activeElement)), 'Tab keeps focus inside modal dialog');
    check((await desktop.locator('#dialog-visit').getAttribute('href')) === 'https://nesterov.space/', 'dialog original link is correct');
    await desktop.keyboard.press('Escape');
    check(!(await desktop.locator('#case-dialog').isVisible()), 'Escape closes detail dialog');
    check(await desktop.evaluate(() => document.activeElement?.getAttribute('data-case-id') === 'nesterov'), 'closing dialog returns focus to the case trigger');
    await desktop.emulateMedia({ reducedMotion: 'reduce' });
    check(await desktop.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches), 'reduced motion preference is recognized');
    await desktop.locator('[data-filter="system"]').click();
    check(await desktop.locator('.case-card').first().evaluate((card) => parseFloat(getComputedStyle(card).animationDuration) <= 0.0001), 'reduced motion makes case entrance animation negligible');
    await desktop.close();

    const medium = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
    await inspect(medium, '1280x800', 'desktop-1280.png');
    await medium.close();

    for (const [width, height] of [[390, 844], [360, 800], [320, 568]]) {
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
      await inspect(page, `${width}x${height}`, `mobile-${width}.png`);
      if (width === 390) {
        await page.locator('[data-case-id="lilu"]').click();
        check(await page.locator('#case-dialog').isVisible(), 'mobile: case detail dialog opens');
        await page.locator('#dialog-close').click();
        check(!(await page.locator('#case-dialog').isVisible()), 'mobile: close button closes detail dialog');
      }
      await page.close();
    }

    const broken = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await broken.route('**/assets/screenshots/nesterov.webp', (route) => route.abort());
    await broken.goto(url, { waitUntil: 'networkidle' });
    check(await broken.locator('.case-card .image-fallback').first().isVisible(), 'image error: fallback text is shown');
    check(await broken.locator('.case-card').first().getByRole('link', { name: /原站/ }).isVisible(), 'image error: original site link remains available');
    await broken.close();
  } finally {
    await browser.close();
  }
  fs.writeFileSync(path.join(__dirname, 'checks.json'), JSON.stringify({ url, records, failures }, null, 2) + '\n');
  console.log(JSON.stringify({ passed: records.length - failures.length, total: records.length, failures }, null, 2));
  if (failures.length) process.exitCode = 1;
})().catch((error) => { console.error(error); process.exitCode = 1; });
