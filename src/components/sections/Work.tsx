'use client';

import React, { useState } from 'react';
import { PROJECTS, ProjectItem } from '@/lib/data';
import { TechLogo } from '@/components/ui/TechLogo';

export function Work() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);

  return (
    <section id="work" className="section-pad relative w-full overflow-hidden">
      <div className="content-shell">
        {/* Section Header */}
        <div className="mb-12">
          <div className="tag-mono mb-3 rv" style={{ '--i': 0 } as React.CSSProperties}>
            03 — Selected Work
          </div>
          <h2
            className="heading-display text-3xl sm:text-4xl md:text-5xl text-[#0d0d0d] rv"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            Things I've <span className="serif-accent">built.</span>
          </h2>
          <p className="text-sm text-[#5c5a55] mt-2 max-w-xl font-mono">
            Expanding project gallery — hover or click a panel to reveal technical architecture and illustrative UI.
          </p>
        </div>

        {/* 1. Desktop Accordion Gallery (lg:flex side-by-side expanding panels) */}
        <div
          className="hidden lg:flex flex-row gap-5 items-stretch w-full h-[clamp(580px,78svh,660px)]"
          role="tablist"
          aria-label="Selected Projects Accordion"
        >
          {PROJECTS.map((project) => {
            const isActive = activeId === project.id;

            if (isActive) {
              return (
                <div
                  key={project.id}
                  id={`work-panel-${project.id}`}
                  role="tabpanel"
                  aria-labelledby={`work-tab-${project.id}`}
                  className="flex-[8] min-w-0 quiet-card p-8 xl:p-10 flex flex-col justify-between overflow-hidden relative shadow-[0_24px_50px_-20px_rgba(13,13,13,0.12)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  {/* Active Panel Content: 2 Columns */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start h-full overflow-y-auto pr-1">
                    {/* Left Column: Details & Specs */}
                    <div className="xl:col-span-7 flex flex-col justify-between h-full">
                      <div>
                        {/* Number + Kicker */}
                        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#5c5a55] mb-3">
                          <span className="font-semibold text-[#0d0d0d]">
                            {project.index} — {project.kicker}
                          </span>
                          <span className="text-[#5c5a55] px-2 py-0.5 rounded bg-[#ece9e3]">
                            Production Ready
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="heading-display text-3xl xl:text-4xl text-[#0d0d0d] mb-4">
                          {project.title}
                        </h3>

                        {/* Résumé Description */}
                        <p className="text-sm leading-relaxed text-[#3a3a3a] mb-6">
                          {project.description}
                        </p>

                        {/* 2-Column Feature List */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                          {project.features.map((feat, fIdx) => (
                            <div
                              key={fIdx}
                              className="flex items-start gap-2.5 text-xs text-[#3a3a3a]"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d] mt-1.5 shrink-0" />
                              <span className="leading-snug">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom: Tech Badges + GitHub Action Button */}
                      <div className="pt-6 border-t border-[rgba(13,13,13,0.08)] flex flex-wrap items-center justify-between gap-4 mt-auto">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t) => (
                            <span
                              key={t}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f4f2ee] text-xs font-mono text-[#0d0d0d]"
                            >
                              <TechLogo name={t} size={20} />
                              <span>{t}</span>
                            </span>
                          ))}
                        </div>

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary shrink-0"
                          >
                            View on GitHub ↗
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Illustrative Grayscale Mini-UI with Wipe Reveal */}
                    <div className="xl:col-span-5 h-full flex flex-col justify-center">
                      <IllustrativeMiniUI project={project} />
                    </div>
                  </div>
                </div>
              );
            }

            // Inactive Slim Spine Panel
            return (
              <button
                key={project.id}
                id={`work-tab-${project.id}`}
                role="tab"
                aria-selected={false}
                aria-controls={`work-panel-${project.id}`}
                tabIndex={0}
                onClick={() => setActiveId(project.id)}
                onMouseEnter={() => setActiveId(project.id)}
                onFocus={() => setActiveId(project.id)}
                className="flex-[1] min-w-[80px] max-w-[100px] quiet-card p-6 flex flex-col justify-between items-center transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#edeae4] group cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#0d0d0d]"
              >
                {/* Top: Project Index */}
                <span className="font-mono text-xs font-bold text-[#5c5a55] tracking-widest">
                  {project.index}
                </span>

                {/* Middle: Vertical Title (writing-mode) */}
                <div className="flex items-center justify-center my-auto py-8">
                  <span className="font-display font-medium text-lg text-[#0d0d0d] whitespace-nowrap [writing-mode:vertical-rl] rotate-180 tracking-wide select-none group-hover:text-[#0d0d0d]">
                    {project.title}
                  </span>
                </div>

                {/* Bottom: Rotating '+' Button */}
                <span
                  aria-hidden="true"
                  className="w-10 h-10 rounded-full border border-[rgba(13,13,13,0.18)] flex items-center justify-center font-mono text-xl text-[#0d0d0d] transition-transform duration-300 group-hover:rotate-45 group-hover:bg-[#0d0d0d] group-hover:text-white"
                >
                  +
                </span>
              </button>
            );
          })}
        </div>

        {/* 2. Mobile Accordion Gallery (lg:hidden vertical accordion with tap toggle) */}
        <div className="lg:hidden flex flex-col gap-5 w-full">
          {PROJECTS.map((project) => {
            const isOpen = activeId === project.id;

            return (
              <div
                key={project.id}
                className="quiet-card overflow-hidden transition-all duration-300"
              >
                {/* Card Accordion Trigger Header */}
                <button
                  type="button"
                  onClick={() => setActiveId(isOpen ? '' : project.id)}
                  aria-expanded={isOpen}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#0d0d0d]"
                >
                  <div>
                    <div className="font-mono text-xs text-[#5c5a55] uppercase tracking-wider mb-1">
                      {project.index} — {project.kicker}
                    </div>
                    <h3 className="heading-display text-2xl text-[#0d0d0d]">
                      {project.title}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`w-9 h-9 rounded-full border border-[rgba(13,13,13,0.18)] flex items-center justify-center font-mono text-lg text-[#0d0d0d] transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-45 bg-[#0d0d0d] text-white' : ''
                    }`}
                  >
                    +
                  </span>
                </button>

                {/* Card Body (Revealed when open) */}
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-[rgba(13,13,13,0.06)] flex flex-col gap-6">
                    {/* Résumé Description */}
                    <p className="text-sm leading-relaxed text-[#3a3a3a]">
                      {project.description}
                    </p>

                    {/* 2-Column Feature List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.features.map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-start gap-2 text-xs text-[#3a3a3a]"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d] mt-1.5 shrink-0" />
                          <span className="leading-snug">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Illustrative Mini-UI */}
                    <IllustrativeMiniUI project={project} />

                    {/* Tech Badges & GitHub Button */}
                    <div className="pt-4 border-t border-[rgba(13,13,13,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f4f2ee] text-xs font-mono text-[#0d0d0d]"
                          >
                            <TechLogo name={t} size={18} />
                            <span>{t}</span>
                          </span>
                        ))}
                      </div>

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-primary shrink-0 self-start sm:self-auto"
                        >
                          View on GitHub ↗
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Grayscale Illustrative Mini-UI
 * Pure CSS/JSX representation hints at what the product does, with "Illustrative UI" pill badge.
 */
