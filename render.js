// Renders every <section class="art"> in an HTML file to <outdir>/<id>.png at 2x.
// Usage: node render.js [file.html] [outdir]   (defaults: assets.html generated-assets)
// Files are sorted into a subfolder by id prefix (SORT below); other ids go in <outdir> itself.
const { chromium } = require('playwright');
const { mkdirSync } = require('node:fs');

const dir = __dirname + '/';
const file = process.argv[2] || 'assets.html', out = process.argv[3] || 'generated-assets';
const SORT = [['xmas-', 'christmas'], ['poster-', 'print'], ['board-', 'print'], ['feed-', 'instagram-feed'], ['story-', 'stories'], ['fb-', 'facebook'], ['pfp-', 'profile-pictures']];
const sub = id => (SORT.find(([p]) => id.startsWith(p)) || [, ''])[1];
(async () => {
mkdirSync(dir + out, { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 2100, height: 1200 } });
await page.goto('file://' + dir + file, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const ids = await page.$$eval('section.art', els => els.map(e => e.id));
for (const id of ids) {
  const rel = [out, sub(id), id + '.png'].filter(Boolean).join('/');
  mkdirSync(dir + rel.replace(/[^/]+$/, ''), { recursive: true });
  await page.locator('#' + id).screenshot({ path: dir + rel });
  console.log(rel);
}
await browser.close();
})();
