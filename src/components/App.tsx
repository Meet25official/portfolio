'use client';

import React from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/hero/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Work } from '@/components/sections/Work';
import { Certifications } from '@/components/sections/Certifications';
import { Experience } from '@/components/sections/Experience';
import { Achievements } from '@/components/sections/Achievements';
import { Contact } from '@/components/sections/Contact';

export function App() {
  return (
    <main className="relative w-full min-h-screen bg-[#f4f2ee] text-[#0d0d0d] overflow-x-clip">
      {/* Fixed Navigation & Scroll Progress Bar */}
      <Navigation />

      {/* Sections in Exact Order */}
      <Hero />
      <About />
      <Skills />
      <Work />
      <Certifications />
      <Experience />
      <Achievements />
      <Contact />
    </main>
  );
}
