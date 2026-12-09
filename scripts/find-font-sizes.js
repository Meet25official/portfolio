const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  const results = await page.evaluate(() => {
    const list = [];
    document.querySelectorAll('*').forEach(el => {
      // Only check leaf or text-bearing elements
      if (el.children.length === 0 && el.textContent && el.textContent.trim()) {
        const fs = window.getComputedStyle(el).fontSize;
        const num = parseFloat(fs);
        if (fs === '13px') {
          list.push({ text: el.textContent.trim().slice(0, 30), tag: el.tagName, class: el.className, fs });
        }
      }
    });
    return list;
  });
  console.log('Total odd elements:', results.length);
  console.log(JSON.stringify(results, null, 2));
  await browser.close();
})();
