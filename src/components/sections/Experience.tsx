'use client';

import React, { useRef, useState, useEffect } from 'react';
import { TIMELINE } from '@/lib/data';
import { scrollToTarget } from '@/lib/scroll';

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackContainerRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeNodes, setActiveNodes] = useState<boolean[]>(
    TIMELINE.map(() => false)
  );
  const [spineHeightPx, setSpineHeightPx] = useState(0);

  // Measure spine drawing height dynamically based on viewport scroll
  useEffect(() => {
    let rafId: number;

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const container = trackContainerRef.current;
        if (!container) return;

        const containerRect = container.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.65; // Spine draws towards 65% of viewport
        const currentDistance = triggerY - containerRect.top;

        const totalHeight = container.offsetHeight;
        const clampedPx = Math.max(0, Math.min(totalHeight, currentDistance));
        setSpineHeightPx(clampedPx);

        // Check each node's exact position relative to the container
        const nextActive = TIMELINE.map((_, idx) => {
          const node = nodeRefs.current[idx];
          if (!node) return false;
          const nodeTop = node.offsetTop + node.offsetHeight / 2;
          return clampedPx >= nodeTop - 10;
        });

        setActiveNodes(nextActive);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="section-pad relative w-full overflow-hidden">
      <div className="content-shell">
        {/* Section Header */}
        <div className="mb-14 sm:mb-16">
          <div className="tag-mono mb-3 rv" style={{ '--i': 0 } as React.CSSProperties}>
            05 — Experience & Education
          </div>
          <h2
            className="heading-display text-3xl sm:text-4xl md:text-5xl text-[#0d0d0d] rv"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            Education and experience as one <span className="serif-accent">path.</span>
          </h2>
          <p className="text-sm text-[#5c5a55] mt-2 max-w-xl font-mono">
            Unified chronological journey: Academic degrees, distinctions, and industry internships.
          </p>
        </div>

        {/* Unified Timeline Grid: 100% Mathematically Centered Line & Circle System */}
        <div ref={trackContainerRef} className="relative w-full">
          {/* 1. Background Spine Track: Starts at center of first node, ends at center of last node */}
          <div
            className="absolute left-[19px] sm:left-[27px] top-[34px] sm:top-[38px] bottom-[34px] sm:bottom-[38px] w-[2px] bg-[rgba(13,13,13,0.12)] rounded-full pointer-events-none"
            aria-hidden="true"
          />

          {/* 2. Active Ink Spine Drawing: Draws down smoothly as user scrolls */}
          <div
            className="absolute left-[19px] sm:left-[27px] top-[34px] sm:top-[38px] w-[2px] bg-[#0d0d0d] rounded-full origin-top pointer-events-none transition-all duration-75 ease-out"
            style={{
              height: `${Math.max(0, spineHeightPx - 34)}px`,
              maxHeight: 'calc(100% - 72px)',
            }}
            aria-hidden="true"
          />

          {/* 3. Timeline Items List */}
          <div className="flex flex-col gap-10 sm:gap-14">
            {TIMELINE.map((item, index) => {
              const isReached = activeNodes[index];

              return (
                <div
                  key={index}
                  className="relative flex items-start gap-4 sm:gap-6 md:gap-8 group"
                >
                  {/* Left Column: Dedicated Node Column (Center is 20px on mobile, 28px on desktop) */}
                  <div
                    ref={(el) => {
                      nodeRefs.current[index] = el;
                    }}
                    className="relative shrink-0 w-10 sm:w-14 flex items-center justify-center pt-6 sm:pt-7"
                  >
                    {/* Circle Node: Perfectly centered on the 2px spine line */}
                    <div
                      aria-hidden="true"
                      className={`relative z-10 w-5 h-5 rounded-full border-2 transition-all duration-500 flex items-center justify-center shadow-sm ${
                        isReached
                          ? 'border-[#0d0d0d] bg-[#0d0d0d] scale-110'
                          : 'border-[#5c5a55] bg-[#f4f2ee] scale-95 group-hover:border-[#0d0d0d]'
                      }`}
                    >
                      {/* Inner Dot */}
                      <div
                        className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
                          isReached ? 'bg-[#ffffff]' : 'bg-[#5c5a55] group-hover:bg-[#0d0d0d]'
                        }`}
                      />
                    </div>

                    {/* Horizontal Connector Branch: Physically joins the circle to the card */}
                    <div
                      aria-hidden="true"
                      className={`absolute right-0 top-[35px] sm:top-[38px] w-2 sm:w-3 md:w-4 h-[1.5px] transition-colors duration-300 ${
                        isReached
                          ? 'bg-[#0d0d0d]'
                          : 'bg-[rgba(13,13,13,0.15)] group-hover:bg-[#0d0d0d]'
                      }`}
                    />
                  </div>

                  {/* Stop Content Card */}
                  <div
                    className={`quiet-card flex-1 p-6 sm:p-8 transition-all duration-500 ${
                      isReached
                        ? 'bg-[#ffffff] shadow-md border-[rgba(13,13,13,0.14)]'
                        : 'bg-[#ffffff] border border-[rgba(13,13,13,0.08)] opacity-95 group-hover:opacity-100 group-hover:shadow-md'
                    }`}
                  >
                    {/* Header Row: Date, Badge & Track Type */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0d0d0d]">
                          {item.year}
                        </span>
                        {item.badge && (
                          <span className="font-mono text-xs uppercase px-2.5 py-0.5 rounded-full bg-[#f4f2ee] text-[#0d0d0d] font-semibold">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      <span className="font-mono text-xs text-[#5c5a55]">
                        {item.type === 'education' ? 'Academic Program' : 'Professional Internship'}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="heading-display text-xl sm:text-2xl text-[#0d0d0d] mb-1">
                      {item.title}
                    </h3>

                    {/* Subtitle / Company / University */}
                    <div className="text-sm font-medium text-[#5c5a55] mb-4">
                      {item.subtitle}
                    </div>

                    {/* Detail Paragraph */}
                    <p className="text-xs sm:text-sm leading-relaxed text-[#3a3a3a]">
                      {item.detail}
                    </p>

                    {/* Bullet Points from Résumé */}
                    {'points' in item && item.points && (
                      <ul className="mt-4 pt-4 border-t border-[rgba(13,13,13,0.06)] flex flex-col gap-2">
                        {item.points.map((pt, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex items-start gap-2.5 text-xs text-[#3a3a3a] leading-relaxed"
                          >
                            <span className="text-[#0d0d0d] mt-1 shrink-0 text-sm">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Ending Milestone: Next — Your team? */}
            <div className="relative flex items-start gap-4 sm:gap-6 md:gap-8 group">
              {/* Left Column Node */}
              <div
                ref={(el) => {
                  nodeRefs.current[TIMELINE.length] = el;
                }}
                className="relative shrink-0 w-10 sm:w-14 flex items-center justify-center pt-6 sm:pt-7"
              >
                {/* Dashed Node Circle */}
                <div
                  aria-hidden="true"
                  className="relative z-10 w-5 h-5 rounded-full border-2 border-dashed border-[#0d0d0d] bg-[#f4f2ee] flex items-center justify-center"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />
                </div>

                {/* Horizontal Connector Branch */}
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-[35px] sm:top-[38px] w-2 sm:w-3 md:w-4 h-[1.5px] bg-[rgba(13,13,13,0.2)] group-hover:bg-[#0d0d0d] transition-colors"
                />
              </div>

              {/* Dashed Card Container */}
              <div className="flex-1 p-6 sm:p-8 rounded-[28px] border-2 border-dashed border-[rgba(13,13,13,0.2)] bg-white/40 flex flex-col sm:flex-row sm:items-center justify-between gap-6 transition-all duration-300 hover:border-[#0d0d0d] hover:bg-white/80">
                <div>
                  <div className="tag-mono text-xs text-[#5c5a55] mb-1">Upcoming Milestone</div>
                  <h3 className="heading-display text-2xl text-[#0d0d0d]">
                    Next — Your <span className="serif-accent">team?</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3a3a3a] mt-1 max-w-lg leading-relaxed">
                    Ready to bring full-stack architecture, API optimization, and AI engineering expertise to high-impact teams.
                  </p>
                </div>

                <button
                  onClick={() => scrollToTarget('#contact', -80)}
                  className="btn-primary shrink-0"
                >
                  Start Conversation →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
