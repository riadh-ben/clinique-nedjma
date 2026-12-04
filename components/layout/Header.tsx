'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Menu, X, ChevronRight, MessageSquare } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'La Clinique', href: '#clinique' },
  { label: 'Services', href: '#services' },
  { label: 'Médecins', href: '#medecins' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');

  useEffect(() => {
    const handleScroll = () => {
      // Background transition trigger
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section detection
      const sectionIds = ['contact', 'faq', 'avis', 'medecins', 'services', 'clinique', 'conventions', 'accueil'];
      const scrollPosition = window.scrollY + 140;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false);
    if (href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#1E2260]/10 shadow-sm py-3'
            : 'bg-transparent border-b border-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-[1540px] mx-auto px-6 sm:px-10 flex items-center justify-between">
          
          {/* Left: Brand Identity */}
          <Link
            href="#accueil"
            onClick={(e) => handleNavClick(e, '#accueil')}
            className="flex items-center gap-3.5 group"
            aria-label="Accueil Clinique Nedjma"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo-official.png"
                alt="Clinique Nedjma Logo Officiel"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span
                className={`font-body-sans text-base sm:text-lg font-extrabold tracking-wider uppercase leading-tight transition-colors duration-300 ${
                  isScrolled ? 'text-[#1E2260]' : 'text-white'
                }`}
              >
                CLINIQUE NEDJMA
              </span>
              <span
                className={`text-[10px] sm:text-[11px] tracking-wider uppercase font-semibold transition-colors duration-300 ${
                  isScrolled ? 'text-[#5C6479]' : 'text-[#FAF7F2]/80'
                }`}
              >
                Établissement Médico-Chirurgical · Kouba
              </span>
            </div>
          </Link>

          {/* Center: Full 7-Section Navigation Links (Desktop) */}
          <nav className="hidden xl:flex items-center gap-7 text-[13px] font-medium">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative py-1 transition-colors duration-200 ${
                    isActive
                      ? isScrolled
                        ? 'text-[#1E2260] font-bold'
                        : 'text-white font-bold'
                      : isScrolled
                      ? 'text-[#1E2260]/75 hover:text-[#1E2260]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FBB900] rounded-full transition-all" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Emergency Hotline & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 sm:gap-5">
            <a
              href="tel:0770514084"
              className={`hidden sm:flex items-center gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-300 group ${
                isScrolled
                  ? 'bg-[#1E2260]/5 border border-[#1E2260]/15 text-[#1E2260] hover:bg-[#FBB900] hover:text-[#1E2260]'
                  : 'bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white'
              }`}
              title="Ligne directe d'urgence médico-chirurgicale"
            >
              <Phone className="w-4 h-4 text-[#FBB900] group-hover:scale-110 transition-transform" />
              <span className="text-sm font-bold tracking-tight">
                0770 51 40 84
              </span>
            </a>

            {/* Mobile Hamburger Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`xl:hidden p-2.5 rounded-lg transition-colors ${
                isScrolled
                  ? 'text-[#1E2260] hover:bg-[#1E2260]/5'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Ouvrir le menu de navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Navigation Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 xl:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#060B24]/80 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Slide-out Menu Panel */}
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-xs sm:max-w-sm bg-[#101338] text-[#FAF7F2] p-6 sm:p-8 flex flex-col justify-between shadow-2xl z-50 overflow-y-auto border-l border-[#FAF7F2]/10">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-[#FAF7F2]/10">
                <div className="flex items-center gap-3">
                  <div className="relative w-8 h-8 shrink-0">
                    <Image
                      src="/logo-official.png"
                      alt="Clinique Nedjma Logo"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="font-bold text-sm text-white uppercase tracking-wider">
                    Clinique Nedjma
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Fermer le menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-2 py-6">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.href.replace('#', '');
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#FBB900] text-[#101338] font-bold'
                          : 'text-[#FAF7F2]/80 hover:bg-[#FAF7F2]/5 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#101338]' : 'text-[#FAF7F2]/40'}`} />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Drawer Bottom Actions */}
            <div className="pt-6 border-t border-[#FAF7F2]/10 space-y-3">
              <a
                href="tel:0770514084"
                className="flex items-center justify-center gap-2.5 w-full bg-[#FBB900] text-[#101338] font-bold py-3 rounded-lg text-sm tracking-wide shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>Urgences : 0770 51 40 84</span>
              </a>

              <a
                href="https://wa.me/213770514084"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg text-sm tracking-wide transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp 24/7</span>
              </a>

              <div className="text-center pt-2">
                <span className="text-[11px] text-[#FAF7F2]/60 uppercase tracking-widest font-semibold">
                  Kouba, Alger — Depuis 1982
                </span>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
