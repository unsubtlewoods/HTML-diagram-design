// node render.js -> striders-u8-u11-coaches.png (1024x1024, WhatsApp group icon)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
  await p.goto('file://' + __dirname + '/icon.html');
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(300);
  await p.locator('#icon').screenshot({ path: __dirname + '/striders-u8-u11-coaches.png' });
  await b.close();
})();
