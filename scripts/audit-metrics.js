const { chromium } = require('playwright');

async function audit() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  const metrics = await page.evaluate(() => {
    const all = Array.from(document.querySelectorAll('*'));
    
    // 1. Font families
    const fontFamilies = new Set();
    all.forEach(el => {
      const ff = window.getComputedStyle(el).fontFamily;
      if (ff && el.innerText && el.innerText.trim()) {
        fontFamilies.add(ff);
      }
    });

    // 2. Button styles
    const buttons = Array.from(document.querySelectorAll('button, a[role="button"], .btn-primary, .btn-secondary, [role="button"]'));
    const buttonStyles = new Set();
    const buttonDetails = [];
    buttons.forEach(b => {
      const cs = window.getComputedStyle(b);
      const styleSig = `${cs.backgroundColor}|${cs.color}|${cs.borderRadius}|${cs.padding}|${cs.border}|${cs.fontSize}`;
      buttonStyles.add(styleSig);
      buttonDetails.push({
        text: (b.innerText || b.getAttribute('aria-label') || '').slice(0, 30),
        tag: b.tagName,
        className: b.className,
        styleSig
      });
    });

    // 3. Font sizes
    const fontSizes = new Set();
    all.forEach(el => {
      if (el.innerText && el.innerText.trim()) {
        const fs = window.getComputedStyle(el).fontSize;
        fontSizes.add(fs);
      }
    });

    // 4. Border radii
    const borderRadii = new Set();
    all.forEach(el => {
      const br = window.getComputedStyle(el).borderRadius;
      if (br && br !== '0px') {
        borderRadii.add(br);
      }
    });

    return {
      fontFamilies: Array.from(fontFamilies),
      buttonStylesCount: buttonStyles.size,
      buttonDetails,
      fontSizes: Array.from(fontSizes).sort((a,b) => parseFloat(a) - parseFloat(b)),
      borderRadii: Array.from(borderRadii),
    };
  });

  console.log('--- FONT FAMILIES ---');
  console.log(metrics.fontFamilies);

  console.log('--- BUTTON STYLES COUNT ---');
  console.log(metrics.buttonStylesCount);
  console.log(metrics.buttonDetails.slice(0, 15));

  console.log('--- FONT SIZES ---');
  console.log(metrics.fontSizes);

  console.log('--- BORDER RADII ---');
  console.log(metrics.borderRadii);

  await browser.close();
}

audit();
