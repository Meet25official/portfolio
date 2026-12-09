const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function testPortfolio() {
  console.log('Starting Playwright automated tests...');
  const systemChrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  const browser = await chromium.launch({
    headless: true,
    executablePath: systemChrome,
  });

  const consoleErrors = [];

  // 1. Desktop Test (1440x900)
  console.log('\n--- 1. Testing Desktop Viewport (1440x900) ---');
  const desktopContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const desktopPage = await desktopContext.newPage();
  desktopPage.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(`[Desktop Console Error] ${msg.text()}`);
    }
  });

  await desktopPage.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  // Check horizontal overflow
  const desktopOverflow = await desktopPage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
  console.log('Desktop scroll width check:', desktopOverflow);

  // Take screenshot
  const desktopScreenshotPath = path.join(__dirname, '../public/screenshot-desktop.png');
  await desktopPage.screenshot({ path: desktopScreenshotPath, fullPage: false });
  console.log('Captured desktop screenshot:', desktopScreenshotPath);

  // Check video element
  const videoState = await desktopPage.evaluate(() => {
    const v = document.querySelector('video');
    return {
      exists: Boolean(v),
      paused: v ? v.paused : true,
      muted: v ? v.muted : true,
      sources: v ? Array.from(v.querySelectorAll('source')).map(s => ({ src: s.src, type: s.type })) : []
    };
  });
  console.log('Hero video state:', videoState);

  // Test sound toggle button
  const soundBtn = await desktopPage.$('button[aria-label*="audio" i], button[aria-label*="sound" i]');
  if (soundBtn) {
    const ariaBefore = await soundBtn.getAttribute('aria-label');
    await soundBtn.click();
    const ariaAfter = await soundBtn.getAttribute('aria-label');
    console.log(`Sound button toggle: "${ariaBefore}" -> "${ariaAfter}"`);
  }

  // Test ID card flip (use force: true or keyboard because pendulum is continuously swaying)
  const idCard = await desktopPage.$('.card-wrapper');
  if (idCard) {
    await idCard.click({ force: true });
    await desktopPage.waitForTimeout(400);
    const isFlipped = await desktopPage.evaluate(() => {
      const inner = document.querySelector('.card-inner');
      return inner && inner.classList.contains('is-flipped');
    });
    console.log('ID card flip triggered on click:', isFlipped);

    // Test flipping back with Enter key
    await idCard.focus();
    await desktopPage.keyboard.press('Enter');
    await desktopPage.waitForTimeout(400);
    const isFlippedBack = await desktopPage.evaluate(() => {
      const inner = document.querySelector('.card-inner');
      return inner && !inner.classList.contains('is-flipped');
    });
    console.log('ID card flipped back on Enter key:', isFlippedBack);
  }

  await desktopContext.close();

  // 2. Mobile Test (390x844)
  console.log('\n--- 2. Testing Mobile Viewport (390x844) ---');
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const mobilePage = await mobileContext.newPage();
  mobilePage.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(`[Mobile Console Error] ${msg.text()}`);
    }
  });

  await mobilePage.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  // Check mobile overflow
  const mobileOverflow = await mobilePage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
  console.log('Mobile scroll width check:', mobileOverflow);

  // Take screenshot
  const mobileScreenshotPath = path.join(__dirname, '../public/screenshot-mobile.png');
  await mobilePage.screenshot({ path: mobileScreenshotPath, fullPage: false });
  console.log('Captured mobile screenshot:', mobileScreenshotPath);

  // Test Mobile Menu open
  const menuBtn = await mobilePage.$('button[aria-label="Open navigation menu"]');
  if (menuBtn) {
    await menuBtn.click();
    await mobilePage.waitForTimeout(400);
    const menuOpen = await mobilePage.evaluate(() => {
      return document.body.style.overflow === 'hidden';
    });
    console.log('Mobile menu opened and body scroll locked:', menuOpen);
  }

  await mobileContext.close();
  await browser.close();

  console.log('\n--- Console Errors Check ---');
  if (consoleErrors.length === 0) {
    console.log('✓ Zero console errors recorded across desktop and mobile!');
  } else {
    console.log('Console errors found:', consoleErrors);
  }

  console.log('\n--- Final Verification Summary ---');
  const success =
    !desktopOverflow.hasOverflow &&
    !mobileOverflow.hasOverflow &&
    consoleErrors.length === 0;

  console.log(`All Quality Checks Passed: ${success ? 'YES ✓' : 'NO ✗'}`);
}

testPortfolio().catch((err) => {
  console.error('Test execution error:', err);
  process.exit(1);
});
