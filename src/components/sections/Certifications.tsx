'use client';

import React from 'react';
import { CERTIFICATIONS } from '@/lib/data';

export function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-[#ffffff] border-y border-[rgba(13,13,13,0.1)] py-24 sm:py-32 relative w-full overflow-hidden"
    >
      <div className="content-shell">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12 items-start">
          {/* Left Column (Sticky Heading & Count) */}
          <div className="lg:sticky lg:top-32 flex flex-col gap-3 rv" style={{ '--i': 0 } as React.CSSProperties}>
            <div className="tag-mono">04 — Certifications</div>
            <h2 className="heading-display text-3xl sm:text-4xl md:text-5xl text-[#0d0d0d]">
              Always <span className="serif-accent">learning.</span>
            </h2>
            <p className="font-mono text-xs text-[#77756f] mt-2">
              {CERTIFICATIONS.length.toString().padStart(2, '0')} industry-accredited certifications & courses.
            </p>
          </div>

          {/* Right Column: Ink-Flood Rows */}
          <div className="flex flex-col divide-y divide-[rgba(13,13,13,0.1)] border-y border-[rgba(13,13,13,0.1)] rv" style={{ '--i': 1 } as React.CSSProperties}>
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.index}
                tabIndex={0}
                role="article"
                aria-label={`${cert.title} by ${cert.issuer}`}
                className="ink-flood-row group relative px-6 sm:px-8 py-8 sm:py-10 flex items-center justify-between cursor-pointer select-none overflow-hidden transition-colors duration-400 focus-visible:outline-2 focus-visible:outline-[#0d0d0d]"
              >
                {/* Background Ink Flood Layer (ScaleX 0 to 1) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#0d0d0d] origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                />

                {/* Content */}
                <div className="relative z-10 flex items-baseline gap-6 sm:gap-10 pr-6">
                  <span className="font-mono text-sm sm:text-base font-semibold text-[#a9a6a0] group-hover:text-[#ffffff] group-focus-visible:text-[#ffffff] transition-colors duration-400">
                    {cert.index}
                  </span>

                  <div>
                    <h3 className="heading-display text-xl sm:text-2xl text-[#0d0d0d] group-hover:text-[#ffffff] group-focus-visible:text-[#ffffff] transition-colors duration-400">
                      {cert.title}
                    </h3>
                    <p className="font-mono text-xs sm:text-sm text-[#77756f] mt-1.5 group-hover:text-[#e0e0e0] group-focus-visible:text-[#e0e0e0] transition-colors duration-400">
                      {cert.issuer} {cert.year ? `· ${cert.year}` : ''}
                    </p>
                  </div>
                </div>

                {/* Arrow Slide-In */}
                <div
                  aria-hidden="true"
                  className="relative z-10 text-xl font-mono text-[#0d0d0d] group-hover:text-[#ffffff] group-focus-visible:text-[#ffffff] transition-all duration-400 -translate-x-3 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 shrink-0"
                >
                  ↗
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
