'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function HeroEclipse() {
  return (
    <section
      id="accueil"
      className="relative w-full min-h-screen flex items-center bg-[#070D24] overflow-hidden scroll-mt-20"
    >
      {/* =========================================================================
          LAYER 01: Master Background Composite Image
          ========================================================================= */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-composite-bg.jpg"
          alt="Clinique Nedjma — Établissement Médico-Chirurgical à Kouba, Alger"
          fill
          className="object-cover object-center filter saturate-[1.03] contrast-[1.02]"
          priority
        />
      </div>

      {/* =========================================================================
          LAYER 02: Shining Yellow Arc
          Traced precisely along the boundary between the blue area and the daylight photo
          ========================================================================= */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-15"
        viewBox="0 0 1024 576"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Shining Yellow Arc Gradient */}
          <linearGradient id="yellowShineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2A3" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#FFD13B" stopOpacity="1" />
            <stop offset="70%" stopColor="#FBB900" stopOpacity="1" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.9" />
          </linearGradient>

          {/* Core Beam Radiant Glow */}
          <linearGradient id="arcCoreBeam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFF2A3" stopOpacity="1" />
            <stop offset="100%" stopColor="#FBB900" stopOpacity="0.85" />
          </linearGradient>

          {/* Shining Arc Intense Glow Filter */}
          <filter id="arcGlowIntense" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur1" />
            <feGaussianBlur stdDeviation="12" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ambient Radiant Glow along the Arc */}
        <path
          d="M 300 0 C 420 120, 445 260, 400 380 C 360 460, 310 520, 250 576"
          stroke="#FFD13B"
          strokeWidth="10"
          opacity="0.38"
          filter="url(#arcGlowIntense)"
        />

        {/* The Shining Yellow Arc */}
        <path
          d="M 300 0 C 420 120, 445 260, 400 380 C 360 460, 310 520, 250 576"
          stroke="url(#yellowShineGrad)"
          strokeWidth="3.5"
          filter="url(#arcGlowIntense)"
        />

        {/* White-Gold Core Highlight */}
        <path
          d="M 300 0 C 420 120, 445 260, 400 380 C 360 460, 310 520, 250 576"
          stroke="url(#arcCoreBeam)"
          strokeWidth="1.4"
          opacity="0.92"
        />
      </svg>

      {/* =========================================================================
          LAYER 03: Radiant Floaty Stars (Positioned Directly on the Shining Arc)
          Using independent absolute positioning with zero SVG transform clobbering
          ========================================================================= */}

      {/* Star 1 — Upper Star (Zenith, 35% Left, 17% Top) */}
      <motion.div
        className="absolute pointer-events-none z-20"
        style={{ left: '35%', top: '17%' }}
        animate={{
          y: [0, -8, 2, -6, 0],
          x: [0, 3, -2, 2, 0],
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_12px_rgba(255,209,59,0.8)]">
          <svg width="44" height="44" viewBox="-30 -30 60 60" fill="none">
            {/* Halo */}
            <circle cx="0" cy="0" r="16" fill="rgba(255, 209, 59, 0.35)" />
            {/* Primary Diamond Star Rays */}
            <path
              d="M 0 -28 L 3.8 -4 L 28 0 L 3.8 4 L 0 28 L -3.8 4 L -28 0 L -3.8 -4 Z"
              fill="url(#yellowShineGrad)"
            />
            {/* Secondary Diagonal Diamond Rays */}
            <path
              d="M 0 -13 L 2.5 -2.5 L 13 0 L 2.5 2.5 L 0 13 L -2.5 2.5 L -13 0 L -2.5 -2.5 Z"
              transform="rotate(45)"
              fill="#FFF2A3"
            />
            <circle cx="0" cy="0" r="2.8" fill="#FFFFFF" />
          </svg>
        </div>
      </motion.div>

      {/* Star 2 — Upper-Mid Star (Apex, 41.5% Left, 35% Top) — Major Radiant Star */}
      <motion.div
        className="absolute pointer-events-none z-20"
        style={{ left: '41.5%', top: '35%' }}
        animate={{
          y: [0, 8, -4, 6, 0],
          x: [0, -4, 3, -2, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 7.8,
          delay: 0.3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_16px_rgba(255,209,59,0.9)]">
          <svg width="54" height="54" viewBox="-36 -36 72 72" fill="none">
            <circle cx="0" cy="0" r="20" fill="rgba(255, 209, 59, 0.4)" />
            <path
              d="M 0 -34 L 4.5 -5 L 34 0 L 4.5 5 L 0 34 L -4.5 5 L -34 0 L -4.5 -5 Z"
              fill="url(#yellowShineGrad)"
            />
            <path
              d="M 0 -16 L 3 -3 L 16 0 L 3 3 L 0 16 L -3 3 L -16 0 L -3 -3 Z"
              transform="rotate(45)"
              fill="#FFF2A3"
            />
            <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
          </svg>
        </div>
      </motion.div>

      {/* Star 3 — Lower-Mid Star (39% Left, 55% Top) */}
      <motion.div
        className="absolute pointer-events-none z-20"
        style={{ left: '39%', top: '55%' }}
        animate={{
          y: [0, -9, 3, 7, 0],
          x: [0, 4, -3, -3, 0],
          scale: [1, 1.10, 1],
        }}
        transition={{
          duration: 8.2,
          delay: 0.7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_12px_rgba(255,209,59,0.75)]">
          <svg width="40" height="40" viewBox="-28 -28 56 56" fill="none">
            <circle cx="0" cy="0" r="14" fill="rgba(255, 209, 59, 0.3)" />
            <path
              d="M 0 -25 L 3.4 -3.5 L 25 0 L 3.4 3.5 L 0 25 L -3.4 3.5 L -25 0 L -3.4 -3.5 Z"
              fill="url(#yellowShineGrad)"
            />
            <path
              d="M 0 -12 L 2 -2 L 12 0 L 2 2 L 0 12 L -2 2 L -12 0 L -2 -2 Z"
              transform="rotate(45)"
              fill="#FFF2A3"
            />
            <circle cx="0" cy="0" r="2.5" fill="#FFFFFF" />
          </svg>
        </div>
      </motion.div>

      {/* Star 4 — Lower Arc Star (33% Left, 74% Top) */}
      <motion.div
        className="absolute pointer-events-none z-20"
        style={{ left: '33%', top: '74%' }}
        animate={{
          y: [0, 6, -5, 4, 0],
          x: [0, -3, 3, -2, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 7.0,
          delay: 1.1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_10px_rgba(255,209,59,0.7)]">
          <svg width="34" height="34" viewBox="-24 -24 48 48" fill="none">
            <circle cx="0" cy="0" r="12" fill="rgba(255, 209, 59, 0.28)" />
            <path
              d="M 0 -21 L 2.8 -3 L 21 0 L 2.8 3 L 0 21 L -2.8 3 L -21 0 L -2.8 -3 Z"
              fill="url(#yellowShineGrad)"
            />
            <path
              d="M 0 -10 L 1.8 -1.8 L 10 0 L 1.8 1.8 L 0 10 L -1.8 1.8 L -10 0 L -1.8 -1.8 Z"
              transform="rotate(45)"
              fill="#FFF2A3"
            />
            <circle cx="0" cy="0" r="2.2" fill="#FFFFFF" />
          </svg>
        </div>
      </motion.div>

      {/* =========================================================================
          LAYER 04: Editorial Typography (Strictly Inside the Left Blue Sanctuary)
          Carefully scaled down to ensure everything and CTAs remain comfortably within blue
          ========================================================================= */}
      <div className="relative z-20 max-w-[420px] sm:max-w-[460px] lg:max-w-[390px] xl:max-w-[440px] 2xl:max-w-[480px] pl-6 sm:pl-12 lg:pl-16 xl:pl-20 pr-4 pt-28 sm:pt-32 lg:pt-24 pb-16 flex flex-col justify-center gap-5 sm:gap-6 text-[#FAF7F2]">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2.5 text-[10px] sm:text-[11px] font-bold tracking-[0.2em] text-[#FFD13B] uppercase">
          <span className="w-6 h-[1.5px] bg-[#FFD13B]" />
          <span>ÉTABLISSEMENT MÉDICO-CHIRURGICAL · KOUBA</span>
        </div>

        {/* Main Headline (Proportionately scaled to stay 100% inside the blue area) */}
        <h1 className="font-editorial-serif text-3xl sm:text-4xl lg:text-[40px] xl:text-[48px] 2xl:text-[54px] leading-[1.06] font-normal tracking-tight text-[#FAF7F2]">
          L'art de veiller.<br />
          <em className="italic text-[#FFD13B] font-normal">La vocation de guérir.</em>
        </h1>

        {/* Supporting Line */}
        <p className="text-sm sm:text-base font-medium text-[#FAF7F2]/85 tracking-wide -mt-1 sm:-mt-2">
          Depuis 1982, au cœur de Kouba.
        </p>

        {/* Dual Action Pill CTAs (Ergonomic & Fully Inside Blue Area) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center gap-2 bg-[#FBB900] hover:bg-[#FFD13B] text-[#0A1230] text-xs sm:text-[13px] font-bold tracking-wide px-5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all shadow-[0_4px_16px_rgba(251,185,0,0.35)] hover:-translate-y-0.5 text-center group shrink-0"
          >
            <span>Prendre rendez-vous</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <Link
            href="#clinique"
            className="inline-flex items-center justify-center gap-2 text-xs sm:text-[13px] font-medium text-white px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/40 hover:border-white hover:bg-white/10 transition-colors text-center group shrink-0"
          >
            <span>Découvrir la clinique</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

    </section>
  );
}
