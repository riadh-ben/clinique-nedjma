'use client';

import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, AlertCircle } from 'lucide-react';

export default function FloatingEmergencyCTA() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-2 sm:gap-3 filter drop-shadow-[0_12px_24px_rgba(16,19,56,0.35)]">
      
      {/* WhatsApp Quick Assistance Floating Button */}
      <a
        href="https://wa.me/213770514084"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter la clinique par WhatsApp"
        className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-105 active:scale-95 group"
      >
        <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110" />
      </a>

      {/* Main Direct Emergency Phone Call Pill Button */}
      <a
        href="tel:0770514084"
        aria-label="Appeler les urgences de la Clinique Nedjma 24h/24"
        className="group relative flex items-center gap-2.5 sm:gap-3 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full bg-[#1E2260] hover:bg-[#161a4d] text-white border-2 border-[#FBB900] shadow-xl hover:shadow-[0_0_24px_rgba(251,185,0,0.5)] transition-all duration-300 hover:scale-[1.02] active:scale-98"
      >
        {/* Animated Radar Pulse */}
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500" />
        </span>

        {/* Phone Icon */}
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#FBB900] text-[#1E2260] flex items-center justify-center shrink-0 shadow-inner group-hover:rotate-12 transition-transform">
          <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" />
        </div>

        {/* Text Details */}
        <div className="flex flex-col text-left">
          <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FFD13B] leading-none flex items-center gap-1">
            <span>Urgences 24/7</span>
          </span>
          <span className="text-xs sm:text-sm font-bold tracking-tight text-white leading-tight font-sans">
            0770 51 40 84
          </span>
        </div>
      </a>

    </div>
  );
}
