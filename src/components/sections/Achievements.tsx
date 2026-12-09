'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ACHIEVEMENTS } from '@/lib/data';

export function Achievements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [containerHeight, setContainerHeight] = useState('3200px');

  // Track animation state for each card's easeOutQuart count-up
  const [animatedCards, setAnimatedCards] = useState<boolean[]>(
    ACHIEVEMENTS.map(() => false)
  );
  const [counterValues, setCounterValues] = useState<number[]>(
    ACHIEVEMENTS.map(() => 0)
  );

  // Measure exact track scroll width and configure 1:1 vertical scroll travel
  const updateMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    // Exact horizontal travel to bring the entire track to its final position
    const maxHorizontal = Math.max(0, track.scrollWidth - window.innerWidth);
    // 1:1 travel distance: as soon as horizontal cards finish, section unpins into Contact
    const totalTravel = maxHorizontal;
    setContainerHeight(`${window.innerHeight + totalTravel}px`);
  }, []);

  useEffect(() => {
    updateMetrics();
    window.addEventListener('resize', updateMetrics);
    return () => window.removeEventListener('resize', updateMetrics);
  }, [updateMetrics]);

  // Pinned Horizontal Scroll Handler
  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const container = containerRef.current;
        const track = trackRef.current;
        if (!container || !track) return;

        const rect = container.getBoundingClientRect();
        const totalTravel = container.offsetHeight - window.innerHeight;

        if (totalTravel <= 0) return;

        // Current scroll within the pinned section: 0.0 to 1.0
        const current = -rect.top;
        const p = Math.min(1, Math.max(0, current / totalTravel));
        setScrollProgress(p);

        // Maximum horizontal travel distance
        const maxHorizontal = Math.max(0, track.scrollWidth - window.innerWidth);
        const translateX = p * maxHorizontal;
        track.style.transform = `translateX(-${translateX}px)`;

        // Identify which card is nearest viewport center and trigger individual count-ups
        const cards = track.querySelectorAll('.achievement-card');
        const viewCenter = window.innerWidth / 2;
        let minDistance = Infinity;
        let closestIdx = 0;

        cards.forEach((card, idx) => {
          const cardRect = card.getBoundingClientRect();
          const cardCenter = cardRect.left + cardRect.width / 2;
          const dist = Math.abs(viewCenter - cardCenter);

          if (dist < minDistance) {
            minDistance = dist;
            closestIdx = idx;
          }

          // Trigger number animation the moment card enters visible viewport
          if (cardRect.left < window.innerWidth * 0.95 && cardRect.right > 0) {
            setAnimatedCards((prev) => {
              if (prev[idx]) return prev;
              const next = [...prev];
              next[idx] = true;
              return next;
            });
          }
        });

        setActiveCardIndex(closestIdx);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // easeOutQuart Count-Up Animation (1.4s duration per card)
  useEffect(() => {
    const easeOutQuart = (x: number) => 1 - Math.pow(1 - x, 4);
    const duration = 1400; // 1.4s
    const startTimes: { [idx: number]: number } = {};
    let rafId: number;

    const animateAll = (now: number) => {
      let isAnyRunning = false;

      setCounterValues((prevValues) => {
        const nextValues = [...prevValues];

        animatedCards.forEach((isTriggered, idx) => {
          if (!isTriggered) return;

          if (startTimes[idx] === undefined) {
            startTimes[idx] = now;
          }

          const elapsed = now - startTimes[idx];
          const progress = Math.min(1, elapsed / duration);
          const eased = easeOutQuart(progress);
          const target = ACHIEVEMENTS[idx].numberValue;

          nextValues[idx] = target * eased;

          if (progress < 1) {
            isAnyRunning = true;
          } else {
            nextValues[idx] = target;
          }
        });

        return nextValues;
      });

      if (isAnyRunning) {
        rafId = requestAnimationFrame(animateAll);
      }
    };

    rafId = requestAnimationFrame(animateAll);
    return () => cancelAnimationFrame(rafId);
  }, [animatedCards]);

  // Touch Swipe Panning for Mobile/Tablet
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let touchStartX = 0;
    let touchStartY = 0;

    const onTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      const deltaX = touchStartX - e.touches[0].clientX;
      const deltaY = touchStartY - e.touches[0].clientY;

      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
        window.scrollBy({ top: deltaX * 1.1, behavior: 'auto' });
        touchStartX = e.touches[0].clientX;
      }
    };

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });

    return () => {
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
    };
  }, []);

  // Trackpad Horizontal Wheel Support
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 5) {
      window.scrollBy({ top: e.deltaX, behavior: 'auto' });
    }
  };

  // True Document Offset Navigation for Arrow Buttons
  const scrollToCard = (targetIdx: number) => {
    const container = containerRef.current;
    if (!container) return;

    const boundedIdx = Math.max(0, Math.min(ACHIEVEMENTS.length - 1, targetIdx));
    const containerRect = container.getBoundingClientRect();
    const containerDocTop = containerRect.top + window.scrollY;
    const totalTravel = container.offsetHeight - window.innerHeight;

    const targetY = containerDocTop + (boundedIdx / (ACHIEVEMENTS.length - 1)) * totalTravel;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const formatDisplay = (val: number, original: string) => {
    if (original.includes('.')) {
      return val.toFixed(2);
    }
    return Math.round(val).toString().padStart(2, '0');
  };

  return (
    <div
      id="achievements"
      ref={containerRef}
      className="relative w-full"
      style={{
        height: containerHeight,
      }}
      onWheel={handleWheel}
    >
      {/* Sticky Viewport Container: Stays pinned at top: 0 during horizontal travel */}
      <section className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-between py-8 sm:py-12">
        {/* Section Header: Title, Controls, Progress */}
        <div className="content-shell mb-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[rgba(13,13,13,0.08)]">
            <div>
              <div className="tag-mono mb-2">06 — Achievements</div>
              <h2 className="heading-display text-2xl sm:text-3xl md:text-4xl text-[#0d0d0d]">
                Verified milestones & <span className="serif-accent">metrics.</span>
              </h2>
            </div>

            {/* Navigation Arrows + Progress Bar */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2" role="group" aria-label="Milestones navigation">
                <button
                  type="button"
                  aria-label="Previous milestone"
                  disabled={activeCardIndex === 0}
                  onClick={() => scrollToCard(activeCardIndex - 1)}
                  className="w-10 h-10 rounded-full border border-[rgba(13,13,13,0.18)] flex items-center justify-center font-mono text-sm text-[#0d0d0d] transition-colors disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#0d0d0d] hover:text-white focus-visible:outline-2 focus-visible:outline-[#0d0d0d]"
                >
                  <span aria-hidden="true">←</span>
                </button>
                <button
                  type="button"
                  aria-label="Next milestone"
                  disabled={activeCardIndex >= ACHIEVEMENTS.length - 1}
                  onClick={() => scrollToCard(activeCardIndex + 1)}
                  className="w-10 h-10 rounded-full border border-[rgba(13,13,13,0.18)] flex items-center justify-center font-mono text-sm text-[#0d0d0d] transition-colors disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#0d0d0d] hover:text-white focus-visible:outline-2 focus-visible:outline-[#0d0d0d]"
                >
                  <span aria-hidden="true">→</span>
                </button>
              </div>

              <div className="w-36 sm:w-44 flex flex-col gap-1.5">
                <div className="flex justify-between font-mono text-xs text-[#5c5a55]">
                  <span>
                    CARD {String(activeCardIndex + 1).padStart(2, '0')}/
                    {String(ACHIEVEMENTS.length).padStart(2, '0')}
                  </span>
                  <span>{Math.round(scrollProgress * 100)}%</span>
                </div>
                <div className="w-full h-1.5 bg-[rgba(13,13,13,0.08)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0d0d0d] rounded-full origin-left transition-all duration-75"
                    style={{ width: `${scrollProgress * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sliding Card Track (Hardware-accelerated horizontal translation) */}
        <div className="w-full overflow-visible my-auto py-4">
          <div
            ref={trackRef}
            className="flex items-center gap-6 sm:gap-8 px-[max(var(--gutter),calc((100vw-1320px)/2+var(--gutter)))] will-change-transform"
          >
            {ACHIEVEMENTS.map((item, index) => {
              const isCenter = activeCardIndex === index;

              return (
                <div
                  key={item.index}
                  className={`achievement-card shrink-0 rounded-[28px] bg-[#ffffff] p-7 sm:p-9 flex flex-col justify-between relative transition-all duration-500 select-none ${
                    isCenter
                      ? '-translate-y-3 shadow-[0_32px_64px_-20px_rgba(13,13,13,0.18)] ring-1 ring-[rgba(13,13,13,0.08)]'
                      : 'translate-y-0 shadow-[0_16px_36px_-16px_rgba(13,13,13,0.06)] ring-1 ring-[rgba(13,13,13,0.05)]'
                  }`}
                  style={{
                    width: 'clamp(320px, 40vw, 540px)',
                    height: 'clamp(270px, 36vh, 320px)',
                  }}
                >
                  {/* Soft Brand-Tint Glow */}
                  <div
                    aria-hidden="true"
                    className={`absolute -top-10 -right-10 w-48 h-48 rounded-full blur-3xl pointer-events-none transition-opacity duration-500 ${
                      isCenter ? 'opacity-25' : 'opacity-10'
                    }`}
                    style={{ backgroundColor: item.brandColor }}
                  />

                  {/* Top: 72px Authentic Logo Emblem Tile + Index */}
                  <div className="flex items-center justify-between relative z-10">
                    <div className="w-[72px] h-[72px] rounded-2xl bg-[#f8f7f5] border border-[rgba(13,13,13,0.06)] flex items-center justify-center p-3 shadow-inner">
                      <AchievementEmblem index={index} />
                    </div>

                    <div className="font-mono text-xs font-semibold text-[#5c5a55]">
                      {item.index}
                    </div>
                  </div>

                  {/* Bottom: Label, Caption & Huge Number with easeOutQuart Count-Up */}
                  <div className="flex items-end justify-between relative z-10 pt-4 border-t border-[rgba(13,13,13,0.06)]">
                    <div className="max-w-[65%]">
                      <div className="font-mono text-xs uppercase tracking-wider text-[#5c5a55] mb-1">
                        {item.label}
                      </div>
                      <h3 className="font-bold text-lg sm:text-xl text-[#0d0d0d] tracking-tight leading-tight">
                        {item.caption}
                      </h3>
                      <p className="text-xs text-[#5c5a55] mt-1 font-mono leading-relaxed">
                        {item.detail}
                      </p>
                    </div>

                    {/* Huge tabular number */}
                    <div className="text-right">
                      <span className="font-mono font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tighter text-[#0d0d0d] tabular-nums leading-none">
                        {formatDisplay(counterValues[index], item.displayNumber)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Ending Milestone Card ("and counting →") */}
            <div
              className="shrink-0 rounded-[28px] border-2 border-dashed border-[rgba(13,13,13,0.18)] bg-white/50 p-8 flex flex-col justify-between items-center text-center select-none"
              style={{
                width: 'clamp(280px, 28vw, 380px)',
                height: 'clamp(270px, 36vh, 320px)',
              }}
            >
              <div className="w-12 h-12 rounded-full border border-[rgba(13,13,13,0.18)] flex items-center justify-center font-mono text-lg text-[#0d0d0d]">
                ∞
              </div>

              <div>
                <span className="font-mono text-xs text-[#5c5a55] uppercase tracking-wider block mb-1">
                  Continuously Advancing
                </span>
                <div className="font-bold text-xl text-[#0d0d0d] font-mono">
                  and counting →
                </div>
              </div>

              <div className="text-xs text-[#5c5a55] font-mono">
                Updated from Résumé
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Helper Bar */}
        <div className="content-shell">
          <div className="flex items-center justify-between text-xs text-[#5c5a55] font-mono">
            <span>Scroll vertically or swipe cards to navigate</span>
            <span>06 / 06 Metric Highlights</span>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * High-Craft SVG Emblems for Verified Résumé Milestones
 */
function AchievementEmblem({ index }: { index: number }) {
  switch (index) {
    case 0:
      // Academic Degree / Graduation Mortarboard (B.E. Computer Engineering · CGPA 8.68)
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 1:
      // Polytechnic Academic Medal (Diploma in Computer Engineering · CGPA 7.64)
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case 2:
      // Professional Internships (Prodigy Info Tech & Brainy Beam)
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case 3:
      // Oracle Cloud AI & Full Stack Certifications
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      );
    case 4:
      // Production Code Projects (AI Habit Tracker & Billing System)
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 5:
      // Spoken Multilingual Languages (Gujarati, Hindi, English)
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" x2="22" y1="12" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    default:
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0d0d0d" strokeWidth="1.75">
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}