function IllustrativeMiniUI({ project }: { project: ProjectItem }) {
  return (
    <div
      className="w-full rounded-2xl bg-[#f8f7f5] border border-[rgba(13,13,13,0.08)] p-5 shadow-sm transition-all"
      style={{
        clipPath: 'inset(0 0 0 0 round 16px)',
      }}
    >
      {/* Badge: Illustrative UI */}
      <div className="flex items-center justify-between text-xs font-mono uppercase text-[#5c5a55] pb-3 border-b border-[rgba(13,13,13,0.06)]">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#0d0d0d]" />
          Application Wireframe
        </span>
        <span className="bg-[#e9e6e0] px-2.5 py-0.5 rounded text-xs text-[#0d0d0d] font-medium">
          Illustrative UI
        </span>
      </div>

      {project.id === 'ai-habit-tracker' ? (
        <div className="py-4 flex flex-col gap-3.5">
          {/* Weekly Streak Row */}
          <div className="p-3.5 bg-white rounded-xl border border-[rgba(13,13,13,0.06)] shadow-sm">
            <div className="flex justify-between text-xs font-mono text-[#5c5a55] mb-2.5">
              <span>DAILY STREAK</span>
              <span className="font-bold text-[#0d0d0d]">14 DAYS</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, dIdx) => (
                <div
                  key={dIdx}
                  className={`h-8 rounded-lg flex items-center justify-center font-mono text-xs ${
                    dIdx < 6
                      ? 'bg-[#0d0d0d] text-white'
                      : 'border border-dashed border-[#5c5a55] text-[#5c5a55]'
                  }`}
                >
                  {dIdx < 6 ? '✓' : day}
                </div>
              ))}
            </div>
          </div>

          {/* Gemini AI Insight Card */}
          <div className="p-3.5 bg-white rounded-xl border border-[rgba(13,13,13,0.06)] shadow-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#0d0d0d] text-white flex items-center justify-center text-xs font-mono shrink-0">
              AI
            </div>
            <div className="text-xs">
              <div className="font-semibold text-[#0d0d0d]">
                Gemini Habit Optimization
              </div>
              <div className="text-[#5c5a55] mt-0.5">
                "Optimal consistency observed for evening study blocks."
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-4 flex flex-col gap-3.5">
          {/* Invoicing Order Table */}
          <div className="p-3.5 bg-white rounded-xl border border-[rgba(13,13,13,0.06)] shadow-sm">
            <div className="flex justify-between text-xs font-mono text-[#5c5a55] mb-2.5">
              <span>INVOICE #INV-2024-08</span>
              <span className="font-bold text-[#0d0d0d]">SQLite Engine</span>
            </div>
            <div className="flex flex-col divide-y divide-[rgba(13,13,13,0.06)] text-xs">
              <div className="py-2 flex justify-between">
                <span className="text-[#3a3a3a]">Inventory Item A · Qty 2</span>
                <span className="font-mono text-[#0d0d0d]">₹ 1,400.00</span>
              </div>
              <div className="py-2 flex justify-between">
                <span className="text-[#3a3a3a]">Inventory Item B · Qty 1</span>
                <span className="font-mono text-[#0d0d0d]">₹ 850.00</span>
              </div>
              <div className="pt-2 flex justify-between font-bold text-[#0d0d0d]">
                <span>Total Net</span>
                <span className="font-mono">₹ 2,250.00</span>
              </div>
            </div>
          </div>

          {/* Action Buttons in Wireframe */}
          <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs">
            <div className="py-2 rounded-lg bg-[#0d0d0d] text-white">
              Print Invoice
            </div>
            <div className="py-2 rounded-lg bg-white border border-[rgba(13,13,13,0.15)] text-[#0d0d0d]">
              Export SQLite
            </div>
          </div>
        </div>
      )}

      {/* Wireframe footer */}
      <div className="flex items-center justify-between text-xs font-mono text-[#5c5a55] pt-2 border-t border-[rgba(13,13,13,0.06)]">
        <span>Status: Verified</span>
        <span>
          {project.id === 'ai-habit-tracker'
            ? 'Vercel & Render'
            : 'Desktop Persistence'}
        </span>
      </div>
    </div>
  );
}
