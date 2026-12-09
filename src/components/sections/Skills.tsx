'use client';

import React, { useState } from 'react';
import { SKILLS, SKILL_GROUPS, SkillElement } from '@/lib/data';
import { TechLogo, isBrand } from '@/components/ui/TechLogo';

export function Skills() {
  const [selectedFamily, setSelectedFamily] = useState<string>('All');
  const [inspectedSkill, setInspectedSkill] = useState<SkillElement>(SKILLS[5]); // Default to React.js

  const handleTileSelect = (skill: SkillElement) => {
    setInspectedSkill(skill);
  };

  return (
    <section id="skills" className="section-pad relative w-full overflow-hidden">
      <div className="content-shell">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="tag-mono mb-3 rv" style={{ '--i': 0 } as React.CSSProperties}>
              02 — Skills
            </div>
            <h2
              className="heading-display text-3xl sm:text-4xl md:text-5xl text-[#0d0d0d] rv"
              style={{ '--i': 1 } as React.CSSProperties}
            >
              The periodic table of my <span className="serif-accent">stack.</span>
            </h2>
          </div>

          {/* Family Filter Chips */}
          <div
            className="flex flex-wrap items-center gap-2 rv"
            style={{ '--i': 2 } as React.CSSProperties}
            role="tablist"
            aria-label="Skill Families Filter"
          >
            {SKILL_GROUPS.map((group) => {
              const isActive = selectedFamily === group;
              return (
                <button
                  key={group}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedFamily(group)}
                  className={`btn-chip ${
                    isActive
                      ? 'bg-[#0d0d0d] text-[#ffffff] shadow-sm'
                      : 'bg-white/80 border border-[rgba(13,13,13,0.12)] text-[#5c5a55] hover:text-[#0d0d0d] hover:border-[rgba(13,13,13,0.3)]'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Layout: Periodic Grid (left) + Sticky Inspector (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
          {/* Periodic Elements Grid (8 cols on desktop, 4 on mobile) */}
          <div
            className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2.5 sm:gap-3 rv"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            {SKILLS.map((skill) => {
              const isMatch =
                selectedFamily === 'All' || skill.family === selectedFamily;
              const isSelected = inspectedSkill.symbol === skill.symbol;

              return (
                <div
                  key={skill.symbol}
                  tabIndex={0}
                  role="button"
                  aria-label={`${skill.name}, ${skill.family}, atomic number ${skill.atomicNumber}`}
                  onMouseEnter={() => handleTileSelect(skill)}
                  onFocus={() => handleTileSelect(skill)}
                  onClick={() => handleTileSelect(skill)}
                  className={`element-tile relative aspect-square rounded-2xl p-2 sm:p-2.5 flex flex-col justify-between transition-all duration-300 cursor-pointer select-none ${
                    isMatch ? 'opacity-100 scale-100' : 'opacity-25 grayscale scale-95 pointer-events-none'
                  } ${
                    isSelected
                      ? 'bg-[#ffffff] shadow-[0_12px_28px_-8px_rgba(13,13,13,0.16)] ring-2 ring-[#0d0d0d] -translate-y-1'
                      : 'bg-[#ffffff] border border-[rgba(13,13,13,0.08)] hover:border-[rgba(13,13,13,0.25)] hover:-translate-y-0.5 shadow-sm'
                  }`}
                  style={{
                    animationDelay: `calc((${skill.row} + ${skill.col}) * 40ms)`,
                  }}
                >
                  {/* Tile Top: Atomic number & Tiny Family Pill */}
                  <div className="flex items-center justify-between w-full font-mono text-xs text-[#5c5a55]">
                    <span>{skill.atomicNumber.toString().padStart(2, '0')}</span>
                    <span className="uppercase text-xs">{skill.family.slice(0, 2)}</span>
                  </div>

                  {/* Tile Center: 2-Letter Symbol */}
                  <div className="text-center font-mono font-bold text-xl sm:text-2xl text-[#0d0d0d] tracking-tight">
                    {skill.symbol}
                  </div>

                  {/* Tile Bottom: Name */}
                  <div className="text-xs font-medium text-[#5c5a55] truncate text-center w-full">
                    {skill.name.split(' ')[0]}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Inspector Panel (320px wide) */}
          <div
            className="lg:sticky lg:top-28 w-full quiet-card p-7 flex flex-col justify-between rv"
            style={{ '--i': 4 } as React.CSSProperties}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[rgba(13,13,13,0.08)]">
                <span className="font-mono text-xs uppercase tracking-wider text-[#5c5a55]">
                  Element Inspector
                </span>
                <span className="font-mono text-xs font-semibold text-[#0d0d0d]">
                  #{inspectedSkill.atomicNumber.toString().padStart(2, '0')} · {inspectedSkill.symbol}
                </span>
              </div>

              {/* Real Brand Logo at 150px with Pop Animation + Glow */}
              <div className="relative py-8 flex items-center justify-center">
                {/* Soft Brand Glow */}
                {isBrand(inspectedSkill.name) && (
                  <div
                    className="absolute w-36 h-36 rounded-full blur-2xl opacity-20 pointer-events-none transition-all duration-500 bg-[#0d0d0d]"
                  />
                )}

                <div
                  key={inspectedSkill.symbol}
                  className="relative z-10 logo-pop flex items-center justify-center"
                >
                  <TechLogo name={inspectedSkill.name} size={130} />
                </div>
              </div>

              {/* Title & Metadata */}
              <div className="text-center">
                <h3 className="heading-display text-2xl text-[#0d0d0d]">
                  {inspectedSkill.name}
                </h3>
                <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[rgba(13,13,13,0.04)] border border-[rgba(13,13,13,0.06)] font-mono text-xs text-[#5c5a55]">
                  <span>{inspectedSkill.family}</span>
                  <span>·</span>
                  <span>{isBrand(inspectedSkill.name) ? 'Brand' : 'Concept'}</span>
                </div>
              </div>

              {/* Description */}
              <p className="mt-6 text-sm text-[#3a3a3a] leading-relaxed text-center">
                {inspectedSkill.description}
              </p>
            </div>

            {/* Projects Utilizing Skill */}
            <div className="mt-8 pt-5 border-t border-[rgba(13,13,13,0.08)]">
              <span className="font-mono text-xs uppercase tracking-wider text-[#5c5a55] block mb-2">
                Applied In
              </span>
              <div className="flex flex-wrap gap-2">
                {inspectedSkill.projects.map((proj) => (
                  <span
                    key={proj}
                    className="font-mono text-xs px-3 py-1 rounded-md bg-[#f4f2ee] text-[#0d0d0d]"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes pop {
          0% {
            transform: scale(0.85);
            opacity: 0.4;
          }
          70% {
            transform: scale(1.04);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .logo-pop {
          animation: pop 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
}
