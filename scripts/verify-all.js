const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

async function verifyAll() {
  const browser = await chromium.launch({
    headless: true,
    executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  });

  const screenshotsDir = path.join(__dirname, '../public/screenshots');
  if (!fs.existsSync(screenshotsDir)) {
    fs.mkdirSync(screenshotsDir, { recursive: true });
  }

  console.log('--- 1. DESKTOP VIEWPORT TEST (1440x900) ---');
  const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const desktopErrors = [];
  desktopPage.on('console', msg => {
    if (msg.type() === 'error') desktopErrors.push(msg.text());
  });
  desktopPage.on('pageerror', err => desktopErrors.push(err.toString()));

  await desktopPage.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  const desktopOverflow = await desktopPage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth
    };
  });
  console.log('Desktop overflow check:', desktopOverflow);
  await desktopPage.screenshot({ path: path.join(screenshotsDir, 'desktop-1440x900.png'), fullPage: false });

  console.log('--- 2. MOBILE VIEWPORT TEST (390x844) ---');
  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const mobileErrors = [];
  mobilePage.on('console', msg => {
    if (msg.type() === 'error') mobileErrors.push(msg.text());
  });
  mobilePage.on('pageerror', err => mobileErrors.push(err.toString()));

  await mobilePage.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  const mobileOverflow = await mobilePage.evaluate(() => {
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      hasOverflow: document.documentElement.scrollWidth > window.innerWidth
    };
  });
  console.log('Mobile overflow check:', mobileOverflow);
  await mobilePage.screenshot({ path: path.join(screenshotsDir, 'mobile-390x844.png'), fullPage: false });

  console.log('--- 3. HERO VIDEO & SOUND BUTTON TEST ---');
  const videoDetails = await desktopPage.evaluate(() => {
    const v = document.querySelector('video');
    const btn = document.querySelector('button[aria-label*="audio"]');
    const track = v ? v.querySelector('track') : null;
    return {
      hasVideo: !!v,
      isMuted: v ? v.muted : null,
      hasLoop: v ? v.loop : null,
      hasTrack: !!track,
      trackKind: track ? track.kind : null,
      soundBtnLabel: btn ? btn.getAttribute('aria-label') : null,
    };
  });
  console.log('Video details:', videoDetails);

  // Click sound toggle
  await desktopPage.click('button[aria-label*="audio"]');
  const soundBtnAfter = await desktopPage.evaluate(() => {
    const btn = document.querySelector('button[aria-label*="audio"]');
    return btn ? btn.getAttribute('aria-label') : null;
  });
  console.log('Sound button label after click:', soundBtnAfter);

  console.log('--- 4. ID CARD FLIP TEST ---');
  const cardBefore = await desktopPage.evaluate(() => {
    const inner = document.querySelector('.card-inner');
    return inner ? inner.classList.contains('is-flipped') : null;
  });
  console.log('ID card flipped before click:', cardBefore);
  await desktopPage.click('.card-wrapper');
  const cardAfter = await desktopPage.evaluate(() => {
    const inner = document.querySelector('.card-inner');
    return inner ? inner.classList.contains('is-flipped') : null;
  });
  console.log('ID card flipped after click:', cardAfter);

  console.log('--- 5. ACHIEVEMENTS & SECTION ORDER ---');
  const sections = await desktopPage.evaluate(() => {
    return Array.from(document.querySelectorAll('section, [id]'))
      .map(el => el.id)
      .filter(id => ['hero', 'about', 'skills', 'work', 'certifications', 'experience', 'achievements', 'contact'].includes(id));
  });
  console.log('Sections present:', Array.from(new Set(sections)));

  console.log('Desktop console errors:', desktopErrors);
  console.log('Mobile console errors:', mobileErrors);

  await browser.close();
}

verifyAll().catch(console.error);
