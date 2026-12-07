// Builds public/cv.pdf from cv/cv.html. Run: npm run cv   (uses your installed Chrome via Playwright)
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage();
await page.goto(pathToFileURL(resolve(root, 'cv/cv.html')).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: resolve(root, 'public/cv.pdf'), preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log('Generated public/cv.pdf');
