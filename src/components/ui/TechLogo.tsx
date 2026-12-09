'use client';

import React from 'react';
import Image from 'next/image';

export const BRAND_MAP: Record<string, string> = {
  'JavaScript (ES6+)': '/logos/javascript.svg',
  'Python': '/logos/python.svg',
  'Java': '/logos/java.svg',
  'HTML5': '/logos/html5.svg',
  'CSS3': '/logos/css3.svg',
  'React.js': '/logos/react.svg',
  'Tailwind CSS': '/logos/tailwindcss.svg',
  'Bootstrap': '/logos/bootstrap.svg',
  'Node.js': '/logos/nodejs.svg',
  'Express.js': '/logos/express.svg',
  'MongoDB': '/logos/mongodb.svg',
  'MySQL': '/logos/mysql.svg',
  'Oracle SQL': '/logos/oracle.svg',
  'SQLite': '/logos/sqlite.svg',
  'Gemini AI': '/logos/gemini.svg',
  'Google Gemini AI': '/logos/gemini.svg',
  'Git': '/logos/git.svg',
  'GitHub': '/logos/github.svg',
  'Postman': '/logos/postman.svg',
  'VS Code': '/logos/vscode.svg',
  'Vercel': '/logos/vercel.svg',
  'Render': '/logos/render.svg',
  'Atlas': '/logos/mongodb.svg',
};

export const CONCEPT_MAP: Record<string, (props: { size: number; className?: string }) => React.JSX.Element> = {
  OOP: ({ size, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="8" y="10" width="20" height="16" rx="3" />
      <rect x="36" y="10" width="20" height="16" rx="3" />
      <rect x="22" y="38" width="20" height="16" rx="3" />
      <path d="M18 26v6h28v-6" />
      <path d="M32 32v6" />
    </svg>
  ),
  'JWT Auth': ({ size, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M32 8l18 8v16c0 14-10 22-18 24-8-2-18-10-18-24V16l18-8z" />
      <circle cx="32" cy="28" r="4" />
      <path d="M32 32v10" />
      <path d="M29 38h6" />
    </svg>
  ),
  JWT: ({ size, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M32 8l18 8v16c0 14-10 22-18 24-8-2-18-10-18-24V16l18-8z" />
      <circle cx="32" cy="28" r="4" />
      <path d="M32 32v10" />
      <path d="M29 38h6" />
    </svg>
  ),
  'CRUD Operations': ({ size, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M14 20a18 18 0 0 1 31.4-11l3.6 3" />
      <path d="M49 6v6h-6" />
      <path d="M50 44a18 18 0 0 1-31.4 11l-3.6-3" />
      <path d="M15 58v-6h6" />
      <rect x="24" y="24" width="16" height="16" rx="3" />
    </svg>
  ),
  'Responsive Design': ({ size, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="6" y="12" width="36" height="26" rx="2" />
      <path d="M18 38v4h12v-4" />
      <rect x="34" y="26" width="22" height="30" rx="3" />
      <circle cx="45" cy="51" r="1" />
    </svg>
  ),
  'RESTful APIs': ({ size, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="16" cy="32" r="6" />
      <circle cx="48" cy="20" r="6" />
      <circle cx="48" cy="44" r="6" />
      <path d="M22 32h14" />
      <path d="M36 32l6-9" />
      <path d="M36 32l6 9" />
    </svg>
  ),
  'API Integration': ({ size, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 24h-8a6 6 0 0 0 0 12h8" />
      <path d="M42 40h8a6 6 0 0 0 0-12h-8" />
      <path d="M26 32h12" strokeWidth="2.5" />
      <circle cx="26" cy="32" r="2" fill="currentColor" />
      <circle cx="38" cy="32" r="2" fill="currentColor" />
    </svg>
  ),
  'Desktop UI': ({ size, className = '' }) => (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="8" y="12" width="48" height="34" rx="4" />
      <path d="M8 22h48" />
      <path d="M24 46v6h16v-6" />
      <circle cx="14" cy="17" r="1.5" fill="currentColor" />
      <circle cx="20" cy="17" r="1.5" fill="currentColor" />
      <circle cx="26" cy="17" r="1.5" fill="currentColor" />
    </svg>
  ),
};

export function isBrand(name: string): boolean {
  return Boolean(BRAND_MAP[name]);
}

interface TechLogoProps {
  name: string;
  size?: number;
  className?: string;
}

export function TechLogo({ name, size = 32, className = '' }: TechLogoProps) {
  const brandSrc = BRAND_MAP[name];
  if (brandSrc) {
    return (
      <div
        className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
        style={{ width: size, height: size }}
      >
        <Image
          src={brandSrc}
          alt={`${name} logo`}
          width={size}
          height={size}
          className="object-contain w-full h-full"
          unoptimized
        />
      </div>
    );
  }

  const ConceptComp = CONCEPT_MAP[name] || CONCEPT_MAP['RESTful APIs'];
  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 text-[#0d0d0d] ${className}`}
      style={{ width: size, height: size }}
    >
      <ConceptComp size={size} />
    </div>
  );
}
