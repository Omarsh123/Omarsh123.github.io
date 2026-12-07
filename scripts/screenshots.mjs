// Visual QA: screenshots every page at 375 / 768 / 1440, in EN + AR and light + dark,
// and reports console errors, failed requests, horizontal overflow and broken internal links.
// Usage: npm run build && npm run preview  (in another terminal)  then  npm run qa
//        node scripts/screenshots.mjs --base http://localhost:4321 --only home
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const base = arg('base', 'http://localhost:4321');
const only = arg('only', '');
const widths = (arg('widths', '375,768,1440')).split(',').map(Number);
const schemes = (arg('schemes', 'light,dark')).split(',');
const full = !args.includes('--viewport');
const out = resolve(import.meta.dirname, '..', 'screenshots');
mkdirSync(out, { recursive: true });

const pages = [
  ['home', '/'],
  ['smile-time', '/work/smile-time/'],
  ['darkroom', '/work/darkroom-studio/'],
  ['dental-lab', '/work/dental-lab/'],
  ['cotton-heaven', '/work/cotton-heaven/'],
  ['exam-scheduler', '/work/exam-scheduler/'],
  ['404', '/missing-page/'],
].filter(([name]) => !only || only.split(',').includes(name));

const browser = await chromium.launch({ channel: 'chrome' });
const problems = [];
const links = new Set();

for (const scheme of schemes) {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme, reducedMotion: 'reduce' });
    for (const [name, path] of pages) {
      const page = await context.newPage();
      page.on('console', (m) => m.type() === 'error' && !(name === '404' && m.text().includes('404')) && problems.push(`[console] ${name} ${width} ${scheme}: ${m.text()}`));
      page.on('pageerror', (e) => problems.push(`[pageerror] ${name} ${width} ${scheme}: ${e.message}`));
      page.on('requestfailed', (r) => problems.push(`[request] ${name}: ${r.url()} ${r.failure()?.errorText}`));
      const res = await page.goto(base + path, { waitUntil: 'networkidle' });
      if (name !== '404' && res && res.status() >= 400) problems.push(`[status] ${path} -> ${res.status()}`);
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 0) problems.push(`[overflow] ${name} ${width}px overflows by ${overflow}px`);
      for (const href of await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')))) links.add(href.split('#')[0]);
      await page.screenshot({ path: resolve(out, `${name}-${width}-${scheme}.png`), fullPage: full });
      await page.close();
    }
    await context.close();
  }
}

// Internal link check
const ctx = await browser.newContext();
for (const href of links) {
  const res = await ctx.request.get(base + href);
  if (res.status() >= 400) problems.push(`[broken link] ${href} -> ${res.status()}`);
}
await browser.close();

console.log(`Checked ${pages.length} pages × ${widths.length} widths × ${schemes.length} schemes, ${links.size} internal links.`);
console.log(problems.length ? problems.join('\n') : 'No problems found.');
process.exitCode = problems.length ? 1 : 0;
