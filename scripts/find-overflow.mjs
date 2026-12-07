// Lists the elements that stick out past the viewport. Usage: node scripts/find-overflow.mjs /path/ 768
import { chromium } from 'playwright';
const [path = '/', width = '375'] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: Number(width), height: 900 } });
await p.goto((process.env.BASE ?? 'http://localhost:4321') + path, { waitUntil: 'networkidle' });
const r = await p.evaluate(() => {
  const w = document.documentElement.clientWidth;
  return [...document.querySelectorAll('body *')]
    .filter((el) => { const x = el.getBoundingClientRect(); return x.right > w + 1 || x.left < -1; })
    .slice(0, 12)
    .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} right=${Math.round(el.getBoundingClientRect().right)} text="${(el.textContent || '').trim().slice(0, 40)}"`);
});
console.log(r.join('\n') || 'none');
await b.close();
