'use client';

import React, { useState, useEffect, useRef } from 'react';
import { PROFILE, NAV, NavItem } from '@/lib/data';
import { scrollToTarget } from '@/lib/scroll';
import { useScrollProgress } from '@/lib/hooks';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollProgress = useScrollProgress();
  const navContainerRef = useRef<HTMLDivElement>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  // Handle scroll threshold of 40px
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section via IntersectionObserver with rootMargin: -45% 0px -50% 0px
  useEffect(() => {
    const sectionIds = ['hero', ...NAV.map((n) => n.id)];
    const observers: IntersectionObserver[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveId(id);
          }
        });
      },
      {
        rootMargin: '-45% 0px -50% 0px',
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Update sliding indicator pill position
  useEffect(() => {
    if (!navContainerRef.current) return;
    const activeLinkEl = navContainerRef.current.querySelector<HTMLAnchorElement>(
      `[data-nav-id="${activeId}"]`
    );

    if (activeLinkEl) {
      const containerRect = navContainerRef.current.getBoundingClientRect();
      const linkRect = activeLinkEl.getBoundingClientRect();
      setIndicatorStyle({
        left: linkRect.left - containerRect.left,
        width: linkRect.width,
        opacity: 1,
      });
    } else {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [activeId, scrolled]);

  // Lock scroll when mobile menu is open & handle Esc key
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMobileMenuOpen(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToTarget(href, -80);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToTarget('#hero', 0);
  };

  return (
    <>
      {/* 2px ink scroll-progress bar along top */}
      <div
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#0d0d0d] z-50 origin-left transition-transform duration-75 pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Page scroll progress"
      />

      {/* Main navigation header */}
      <header
        className="fixed top-0 left-0 right-0 z-40 px-4 md:px-8 py-5 transition-all duration-500 pointer-events-none"
      >
        <div className="max-w-[1320px] mx-auto flex items-center justify-between">
          {/* Left: Round initials mark + full name */}
          <div className="flex items-center gap-3 pointer-events-auto">
            <button
              onClick={handleLogoClick}
              aria-label="Back to top"
              className={`btn-icon font-mono text-xs font-semibold tracking-wider transition-all duration-500 ${
                scrolled
                  ? 'bg-[#0d0d0d] text-[#f4f2ee] shadow-sm'
                  : 'bg-transparent text-[#0d0d0d] border border-[rgba(13,13,13,0.25)] hover:border-[#0d0d0d]'
              }`}
            >
              <span className="inline-block transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-[360deg]">
                MS
              </span>
            </button>

            <span
              className={`font-medium text-sm tracking-tight text-[#0d0d0d] transition-opacity duration-300 ${
                scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              {PROFILE.name}
            </span>
          </div>

          {/* Center / Right: Desktop frosted glass pill */}
          <nav
            ref={navContainerRef}
            aria-label="Primary"
            className={`hidden md:flex items-center relative p-1.5 rounded-full transition-all duration-500 pointer-events-auto ${
              scrolled
                ? 'bg-white/80 backdrop-blur-xl border border-[rgba(13,13,13,0.08)] shadow-[0_8px_30px_rgb(0,0,0,0.04)]'
                : 'bg-transparent border border-transparent'
            }`}
          >
            {/* Sliding ink indicator pill */}
            <div
              className="absolute top-1.5 bottom-1.5 rounded-full bg-[#0d0d0d] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.opacity,
              }}
            />

            {NAV.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  data-nav-id={item.id}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative z-10 px-4 py-1.5 text-xs tracking-tight font-medium rounded-full transition-colors duration-300 ${
                    isActive ? 'text-[#ffffff]' : 'text-[#3a3a3a] hover:text-[#0d0d0d]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden pointer-events-auto">
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="btn-chip border border-[rgba(13,13,13,0.15)] bg-white/70 backdrop-blur-md text-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-[#f4f2ee] shadow-sm uppercase tracking-wider"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Paper Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-[#f4f2ee] flex flex-col justify-between p-8 md:hidden overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto [clip-path:circle(150%_at_calc(100%-40px)_40px)]'
            : 'opacity-0 pointer-events-none invisible [clip-path:circle(0%_at_calc(100%-40px)_40px)]'
        }`}
        aria-modal="true"
        role="dialog"
      >
        <div className="flex items-center justify-between">
          <div className="w-10 h-10 rounded-full bg-[#0d0d0d] text-[#f4f2ee] flex items-center justify-center font-mono text-xs font-semibold">
            MS
          </div>
          <button
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="btn-icon border border-[rgba(13,13,13,0.15)] text-sm font-mono text-[#0d0d0d] hover:bg-[#0d0d0d] hover:text-[#f4f2ee] transition-colors"
          >
            ✕
          </button>
        </div>

        <nav className="flex flex-col gap-5 my-auto">
          {NAV.map((item, idx) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              style={{
                transitionDelay: `${mobileMenuOpen ? idx * 45 + 100 : 0}ms`,
              }}
              className={`flex items-baseline gap-4 text-3xl font-extrabold tracking-tight transition-all duration-500 ${
                mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              } ${activeId === item.id ? 'text-[#0d0d0d]' : 'text-[#77756f] hover:text-[#0d0d0d]'}`}
            >
              <span className="font-mono text-sm text-[#a9a6a0] font-normal">{item.number}</span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="pt-6 border-t border-[rgba(13,13,13,0.1)] flex items-center justify-between text-xs text-[#77756f] font-mono">
          <span>{PROFILE.role}</span>
          <a
            href={PROFILE.resumePath}
            download
            className="text-[#0d0d0d] underline underline-offset-4"
          >
            Résumé ↓
          </a>
        </div>
      </div>
    </>
  );
}
