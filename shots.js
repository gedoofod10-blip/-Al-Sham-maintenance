const launch = require('./launch');
const FILE = 'file:///home/user/sandbox/dist/index.html';
const [,, name, w, h, mobile, ...sels] = process.argv;
(async () => {
  const browser = await launch();
  const ctx = await browser.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1, isMobile: mobile === '1', hasTouch: mobile === '1', locale: 'ar-EG' });
  const page = await ctx.newPage();
  await page.goto(FILE, { waitUntil: 'load' }); await page.waitForTimeout(1200);
  await page.addStyleTag({ content: 'nav[aria-label="شريط التواصل السريع"], a[aria-label="احجز عبر واتساب"]{display:none!important}' });
  for (const s of sels) {
    const loc = s === 'viewport' ? null : page.locator(s).first();
    if (loc) await loc.scrollIntoViewIfNeeded(); await page.waitForTimeout(700);
    const file = `/home/user/sandbox/shots/${name}-${s.replace(/[^a-z]/gi,'')}.jpg`;
    if (loc) await loc.screenshot({ path: file, type: 'jpeg', quality: 70 }); else await page.screenshot({ path: file, type: 'jpeg', quality: 70 });
    console.log(file);
  }
  await browser.close();
})();
