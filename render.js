// Renders every <section class="art"> in an HTML file to <outdir>/<id>.png at 2x.
// Usage: node render.js [file.html] [outdir]   (defaults: assets.html out)
const { chromium } = require('playwright');
const { mkdirSync } = require('node:fs');

const dir = __dirname + '/';
const file = process.argv[2] || 'assets.html', out = process.argv[3] || 'out';
(async () => {
mkdirSync(dir + out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 2100, height: 1200 } });
await page.goto('file://' + dir + file, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const ids = await page.$$eval('section.art', els => els.map(e => e.id));
for (const id of ids) {
  await page.locator('#' + id).screenshot({ path: `${dir}${out}/${id}.png` });
  console.log(out + '/' + id + '.png');
}
await browser.close();
})();
