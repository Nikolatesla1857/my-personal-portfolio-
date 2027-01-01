const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
fs.mkdirSync('artifacts', { recursive: true });

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('dialog', dialog => dialog.accept());
  try {
    await page.goto('http://127.0.0.1:8000/demo.html', { waitUntil: 'networkidle' });
    const presentationPage = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
    await presentationPage.goto('http://127.0.0.1:8000/demo.html', { waitUntil: 'networkidle' });
    await presentationPage.getByRole('button', { name: 'Load demo examples' }).click();
    await presentationPage.screenshot({ path: 'artifacts/desktop-demo.png', fullPage: true });
    await presentationPage.close();
    assert.match(await page.title(), /Smart Notification/i);
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('#stats').innerText(), '0 total | 0 unread | 0 high priority');

    await page.getByLabel('Notification text').fill('Urgent: submit college assignment today');
    await page.getByRole('button', { name: 'Classify & add' }).click();
    await page.locator('#stats').waitFor();
    assert.match(await page.locator('#stats').innerText(), /1 total \| 1 unread \| 1 high/);
    assert.equal(await page.locator('article').count(), 1);
    assert.match(await page.locator('article').innerText(), /Academic/);

    await page.locator('article select').selectOption('Low');
    await page.screenshot({ path: 'artifacts/mobile-inbox.png', fullPage: true });
    assert.match(await page.locator('#stats').innerText(), /0 high priority/);
    await page.getByRole('button', { name: 'Mark read' }).click();
    assert.match(await page.locator('#stats').innerText(), /0 unread/);
    await page.getByRole('button', { name: 'Mark unread' }).click();
    assert.match(await page.locator('#stats').innerText(), /1 unread/);

    await page.locator('#search').fill('college assignment');
    assert.equal(await page.locator('article').count(), 1);
    await page.locator('#search').fill('does-not-exist');
    assert.equal(await page.locator('article').count(), 0);
    await page.locator('#search').fill('');

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Export backup' }).click();
    const download = await downloadPromise;
    assert.match(download.suggestedFilename(), /notification-backup-.*\.json/);

    const importRows = [{ text: 'Imported: team stand-up tomorrow', category: 'Work', priority: 'Medium', read: false }];
    await page.locator('#importFile').setInputFiles({
      name: 'browser-test-backup.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify({ version: 1, items: importRows }))
    });
    await page.waitForFunction(() => document.querySelector('#status').textContent === 'Backup imported successfully.');
    assert.match(await page.locator('#stats').innerText(), /1 total \| 1 unread \| 0 high/);
    assert.match(await page.locator('article').innerText(), /Imported: team stand-up tomorrow/);

    await page.getByRole('button', { name: 'Mark all read' }).click();
    assert.match(await page.locator('#stats').innerText(), /0 unread/);
    await page.getByRole('button', { name: 'Remove' }).click();
    assert.match(await page.locator('#stats').innerText(), /0 total/);
    await page.getByRole('button', { name: 'Undo last removal' }).click();
    assert.match(await page.locator('#stats').innerText(), /1 total/);

    await page.reload({ waitUntil: 'networkidle' });
    assert.match(await page.locator('#stats').innerText(), /1 total/);
    const dimensions = await page.evaluate(() => ({ width: innerWidth, scrollWidth: document.documentElement.scrollWidth }));
    assert.ok(dimensions.scrollWidth <= dimensions.width, 'mobile layout must not overflow horizontally');
    assert.deepEqual(errors, [], 'browser console must not report uncaught page errors');
    console.log('Playwright real-browser smoke tests passed (mobile viewport, classify, priority, read state, search, backup, bulk action, remove/undo, persistence).');
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
