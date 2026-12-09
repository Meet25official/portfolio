'use client';

import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '@/lib/data';
import { scrollToTarget } from '@/lib/scroll';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const userInteractedRef = useRef(false);

  // Video autoplay and interaction handling
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Initially try playing unmuted
    video.muted = false;
    const playPromise = video.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsAudioOn(true);
          setAutoplayBlocked(false);
        })
        .catch(() => {
          // Browser blocked unmuted autoplay, fall back to muted
          video.muted = true;
          video.play().catch(() => {});
          setIsAudioOn(false);
          setAutoplayBlocked(true);
        });
    }

    // Unlock sound on visitor's first pointerdown, keydown, or touchend
    const unlockSound = () => {
      if (userInteractedRef.current) return;
      userInteractedRef.current = true;

      if (video) {
        video.muted = false;
        video
          .play()
          .then(() => {
            setIsAudioOn(true);
            setAutoplayBlocked(false);
          })
          .catch(() => {
            // Keep muted if permission still rejected
            video.muted = true;
            setIsAudioOn(false);
          });
      }

      cleanupListeners();
    };

    const cleanupListeners = () => {
      window.removeEventListener('pointerdown', unlockSound);
      window.removeEventListener('keydown', unlockSound);
      window.removeEventListener('touchend', unlockSound);
    };

    window.addEventListener('pointerdown', unlockSound, { once: true });
    window.addEventListener('keydown', unlockSound, { once: true });
    window.addEventListener('touchend', unlockSound, { once: true });

    return () => {
      cleanupListeners();
    };
  }, []);

  // IntersectionObserver to pause when less than 35% visible
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio < 0.35) {
            video.pause();
          } else {
            video.play().catch(() => {});
          }
        });
      },
      {
        threshold: [0, 0.35, 0.7, 1.0],
      }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Sound toggle button click handler
  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    userInteractedRef.current = true;
    setAutoplayBlocked(false);

    if (video.muted || !isAudioOn) {
      video.muted = false;
      video.play().then(() => setIsAudioOn(true)).catch(() => {});
    } else {
      video.muted = true;
      setIsAudioOn(false);
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full flex flex-col justify-between pt-24 pb-12 overflow-hidden bg-[#f4f2ee]"
    >
      {/* Background Ghost Name (Masked behind person so letters don't bleed onto shirt/face) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0 overflow-hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, black 0%, black calc(50% - clamp(110px, 12vw, 180px)), transparent calc(50% - clamp(40px, 5vw, 80px)), transparent calc(50% + clamp(40px, 5vw, 80px)), black calc(50% + clamp(110px, 12vw, 180px)), black 100%)',
          maskImage:
            'linear-gradient(to right, black 0%, black calc(50% - clamp(110px, 12vw, 180px)), transparent calc(50% - clamp(40px, 5vw, 80px)), transparent calc(50% + clamp(40px, 5vw, 80px)), black calc(50% + clamp(110px, 12vw, 180px)), black 100%)',
        }}
      >
        <span
          aria-hidden="true"
          className="font-extrabold uppercase text-center leading-none tracking-tight opacity-40"
          style={{
            fontSize: 'clamp(100px, 24vw, 360px)',
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(13, 13, 13, 0.16)',
            transform: 'translateY(-2vh)',
          }}
        >
          {PROFILE.firstName}
        </span>
      </div>

      {/* Video Container Centered - Direct backdrop blending with zero stacking isolation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="relative max-w-[calc(100vw-32px)] md:max-w-none flex items-center justify-center hero-video-frame"
          style={{ mixBlendMode: 'multiply' }}
        >
          <video
            ref={videoRef}
            muted
            loop
            playsInline
            preload="auto"
            aria-label="Meet Sarvaiya video introduction"
            className="w-full h-full object-contain select-none pointer-events-auto"
            style={{
              mixBlendMode: 'multiply',
            }}
          >
            <source src="/hero/hero.webm" type="video/webm" />
            <source src="/hero/hero.mp4" type="video/mp4" />
            <source src="/intro.mp4" type="video/mp4" />
            <track
              kind="captions"
              src="/hero/captions.vtt"
              srcLang="en"
              label="English captions"
            />
          </video>
        </div>
      </div>

      {/* Sound Control: 46px round solid ink button (direct child with z-30 stacking context) */}
      <div className="absolute bottom-8 right-6 md:bottom-12 md:right-12 z-30 pointer-events-auto">
        <div className="relative">
          {autoplayBlocked && (
            <span
              className="absolute inset-0 rounded-full bg-[#0d0d0d]/30 animate-ping pointer-events-none"
              aria-hidden="true"
            />
          )}
          <button
            onClick={toggleSound}
            aria-label={isAudioOn ? 'Mute audio' : 'Unmute audio'}
            className="btn-icon bg-[#0d0d0d] text-[#ffffff] shadow-lg transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#0d0d0d]"
          >
            {isAudioOn ? (
              // Two bars icon (❚❚)
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="5" y="4" width="4" height="16" rx="1" />
                <rect x="15" y="4" width="4" height="16" rx="1" />
              </svg>
            ) : (
              // Triangle play icon (▶)
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="translate-x-[1px]"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Top Spacer */}
      <div className="w-full h-8" />

      {/* Hero Bottom Bar & CTAs */}
      <div className="relative z-20 content-shell mt-auto pt-16">
        <div className="max-w-2xl flex flex-col gap-6">
          <div className="tag-mono rv" style={{ '--i': 0 } as React.CSSProperties}>
            {PROFILE.location} · Available for work
          </div>

          <h1
            className="heading-display text-4xl sm:text-5xl md:text-6xl text-[#0d0d0d] rv"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            Full-Stack <span className="serif-accent">Developer.</span>
          </h1>

          <div
            className="flex flex-wrap items-center gap-3 pt-2 rv"
            style={{ '--i': 2 } as React.CSSProperties}
          >
            <button
              onClick={() => scrollToTarget('#work', -80)}
              className="btn-primary"
            >
              Explore work
              <span aria-hidden="true">→</span>
            </button>

            <button
              onClick={() => scrollToTarget('#contact', -80)}
              className="btn-secondary"
            >
              Let's talk
            </button>

            <a
              href={PROFILE.resumePath}
              download
              className="btn-secondary"
            >
              Résumé ↓
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-video-frame {
          height: min(62svh, 580px);
          aspect-ratio: 768 / 960;
          max-height: calc(100svh - 40px);
        }
        @media (min-width: 768px) {
          .hero-video-frame {
            height: min(96svh, 1040px);
          }
        }
      `}</style>
    </section>
  );
}
