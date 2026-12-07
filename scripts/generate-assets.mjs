// Generates public/og.png (1200x630) and public/apple-touch-icon.png (180x180),
// using the site's own fonts. The CV is built separately: npm run cv.
// Run: npm run assets   (uses your installed Chrome via Playwright)
import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';

const root = resolve(import.meta.dirname, '..');
// Inline fonts as data URLs: pages made with setContent cannot load file:// URLs.
const font = (p) => `data:font/woff2;base64,${readFileSync(resolve(root, 'node_modules', p)).toString('base64')}`;

const faces = `
@font-face { font-family: Fraunces; src: url(${font('@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2')}); font-weight: 100 900; }
@font-face { font-family: Fraunces; font-style: italic; src: url(${font('@fontsource-variable/fraunces/files/fraunces-latin-opsz-italic.woff2')}); font-weight: 100 900; }
@font-face { font-family: Plex; src: url(${font('@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-latin-400-normal.woff2')}); font-weight: 400; }
@font-face { font-family: Plex; src: url(${font('@fontsource/ibm-plex-sans-arabic/files/ibm-plex-sans-arabic-latin-500-normal.woff2')}); font-weight: 500; }
* { margin: 0; box-sizing: border-box; }
`;

const og = `<!doctype html><html><head><style>${faces}
body { width: 1200px; height: 630px; background: #f4f7fa; color: #0b0f14; font-family: Plex; padding: 72px 80px; display: flex; flex-direction: column; justify-content: space-between; }
.k { font-size: 22px; letter-spacing: .14em; text-transform: uppercase; color: #4b5768; display: flex; gap: 18px; align-items: center; }
.k i { display: block; width: 44px; height: 2px; background: #0a7558; }
h1 { font-family: Fraunces; font-weight: 400; font-size: 104px; line-height: .98; letter-spacing: -.012em; word-spacing: .04em; font-variation-settings: 'opsz' 144; max-width: 15ch; }
em { color: #0a7558; }
.f { display: flex; justify-content: space-between; align-items: end; border-top: 1px solid #cdd5df; padding-top: 24px; font-size: 26px; }
.n { font-family: Fraunces; font-size: 34px; }
</style></head><body>
<p class="k"><i></i>Independent software developer · Lebanon</p>
<h1>Software of <em>every kind,</em> built for daily use.</h1>
<div class="f"><span class="n">Omar Shanaa</span><span style="color:#4b5768">Desktop · Web · Point of sale</span></div>
</body></html>`;

const icon = `<!doctype html><html><head><style>${faces}
body { width: 180px; height: 180px; background: #f4f7fa; display: grid; place-items: center; }
span { font-family: Fraunces; font-style: italic; font-size: 104px; color: #0b0f14; line-height: 1; transform: translateY(-6px); }
b { position: absolute; top: 34px; right: 34px; width: 18px; height: 18px; border-radius: 50%; background: #0a7558; }
</style></head><body><span>O</span><b></b></body></html>`;

const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ deviceScaleFactor: 1 });

await page.setViewportSize({ width: 1200, height: 630 });
await page.setContent(og, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: resolve(root, 'public/og.png') });

await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(icon, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: resolve(root, 'public/apple-touch-icon.png') });

await browser.close();
console.log('Generated public/og.png, public/apple-touch-icon.png');
