import React from 'react';

const POLES = [
  {
    number: '01',
    category: 'Chirurgie Spécialisée',
    title: 'Chirurgie Orthopédique & Traumatologie',
    summary:
      'Chirurgie prothétique articulaire (hanche et genou), arthroscopie mini-invasive et traumatologie osseuse d’urgence prises en charge par des chirurgiens chevronnés.',
    disciplines: ['Arthroplastie de hanche & genou', 'Chirurgie du rachis & des membres', 'Traumatologie osseuse d’urgence'],
  },
  {
    number: '02',
    category: 'Gynécologie & Maternité',
    badge: 'Équipe 100% Féminine',
    title: 'Pôle Mère-Enfant & Néonatalogie',
    summary:
      'Un espace entièrement dédié à la femme et au nouveau-né, animé par une équipe gynécologique, obstétricale et pédiatrique exclusivement féminine garantissant intimité et sérénité.',
    disciplines: ['Suivi prénatal & accouchement', 'Bloc d’obstétrique dédié', 'Surveillance pédiatrique & néonatale'],
  },
  {
    number: '03',
    category: 'Permanence Critique',
    badge: 'Actif 24/7 Sans Interruption',
    title: 'Urgences Médico-Chirurgicales 24/7',
    summary:
      'Permanence médicale et chirurgicale continue jour et nuit. Déchoquage équipé, bilans immédiats et chirurgiens d’astreinte mobilisables sans délai.',
    disciplines: ['Médecin urgentiste sur place 24h/24', 'Prise en charge sans rendez-vous', 'Accès direct pour ambulances & brancards'],
  },
  {
    number: '04',
    category: 'Plateau Diagnostique & Mobilité',
    title: 'Imagerie Numérique & Soins à Domicile',
    summary:
      'Plateau d’imagerie doté d’un scanner haute définition et unité mobile de soins assurant le suivi post-opératoire et les pansements directement au domicile des patients.',
    disciplines: ['Scanner & radiologie numérique', 'Échographie Doppler couleur', 'Hospitalisation & soins infirmiers à domicile'],
  },
];

export default function SectionPoles() {
  return (
    <section
      id="services"
      className="w-full bg-[#101338] text-[#FAF7F2] py-24 sm:py-32 relative overflow-hidden scroll-mt-20"
    >
      {/* Background celestial glow */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#FBB900]/5 blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        
        {/* Section Header with fine star-ray line */}
        <div className="mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2.5 text-xs font-extrabold tracking-[0.22em] text-[#FBB900] uppercase mb-4">
            <span>✦</span>
            <span>Pôles Médico-Chirurgicaux de Référence</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#FAF7F2]/15 relative">
            <h2 className="font-editorial-serif text-4xl sm:text-5xl lg:text-[54px] font-normal leading-[1.08] tracking-tight max-w-2xl text-[#FAF7F2]">
              Une haute technicité alliée à une vocation humaine.
            </h2>
            <p className="max-w-md text-sm sm:text-base text-[#FAF7F2]/75 leading-relaxed font-normal">
              Quatre départements majeurs organisés pour assurer la continuité des soins, de la première consultation diagnostique à l’intervention chirurgicale et au suivi convalescent.
            </p>

            {/* Extended Star Ray Graphic Anchor */}
            <div className="absolute -bottom-[1px] left-0 w-32 h-[2px] bg-[#FBB900]" />
          </div>
        </div>

        {/* 4 Architectural Editorial Panels (Clean, Uncrowded & Distinctive) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {POLES.map((pole) => (
            <div
              key={pole.number}
              className="relative p-8 sm:p-12 rounded-lg bg-[#161B4E]/60 border border-[#FAF7F2]/10 hover:border-[#D4AF37]/50 transition-colors flex flex-col justify-between group overflow-hidden"
            >
              {/* Star-geometry background watermark */}
              <div className="absolute -right-8 -bottom-8 w-32 h-32 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                <svg viewBox="0 0 100 100" fill="currentColor" className="text-[#FFD13B]">
                  <polygon points="50,0 62,35 98,38 70,62 78,98 50,77 22,98 30,62 2,38 38,35" />
                </svg>
              </div>

              <div>
                {/* Header of panel: Oversized Number & Category */}
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#FAF7F2]/10">
                  <div className="flex items-baseline gap-4">
                    <span className="font-editorial-serif text-5xl sm:text-6xl font-normal text-[#FBB900] tracking-tight">
                      {pole.number}
                    </span>
                    <span className="text-xs uppercase tracking-widest text-[#FAF7F2]/60 font-semibold">
                      {pole.category}
                    </span>
                  </div>

                  {pole.badge && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#101338] bg-[#FBB900] px-3 py-1 rounded">
                      {pole.badge}
                    </span>
                  )}
                </div>

                {/* Expressive Editorial Specialty Title */}
                <h3 className="font-editorial-serif text-2xl sm:text-3xl font-medium text-[#FAF7F2] mb-4 leading-snug group-hover:text-[#FFD13B] transition-colors">
                  {pole.title}
                </h3>

                {/* Editorial Summary */}
                <p className="text-sm sm:text-[15px] text-[#FAF7F2]/80 leading-relaxed font-normal mb-8">
                  {pole.summary}
                </p>
              </div>

              {/* Disciplines Scope with Refined Star Markers */}
              <div className="pt-6 border-t border-[#FAF7F2]/10 space-y-2.5">
                {pole.disciplines.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-[#FAF7F2]/85">
                    <span className="text-[#FBB900] text-xs">✦</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
