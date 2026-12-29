// Smoke tests for the Research Paper Analyzer page.
// The page is served from a fake origin and every outside request is stubbed,
// so the tests run offline and never call the real Claude API.
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
// The page lives in app.jsx today and moves to index.html once GitHub Pages is set up.
const PAGE_FILE = ['index.html', 'app.jsx']
  .map((f) => path.join(ROOT, f))
  .find((f) => fs.existsSync(f));
const ORIGIN = 'http://paper-analyzer.test';

// Minimal stand-ins for the CDN libraries the page loads.
const STUBS = {
  'pdf.min.js': 'window.pdfjsLib = { GlobalWorkerOptions: {}, getDocument() { throw new Error("stub"); } };',
  'pptxgen.bundle.js': 'window.PptxGenJS = function () {};',
  'mammoth.browser.min.js': 'window.mammoth = {};',
};

async function openApp(page, { apiResponse } = {}) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));

  await page.route('**/*', async (route) => {
    const url = route.request().url();
    if (url.startsWith(ORIGIN)) {
      return route.fulfill({ contentType: 'text/html', body: fs.readFileSync(PAGE_FILE, 'utf8') });
    }
    if (url.startsWith('https://api.anthropic.com/')) {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' },
        body: JSON.stringify(apiResponse || { model: 'claude-test', content: [{ type: 'text', text: 'OK' }] }),
      });
    }
    const stub = Object.keys(STUBS).find((name) => url.endsWith(name));
    if (stub) return route.fulfill({ contentType: 'application/javascript', body: STUBS[stub] });
    // Anything else (fonts, workers, other APIs) is not needed for these checks.
    return route.fulfill({ status: 204, body: '' });
  });

  await page.goto(ORIGIN + '/');
  return errors;
}

test('page loads without script errors and shows the main controls', async ({ page }) => {
  const errors = await openApp(page);

  await expect(page).toHaveTitle(/paper/i);
  await expect(page.locator('#apikey')).toBeVisible();
  await expect(page.locator('#title')).toBeVisible();
  await expect(page.locator('#doi')).toBeVisible();
  await expect(page.locator('#runbtn')).toBeVisible();
  expect(errors).toEqual([]);
});

test('Analyze without an API key asks for one instead of calling the API', async ({ page }) => {
  await openApp(page);
  let apiCalled = false;
  page.on('request', (r) => { if (r.url().startsWith('https://api.anthropic.com/')) apiCalled = true; });

  let message = '';
  page.once('dialog', async (d) => { message = d.message(); await d.dismiss(); });
  await page.locator('#runbtn').click();
  await expect.poll(() => message).toMatch(/api key/i);
  expect(apiCalled).toBe(false);
});

test('Test key button reports success against a mocked API', async ({ page }) => {
  await openApp(page, { apiResponse: { model: 'claude-test', content: [{ type: 'text', text: 'OK' }] } });

  await page.locator('#apikey').fill('sk-ant-test-key');
  await page.getByRole('button', { name: /test/i }).click();
  await expect(page.locator('#log')).toContainText(/valid/i);
});
