'use client';

import React from 'react';
import Image from 'next/image';

interface Partner {
  id: string;
  name: string;
  logo: string;
}

const PARTNERS: Partner[] = [
  { id: 'cnas', name: 'CNAS', logo: '/partners/cnas.png' },
  { id: 'casnos', name: 'CASNOS', logo: '/partners/casnos.png' },
  { id: 'sonatrach', name: 'Sonatrach', logo: '/partners/sonatrach.png' },
  { id: 'sonelgaz', name: 'Sonelgaz', logo: '/partners/sonelgaz.png' },
  { id: 'cosider', name: 'Groupe Cosider', logo: '/partners/cosider.png' },
  { id: 'air-algerie', name: 'Air Algérie', logo: '/partners/air-algerie.png' },
  { id: 'protection-civile', name: 'Protection Civile', logo: '/partners/protection-civile.png' },
  { id: 'caarama', name: 'Caarama Assurances', logo: '/partners/caarama.png' },
  { id: 'axa', name: 'AXA Assurances', logo: '/partners/axa.png' },
  { id: 'inter-partner', name: 'Inter Partner Assistance', logo: '/partners/inter-partner.png' },
];

export default function SectionConventions() {
  // Duplicate array multiple times for a continuous, seamless infinite loop
  const marqueeList = [...PARTNERS, ...PARTNERS, ...PARTNERS];

  return (
    <div
      id="conventions"
      className="w-full bg-[#101338] border-y border-white/10 py-5 sm:py-6 overflow-hidden relative select-none"
      aria-label="Conventions et Partenaires Clinique Nedjma"
    >
      {/* =======================================================================
          SMALL TITLE AT THE TOP (Centered, letter-spaced, no dot)
          ======================================================================= */}
      <div className="text-center mb-3 sm:mb-4 px-6">
        <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-white/50 inline-block font-sans">
          CONVENTIONS
        </span>
      </div>

      {/* =======================================================================
          SCROLLING LINE WITH CLEAN TRANSPARENT GRADIENT DEGRADATIONS (LEFT & RIGHT)
          ======================================================================= */}
      <div className="relative w-full overflow-hidden">
        
        {/* Left Transparent Degradation (No yellow) */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-r from-[#101338] via-[#101338]/85 to-transparent z-10" />

        {/* Right Transparent Degradation (No yellow) */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-44 bg-gradient-to-l from-[#101338] via-[#101338]/85 to-transparent z-10" />

        {/* Continuous Looping Track */}
        <div className="animate-ticker flex items-center">
          {marqueeList.map((partner, index) => (
            <div
              key={`${partner.id}-${index}`}
              className="inline-flex items-center gap-3 sm:gap-3.5 shrink-0 px-6 sm:px-8"
            >
              {/* Transparent PNG Logo */}
              <div className="relative h-6 sm:h-7 w-auto shrink-0 flex items-center justify-center opacity-85 hover:opacity-100 transition-opacity">
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={60}
                  height={36}
                  className="h-5 sm:h-6 w-auto object-contain filter saturate-[1.05]"
                />
              </div>

              {/* Company Name */}
              <span className="font-sans font-medium text-xs sm:text-[13px] tracking-wide text-white/80 whitespace-nowrap">
                {partner.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
