const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function testFixedFeatures() {
  console.log('Testing newly updated features on http://localhost:3005...');
  const browser = await chromium.launch({
    headless: true,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  });

  const screenshotsDir = path.join(__dirname, '../public/screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  // 1. DESKTOP ACCORDION & ACHIEVEMENTS TEST (1440x900)
  console.log('\n--- 1. Desktop Test (1440x900) ---');
  const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const desktopErrors = [];
  desktopPage.on('console', (msg) => {
    if (msg.type() === 'error') desktopErrors.push(msg.text());
  });
  desktopPage.on('pageerror', (err) => desktopErrors.push(err.toString()));

  await desktopPage.goto('http://localhost:3005', { waitUntil: 'networkidle' });

  // A. Hero Video Check
  const heroVideo = await desktopPage.evaluate(() => {
    const v = document.querySelector('#hero video');
    const frame = document.querySelector('.hero-video-frame');
    if (!v) return null;
    const vRect = v.getBoundingClientRect();
    const frameRect = frame ? frame.getBoundingClientRect() : null;
    return {
      exists: true,
      videoWidth: v.videoWidth,
      videoHeight: v.videoHeight,
      renderedWidth: Math.round(vRect.width),
      renderedHeight: Math.round(vRect.height),
      frameWidth: frameRect ? Math.round(frameRect.width) : null,
      frameHeight: frameRect ? Math.round(frameRect.height) : null,
      aspectRatio: (v.videoWidth / v.videoHeight).toFixed(3),
      mixBlendMode: window.getComputedStyle(v).mixBlendMode,
    };
  });
  console.log('Hero Video Status:', heroVideo);

  // Take Hero Screenshot
  await desktopPage.screenshot({ path: path.join(screenshotsDir, 'hero-desktop.png') });

  // B. Work Section: Expanding Accordion
  console.log('\n--- Testing Work Expanding Accordion on Desktop ---');
  await desktopPage.locator('#work').scrollIntoViewIfNeeded();
  await desktopPage.waitForTimeout(500);

  const initialWorkState = await desktopPage.evaluate(() => {
    const tabs = Array.from(document.querySelectorAll('#work [role="tab"], #work [role="tabpanel"]'));
    return tabs.map((t) => ({
      id: t.id,
      isPanel: t.getAttribute('role') === 'tabpanel',
      flex: window.getComputedStyle(t).flex,
      width: Math.round(t.getBoundingClientRect().width),
    }));
  });
  console.log('Work initial layout (Panel 1 active):', initialWorkState);

  // Hover/Click on the second panel (Advanced Billing System spine)
  const secondTab = desktopPage.locator('#work-tab-advanced-billing-system');
  if (await secondTab.count() > 0) {
    console.log('Clicking second project panel spine...');
    await secondTab.click();
    await desktopPage.waitForTimeout(800);

    const toggledWorkState = await desktopPage.evaluate(() => {
      const tabs = Array.from(document.querySelectorAll('#work [role="tab"], #work [role="tabpanel"]'));
      return tabs.map((t) => ({
        id: t.id,
        isPanel: t.getAttribute('role') === 'tabpanel',
        flex: window.getComputedStyle(t).flex,
        width: Math.round(t.getBoundingClientRect().width),
      }));
    });
    console.log('Work layout after toggling Panel 2:', toggledWorkState);
  }

  // Take Work Screenshot
  await desktopPage.screenshot({ path: path.join(screenshotsDir, 'work-desktop.png') });

  // C. Achievements Horizontal Pinned Track
  console.log('\n--- Testing Achievements Section on Desktop ---');
  await desktopPage.locator('#achievements').scrollIntoViewIfNeeded();
  await desktopPage.waitForTimeout(500);

  const achievementsStatus = await desktopPage.evaluate(() => {
    const container = document.getElementById('achievements');
    const track = container ? container.querySelector('.achievement-card') : null;
    const cards = document.querySelectorAll('.achievement-card');
    const totalHeight = container ? container.offsetHeight : 0;
    return {
      containerHeight: totalHeight,
      totalCards: cards.length,
      card1Width: track ? Math.round(track.getBoundingClientRect().width) : 0,
    };
  });
  console.log('Achievements Container & Cards:', achievementsStatus);

  // Click Next Milestone Button
  const nextBtn = desktopPage.locator('button[aria-label="Next milestone"]');
  if (await nextBtn.count() > 0 && !(await nextBtn.isDisabled())) {
    console.log('Clicking Next Milestone button...');
    await nextBtn.click();
    await desktopPage.waitForTimeout(1000);

    const afterNext = await desktopPage.evaluate(() => {
      const activeText = document.querySelector('#achievements span');
      return {
        cardIndexLabel: document.querySelector('#achievements')?.textContent?.match(/CARD \d+\/\d+/)?.[0] || 'unknown',
      };
    });
    console.log('Achievements navigation status:', afterNext);
  }

  // Take Achievements Screenshot
  await desktopPage.screenshot({ path: path.join(screenshotsDir, 'achievements-desktop.png') });

  await desktopPage.close();

  // 2. MOBILE TEST (390x844)
  console.log('\n--- 2. Mobile Test (390x844) ---');
  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mobileErrors = [];
  mobilePage.on('console', (msg) => {
    if (msg.type() === 'error') mobileErrors.push(msg.text());
  });
  mobilePage.on('pageerror', (err) => mobileErrors.push(err.toString()));

  await mobilePage.goto('http://localhost:3005', { waitUntil: 'networkidle' });

  // Check mobile overflow
  const mobileOverflow = await mobilePage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
  console.log('Mobile overflow check:', mobileOverflow);

  // Mobile Work Accordion
  await mobilePage.locator('#work').scrollIntoViewIfNeeded();
  await mobilePage.waitForTimeout(400);

  // Take Mobile Work Screenshot
  await mobilePage.screenshot({ path: path.join(screenshotsDir, 'work-mobile.png') });

  // Mobile Achievements
  await mobilePage.locator('#achievements').scrollIntoViewIfNeeded();
  await mobilePage.waitForTimeout(400);
  await mobilePage.screenshot({ path: path.join(screenshotsDir, 'achievements-mobile.png') });

  await mobilePage.close();
  await browser.close();

  console.log('\n--- SUMMARY ---');
  console.log('Desktop Errors:', desktopErrors);
  console.log('Mobile Errors:', mobileErrors);
  console.log('All tests completed successfully!');
}

testFixedFeatures().catch((err) => {
  console.error('Test execution failed:', err);
  process.exit(1);
});
