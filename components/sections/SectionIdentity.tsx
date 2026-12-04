import React from 'react';
import Image from 'next/image';

export default function SectionIdentity() {
  return (
    <section
      id="clinique"
      className="w-full bg-[#FAF7F2] py-24 sm:py-32 border-b border-[#1E2260]/10 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        
        {/* Section Identification */}
        <div className="max-w-3xl mb-14 sm:mb-18">
          <h2 className="font-editorial-serif text-4xl sm:text-5xl lg:text-[54px] font-normal text-[#1E2260] leading-[1.1] tracking-tight">
            Quatre décennies de dévouement médical sur les hauteurs de Kouba.
          </h2>
        </div>

        {/* Asymmetrical Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Narrative & Values (7 cols) */}
          <div className="lg:col-span-7 space-y-7 text-[#3D445C]">
            
            <div className="border-l-2 border-[#D4AF37] pl-6 py-1">
              <p className="text-xl sm:text-2xl font-editorial-serif text-[#1E2260] leading-relaxed italic">
                « Fondée en 1982, la Clinique Nedjma s'est érigée comme un repère de confiance à Alger, conjuguant rigueur chirurgicale et bienveillance humaine. »
              </p>
            </div>

            <p className="text-base sm:text-[17px] leading-relaxed text-[#1E2260]/85 font-normal">
              Implantée au cœur historique de Kouba, notre maison de santé veille sans interruption sur la santé des familles algéroises. Nous croyons que chaque acte médical engage autant l&apos;éthique de l&apos;écoute que l&apos;exigence technique du geste.
            </p>

            <p className="text-base sm:text-[17px] leading-relaxed text-[#1E2260]/85 font-normal">
              Conventionné avec la <strong className="text-[#1E2260] font-semibold">CNAS</strong> et la <strong className="text-[#1E2260] font-semibold">CASNOS</strong>, notre établissement facilite l&apos;accès aux soins médico-chirurgicaux essentiels en tiers-payant, dans le respect absolu de la dignité de nos patients.
            </p>

            {/* Editorial Institutional Values (3 Minimalist Columns, No Heavy Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#1E2260]/12">
              <div className="space-y-1.5">
                <span className="text-xs font-extrabold tracking-widest text-[#D4AF37] uppercase">
                  01 · Rigueur
                </span>
                <h3 className="font-bold text-[#1E2260] text-sm tracking-wide">
                  Excellence Clinique
                </h3>
                <p className="text-xs text-[#5C6479] leading-relaxed">
                  Praticiens hospitalo-universitaires et chirurgiens chevronnés aux blocs opératoires.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-extrabold tracking-widest text-[#D4AF37] uppercase">
                  02 · Humanité
                </span>
                <h3 className="font-bold text-[#1E2260] text-sm tracking-wide">
                  Éthique & Respect
                </h3>
                <p className="text-xs text-[#5C6479] leading-relaxed">
                  Accompagnement personnalisé, respectueux de l&apos;intimité et du bien-être des familles.
                </p>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-extrabold tracking-widest text-[#D4AF37] uppercase">
                  03 · Vigilance
                </span>
                <h3 className="font-bold text-[#1E2260] text-sm tracking-wide">
                  Sécurité Sanitaire
                </h3>
                <p className="text-xs text-[#5C6479] leading-relaxed">
                  Normes d&apos;asepsie hospitalière strictes et traçabilité rigoureuse de la stérilisation.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Refined Architectural Image Framing (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-xl border border-[#1E2260]/15 bg-[#101338]">
              <Image
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80"
                alt="Environnement de soins et infrastructure de la Clinique Nedjma"
                fill
                className="object-cover saturate-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101338]/50 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Discreet Architectural Caption Below */}
            <div className="mt-3.5 flex items-center justify-between text-xs text-[#5C6479]">
              <span className="font-semibold text-[#1E2260]">Clinique Nedjma — Kouba</span>
              <span className="tracking-widest uppercase text-[#D4AF37] font-bold">Maison de santé depuis 1982</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
