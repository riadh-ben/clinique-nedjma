'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
    <footer className="bg-[#0A0D26] text-[#FAF7F2] border-t border-[#FBB900]/30 pt-16 pb-12 px-6 sm:px-10 lg:px-16 relative overflow-hidden">
      
      {/* Background ambient gold/navy glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#FBB900]/5 blur-3xl pointer-events-none" />

      <div className="max-w-[1540px] mx-auto space-y-12 relative z-10">
        
        {/* Top Grid: Brand & Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-12 border-b border-[#FAF7F2]/10 items-start">
          
          {/* Col 1: Brand & Historical Identity (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 shrink-0">
                <Image
                  src="/logo-official.png"
                  alt="Clinique Nedjma Logo Officiel"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-editorial-serif text-2xl font-bold tracking-tight text-white block">
                  CLINIQUE NEDJMA
                </span>
                <span className="text-xs font-semibold text-[#FBB900] tracking-widest uppercase block">
                  Établissement Médico-Chirurgical · Kouba
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#FAF7F2]/75 leading-relaxed max-w-md font-normal">
              Fondée en 1982 sur les hauteurs de Kouba, la Clinique Nedjma conjugue rigueur opératoire multidisciplinaire, bienveillance humaine et permanence des soins 24h/24 et 7j/7.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[11px] text-[#FBB900] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Agréé Sécurité Sociale CNAS · CASNOS</span>
            </div>
          </div>

          {/* Col 2: Official Contact Details (7 cols) */}
          <div className="md:col-span-7 space-y-5">
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#FBB900] pb-2 border-b border-white/10">
              CONTACT
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs sm:text-sm text-[#FAF7F2]/85">
              
              {/* Email & Phone numbers */}
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#FBB900] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-[#FAF7F2]/50 block uppercase font-bold">Courriel</span>
                    <a
                      href="mailto:info@cliniquenedjma.com"
                      className="hover:text-[#FBB900] transition-colors underline font-medium"
                    >
                      info@cliniquenedjma.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#FBB900] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-[#FAF7F2]/50 block uppercase font-bold">Lignes Directes</span>
                    <div className="font-semibold text-white tracking-wide space-y-0.5">
                      <div><a href="tel:0770514084" className="hover:text-[#FBB900]">0770 51 40 84</a> (Urgences 24/7)</div>
                      <div><a href="tel:0560058951" className="hover:text-[#FBB900]">0560 05 89 51</a> (Permanence)</div>
                      <div><a href="tel:0560058953" className="hover:text-[#FBB900]">0560 05 89 53</a> (Standard)</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Physical Address */}
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#FBB900] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-[#FAF7F2]/50 block uppercase font-bold">Adresse Clinique</span>
                    <p className="leading-relaxed">
                      63 Les Quatre Chemins de Kouba, Alger, Algérie<br />
                      <strong className="text-white">Station des Ateliers</strong>
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Middle Navigation Links (Original Website Structure) */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-3 text-xs sm:text-[13px] text-[#FAF7F2]/80 border-b border-[#FAF7F2]/10 pb-8">
          <Link
            href="#clinique"
            onClick={(e) => handleScroll(e, '#clinique')}
            className="hover:text-[#FFD13B] transition-colors"
          >
            À propos
          </Link>
          <span className="text-[#FAF7F2]/25">•</span>
          <Link
            href="#faq"
            onClick={(e) => handleScroll(e, '#faq')}
            className="hover:text-[#FFD13B] transition-colors"
          >
            Droits et responsabilités
          </Link>
          <span className="text-[#FAF7F2]/25">•</span>
          <Link
            href="#faq"
            onClick={(e) => handleScroll(e, '#faq')}
            className="hover:text-[#FFD13B] transition-colors"
          >
            Heures de visites
          </Link>
          <span className="text-[#FAF7F2]/25">•</span>
          <a
            href="mailto:info@cliniquenedjma.com?subject=Candidature%20Clinique%20Nedjma"
            className="hover:text-[#FFD13B] transition-colors"
          >
            Recrutement
          </a>
        </div>

        {/* Bottom Legal Disclaimer & Copyright (Word-for-word from original website) */}
        <div className="space-y-5 text-xs text-[#FAF7F2]/60 leading-relaxed">
          <p className="text-justify sm:text-left font-light">
            Les informations disponibles sur ce site sont fournies uniquement à titre informatif. Bien que nous mettions tout en œuvre pour assurer leur exactitude et leur mise à jour, nous ne pouvons garantir leur précision. Pour des informations complètes et détaillées, nous vous invitons à contacter directement la clinique.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#FAF7F2]/10 text-[11px] text-[#FAF7F2]/50">
            <div>
              &copy; 2026 CLINIQUE NEDJMA · Fondée en 1982
            </div>
            <div>
              Établissement Médico-Chirurgical Privé · Kouba, Alger
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
