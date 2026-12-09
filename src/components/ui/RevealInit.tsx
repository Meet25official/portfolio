'use client';

import { useEffect } from 'react';

export function RevealInit() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const observeElements = () => {
      document.querySelectorAll('.rv, .rv-mask').forEach((el) => {
        if (!el.classList.contains('is-in')) {
          observer.observe(el);
        }
      });
    };

    observeElements();

    // Use MutationObserver in case dynamic items mount
    const mutObserver = new MutationObserver(() => {
      observeElements();
    });

    mutObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutObserver.disconnect();
    };
  }, []);

  return null;
}
