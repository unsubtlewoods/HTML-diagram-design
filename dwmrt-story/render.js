// node render.js -> dwmrt-story.png (1080x1920, Instagram story size)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + __dirname + '/story.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.locator('#dwmrt-story').screenshot({ path: __dirname + '/dwmrt-story.png' });
  await b.close();
})();
