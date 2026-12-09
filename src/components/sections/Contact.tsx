'use client';

import React, { useState } from 'react';
import { PROFILE } from '@/lib/data';
import { scrollToTarget } from '@/lib/scroll';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const line1 = "Let's build";
  const line2 = "something";

  return (
    <footer id="contact" className="pt-16 pb-12 sm:pt-20 relative w-full overflow-hidden">
      <div className="content-shell">
        {/* Top Tag */}
        <div className="tag-mono mb-6 rv" style={{ '--i': 0 } as React.CSSProperties}>
          07 — Get in touch
        </div>

        {/* Huge Interactive Heading with Bouncing Letters */}
        <div className="relative mb-16 select-none">
          <h2 className="heading-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#0d0d0d] leading-[1.05]">
            <div className="block">
              {line1.split('').map((char, index) => (
                <span
                  key={index}
                  className="letter-hop inline-block cursor-default"
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </div>
            <div className="block mt-1">
              {line2.split('').map((char, index) => (
                <span
                  key={index}
                  className="letter-hop inline-block cursor-default"
                >
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}{' '}
              <span className="serif-accent italic font-normal text-[#5c5a55]">
                together.
              </span>
            </div>
          </h2>

          {/* Slowly Spinning Circular "Say Hello" Badge */}
          <div aria-hidden="true" className="hidden md:block absolute -top-8 right-4 lg:right-12 pointer-events-none">
            <div className="relative w-36 h-36 flex items-center justify-center animate-[spin_24s_linear_infinite]">
              <svg viewBox="0 0 100 100" width="140" height="140" className="overflow-visible">
                <defs>
                  <path
                    id="circlePath"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text className="font-mono text-xs uppercase tracking-[0.2em] fill-[#0d0d0d] font-bold">
                  <textPath href="#circlePath">
                    · SAY HELLO · GET IN TOUCH · REACH OUT
                  </textPath>
                </text>
              </svg>
              <div className="absolute w-3 h-3 rounded-full bg-[#0d0d0d]" />
            </div>
          </div>
        </div>

        {/* Contact Links & Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end pb-20 border-b border-[rgba(13,13,13,0.1)]">
          {/* Email with Copy Chip */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#5c5a55]">
              Direct Email
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-[#0d0d0d] underline decoration-[rgba(13,13,13,0.25)] underline-offset-8 hover:decoration-[#0d0d0d] transition-colors"
              >
                {PROFILE.email}
              </a>

              {/* Copy Chip */}
              <button
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="btn-chip bg-white border border-[rgba(13,13,13,0.15)] text-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-white shadow-sm"
              >
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
            <div aria-live="polite" className="sr-only">
              {copied ? 'Email address copied to clipboard' : ''}
            </div>
          </div>

          {/* Social Profiles & Phone */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-start md:justify-end gap-6 sm:gap-10 text-sm font-medium">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#5c5a55] block mb-1">
                Phone
              </span>
              <a
                href={PROFILE.phoneHref}
                className="text-[#0d0d0d] hover:underline"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#5c5a55] block mb-1">
                GitHub
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="text-[#0d0d0d] hover:underline"
              >
                github.com/Meet25official ↗
              </a>
            </div>

            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#5c5a55] block mb-1">
                LinkedIn
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-[#0d0d0d] hover:underline"
              >
                in/sarvaiya-meet ↗
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#5c5a55]">
          <div>
            © {new Date().getFullYear()} {PROFILE.name}. All verified data from résumé.
          </div>

          <div className="flex items-center gap-6">
            <span>Built with Next.js 15 & React 19</span>
            <button
              onClick={() => scrollToTarget('#hero', 0)}
              className="text-[#0d0d0d] underline underline-offset-4 hover:text-[#5c5a55] transition-colors"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .letter-hop {
          transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .letter-hop:hover {
          transform: translateY(-14px);
        }
      `}</style>
    </footer>
  );
}
