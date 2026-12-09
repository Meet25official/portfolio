'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PROFILE } from '@/lib/data';

export function About() {
  const [flipped, setFlipped] = useState(false);
  const [swingAngle, setSwingAngle] = useState(0);
  const cardContainerRef = useRef<HTMLDivElement>(null);

  // Pendulum spring physics + subtle idle sway
  useEffect(() => {
    let animId: number;
    let angle = 0;
    let velocity = 0;
    let targetAngle = 0;
    let lastX = 0;
    let lastTime = performance.now();

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(16, now - lastTime);
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      lastTime = now;

      // Add angular impulse proportional to horizontal speed
      const speed = dx / dt;
      targetAngle = Math.max(-14, Math.min(14, speed * 12));
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let t = 0;
    const updatePhysics = () => {
      t += 0.03;
      // Spring toward target + idle sine sway
      const idleSway = Math.sin(t) * 1.2;
      const springForce = (targetAngle - angle) * 0.08;
      velocity = (velocity + springForce) * 0.92;
      angle += velocity;

      // Decay target angle toward zero
      targetAngle *= 0.94;

      setSwingAngle(angle + idleSway);
      animId = requestAnimationFrame(updatePhysics);
    };

    animId = requestAnimationFrame(updatePhysics);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleCardKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlipped((prev) => !prev);
    }
  };

  return (
    <section id="about" className="section-pad relative w-full overflow-hidden">
      <div className="content-shell">
        {/* Section Tag & Heading */}
        <div className="mb-14">
          <div className="tag-mono mb-3 rv" style={{ '--i': 0 } as React.CSSProperties}>
            01 — About
          </div>
          <h2
            className="heading-display text-3xl sm:text-4xl md:text-5xl text-[#0d0d0d] rv"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            Engineering scalable web and <span className="serif-accent">systems.</span>
          </h2>
        </div>

        {/* 3-Column Equal Height Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px_minmax(0,1fr)] gap-8 items-stretch">
          {/* Left Column: Bio & Verbatim Resume Text */}
          <div
            className="quiet-card p-8 flex flex-col justify-between rv"
            style={{ '--i': 2 } as React.CSSProperties}
          >
            <div className="flex flex-col gap-5">
              <span className="font-mono text-xs uppercase tracking-wider text-[#77756f]">
                Biography
              </span>

              <h3 className="heading-display text-2xl text-[#0d0d0d]">
                Hi, I'm {PROFILE.name.split(' ')[0]}.
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-[#3a3a3a]">
                {PROFILE.resumeSummary}
              </p>

              <p className="text-xs sm:text-sm leading-relaxed text-[#77756f] border-l-2 border-[rgba(13,13,13,0.15)] pl-4 italic">
                Skilled in full-stack architecture, REST API design, JWT authentication, and AI platform integration.
              </p>
            </div>

            {/* Resume buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-[rgba(13,13,13,0.08)] mt-6">
              <a
                href={PROFILE.resumePath}
                download
                className="btn-primary"
              >
                Résumé ↓
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>

          {/* Centre Column: Hanging Lanyard ID Card */}
          <div
            ref={cardContainerRef}
            className="flex flex-col items-center justify-start relative select-none rv py-4"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            {/* Lanyard Top Fixture + Strap */}
            <div
              className="flex flex-col items-center origin-top transition-transform duration-75"
              style={{
                transform: `rotate(${swingAngle}deg)`,
                transformOrigin: '50% 0%',
              }}
            >
              {/* Lanyard Strap: 30x56px with woven texture and vertical scrolling title */}
              <div
                className="w-[30px] h-[56px] bg-[#141414] rounded-t-sm relative overflow-hidden flex flex-col items-center justify-center shadow-md border-x border-[rgba(255,255,255,0.1)]"
                title="Lanyard Strap"
              >
                <div className="absolute inset-0 opacity-25 bg-[repeating-linear-gradient(45deg,#fff,#fff_2px,transparent_2px,transparent_4px)]" />
                <span className="font-mono text-xs text-[#f4f2ee] tracking-tight uppercase rotate-90 whitespace-nowrap opacity-80 select-none">
                  DEV
                </span>
              </div>

              {/* Metal Buckle & Swivel Hook */}
              <div className="flex flex-col items-center -mt-[2px] z-10">
                <div className="w-9 h-3.5 bg-gradient-to-b from-[#e0e0e0] via-[#c0c0c0] to-[#8c8c8c] rounded-sm shadow-sm border border-[#999]" />
                <div className="w-3.5 h-6 rounded-full border-2 border-[#888] bg-gradient-to-b from-[#bbb] to-[#666] -mt-1 shadow-inner" />
              </div>

              {/* Hanging Physical Badge / Card (300 x 404 px) */}
              <div
                tabIndex={0}
                role="region"
                aria-label="Developer ID Card. Press Enter or Space to flip between front and back."
                onClick={() => setFlipped((prev) => !prev)}
                onKeyDown={handleCardKeyDown}
                className="card-wrapper w-[300px] h-[404px] -mt-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0d0d0d] focus-visible:rounded-[24px]"
                style={{ perspective: '1200px' }}
              >
                <div
                  className={`card-inner relative w-full h-full rounded-[24px] shadow-[0_24px_50px_-16px_rgba(13,13,13,0.15)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    flipped ? 'is-flipped' : ''
                  }`}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* FRONT SIDE */}
                  <div
                    className="card-face card-front absolute inset-0 bg-[#ffffff] rounded-[24px] overflow-hidden flex flex-col justify-between border border-[rgba(13,13,13,0.12)] p-5"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    {/* Badge Punch Slot */}
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-2 rounded-full bg-[#333] opacity-30 shadow-inner" />

                    {/* Black Top Header Band */}
                    <div className="mt-4 bg-[#0d0d0d] text-[#ffffff] px-4 py-1.5 rounded-lg flex items-center justify-between">
                      <span className="font-mono text-xs tracking-widest uppercase font-bold">
                        DEVELOPER ID
                      </span>
                      <span className="w-2 h-2 rounded-full bg-[#ffffff] opacity-75" />
                    </div>

                    {/* Centered Highlighted Portrait Photo */}
                    <div className="flex flex-col items-center mt-3">
                      <div className="group relative w-[128px] h-[156px] rounded-xl overflow-hidden shadow-md p-1 bg-gradient-to-b from-[#e5e5e5] to-[#a8a8a8]">
                        <div className="relative w-full h-full rounded-lg overflow-hidden bg-[#fafafa]">
                          <Image
                            src="/portrait-id.webp"
                            alt={`${PROFILE.name} portrait`}
                            fill
                            sizes="128px"
                            priority
                            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Identification Details */}
                    <div className="flex flex-col items-center text-center mt-2">
                      <h4 className="font-extrabold text-base tracking-tight text-[#0d0d0d]">
                        {PROFILE.name}
                      </h4>
                      <p className="font-mono text-xs text-[#5c5a55] mt-1">
                        {PROFILE.role}
                      </p>
                    </div>

                    {/* Metadata Table */}
                    <div className="mt-2 pt-2 border-t border-[rgba(13,13,13,0.08)] grid grid-cols-3 gap-1 font-mono text-xs text-[#5c5a55]">
                      <div>
                        <div className="text-[#5c5a55]">ID NO.</div>
                        <div className="font-semibold text-[#0d0d0d]">{PROFILE.idNumber}</div>
                      </div>
                      <div>
                        <div className="text-[#5c5a55]">DEPT.</div>
                        <div className="font-semibold text-[#0d0d0d]">COMP ENG</div>
                      </div>
                      <div>
                        <div className="text-[#5c5a55]">VALID TILL</div>
                        <div className="font-semibold text-[#0d0d0d]">{PROFILE.graduationYear}</div>
                      </div>
                    </div>

                    {/* Bottom Barcode + Holographic Sticker */}
                    <div className="mt-3 pt-2 border-t border-[rgba(13,13,13,0.08)] flex items-center justify-between">
                      {/* Barcode SVG */}
                      <svg width="130" height="20" viewBox="0 0 130 20" className="text-[#0d0d0d]">
                        <rect x="0" y="0" width="3" height="20" fill="currentColor" />
                        <rect x="5" y="0" width="1" height="20" fill="currentColor" />
                        <rect x="8" y="0" width="4" height="20" fill="currentColor" />
                        <rect x="14" y="0" width="2" height="20" fill="currentColor" />
                        <rect x="18" y="0" width="3" height="20" fill="currentColor" />
                        <rect x="23" y="0" width="1" height="20" fill="currentColor" />
                        <rect x="26" y="0" width="5" height="20" fill="currentColor" />
                        <rect x="33" y="0" width="2" height="20" fill="currentColor" />
                        <rect x="37" y="0" width="4" height="20" fill="currentColor" />
                        <rect x="43" y="0" width="1" height="20" fill="currentColor" />
                        <rect x="46" y="0" width="3" height="20" fill="currentColor" />
                        <rect x="51" y="0" width="2" height="20" fill="currentColor" />
                        <rect x="55" y="0" width="5" height="20" fill="currentColor" />
                        <rect x="62" y="0" width="1" height="20" fill="currentColor" />
                        <rect x="65" y="0" width="4" height="20" fill="currentColor" />
                        <rect x="71" y="0" width="2" height="20" fill="currentColor" />
                        <rect x="75" y="0" width="3" height="20" fill="currentColor" />
                        <rect x="80" y="0" width="1" height="20" fill="currentColor" />
                        <rect x="83" y="0" width="5" height="20" fill="currentColor" />
                        <rect x="90" y="0" width="2" height="20" fill="currentColor" />
                        <rect x="94" y="0" width="4" height="20" fill="currentColor" />
                        <rect x="100" y="0" width="1" height="20" fill="currentColor" />
                        <rect x="103" y="0" width="3" height="20" fill="currentColor" />
                        <rect x="108" y="0" width="2" height="20" fill="currentColor" />
                        <rect x="112" y="0" width="4" height="20" fill="currentColor" />
                        <rect x="118" y="0" width="1" height="20" fill="currentColor" />
                        <rect x="121" y="0" width="4" height="20" fill="currentColor" />
                        <rect x="127" y="0" width="3" height="20" fill="currentColor" />
                      </svg>

                      {/* Holographic Sticker */}
                      <div className="w-10 h-6 rounded bg-gradient-to-tr from-[#ccc] via-[#fff] to-[#999] border border-[rgba(13,13,13,0.15)] flex items-center justify-center shadow-inner relative overflow-hidden">
                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent,rgba(255,255,255,0.7),transparent)] animate-pulse" />
                        <span className="font-mono text-xs text-[#444] font-bold tracking-tight">
                          OK
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div
                    className="card-face card-back absolute inset-0 bg-[#ffffff] rounded-[24px] overflow-hidden flex flex-col justify-between border border-[rgba(13,13,13,0.12)] p-6 [transform:rotateY(180deg)]"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <div>
                      <div className="flex items-center justify-between pb-3 border-b border-[rgba(13,13,13,0.08)]">
                        <span className="font-mono text-xs tracking-wider uppercase font-bold text-[#0d0d0d]">
                          WHAT I AM
                        </span>
                        <span className="font-mono text-xs text-[#5c5a55]">RESUME DATA</span>
                      </div>

                      {/* 4-5 Lines strictly from resume */}
                      <ul className="mt-4 flex flex-col gap-2.5 text-xs text-[#3a3a3a] leading-relaxed">
                        <li className="flex items-start gap-2">
                          <span className="font-mono text-xs text-[#5c5a55] mt-0.5">•</span>
                          <span>Full-Stack Developer (MERN, Java, Python, AI)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-mono text-xs text-[#5c5a55] mt-0.5">•</span>
                          <span>B.E. Computer Engineering · CGPA 8.68 (Sem 6)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-mono text-xs text-[#5c5a55] mt-0.5">•</span>
                          <span>Diploma in Computer Engineering · CGPA 7.64</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-mono text-xs text-[#5c5a55] mt-0.5">•</span>
                          <span>Built AI Habit Tracker & Advanced Billing System</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="font-mono text-xs text-[#5c5a55] mt-0.5">•</span>
                          <span>Oracle Cloud 2023 AI Certified Associate</span>
                        </li>
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[rgba(13,13,13,0.08)]">
                      <div className="font-serif italic text-lg text-[#0d0d0d] mb-1">
                        Meet Sarvaiya
                      </div>
                      <div className="font-mono text-xs text-[#5c5a55]">
                        If found, say hello · {PROFILE.email}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interaction Hint */}
              <div className="mt-3 font-mono text-xs text-[#5c5a55] tracking-wide text-center uppercase">
                Tap / Hover to flip
              </div>
            </div>
          </div>

          {/* Right Column: Quick Facts & Paraphrased Quote */}
          <div
            className="quiet-card p-8 flex flex-col justify-between rv"
            style={{ '--i': 4 } as React.CSSProperties}
          >
            <div>
              <div className="flex flex-col gap-5 mb-5">
                <span className="font-mono text-xs uppercase tracking-wider text-[#5c5a55]">
                  Quick Facts
                </span>
                <h3 className="heading-display text-2xl text-[#0d0d0d]">
                  Snapshot.
                </h3>
              </div>

              <div className="flex flex-col divide-y divide-[rgba(13,13,13,0.06)] text-xs sm:text-sm">
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#5c5a55] font-mono text-xs uppercase">Location</span>
                  <span className="font-medium text-[#0d0d0d] text-right">{PROFILE.location}</span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#5c5a55] font-mono text-xs uppercase">Education</span>
                  <span className="font-medium text-[#0d0d0d] text-right">B.E. in Computer Engineering (8.68 CGPA)</span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#5c5a55] font-mono text-xs uppercase">Experience</span>
                  <span className="font-medium text-[#0d0d0d] text-right">2 Full-Stack Internships</span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#5c5a55] font-mono text-xs uppercase">Email</span>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-[#0d0d0d] hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="text-[#5c5a55] font-mono text-xs uppercase">Languages</span>
                  <span className="font-medium text-[#0d0d0d] text-right">
                    Gujarati, Hindi, English
                  </span>
                </div>
              </div>
            </div>

            {/* Resume Paraphrased Quote */}
            <blockquote className="mt-8 pt-6 border-t border-[rgba(13,13,13,0.08)]">
              <p className="font-serif italic text-base sm:text-lg text-[#3a3a3a] leading-snug">
                "Focused on developing responsive, scalable, and user-friendly software solutions that combine clean engineering with AI-powered technologies."
              </p>
              <cite className="block font-mono text-xs text-[#5c5a55] mt-3 not-italic">
                — Meet Sarvaiya · Full-Stack Developer
              </cite>
            </blockquote>
          </div>
        </div>
      </div>

      <style jsx>{`
        .card-inner.is-flipped {
          transform: rotateY(180deg);
        }
      `}</style>
    </section>
  );
}
