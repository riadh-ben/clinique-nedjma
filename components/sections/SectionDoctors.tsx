'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { X, Clock, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Doctor {
  id: string;
  name: string;
  post: string;
  pole: string;
  initials: string;
  photo: string;
  summary: string;
  details: string[];
  disponibilite: string;
}

const DOCTORS: Doctor[] = [
  {
    id: 'dr-afetouche',
    name: 'Dr. N Afetouche',
    post: 'Maternité · Gynéco-Obstétrique',
    pole: 'Gynécologie Obstétrique & Maternité',
    initials: 'NA',
    photo: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=800&q=80',
    summary: 'Accompagnement obstétrical complet, suivi prénatal et accouchements au sein de l’équipe féminine de la clinique.',
    details: [
      'Suivi médical régulier de la grossesse et préparation à l’accouchement',
      'Consultations gynécologiques et dépistages préventifs',
      'Prise en charge des accouchements physiologiques et dystociques',
      'Chirurgie gynécologique fonctionnelle',
    ],
    disponibilite: 'Consultations programmées & astreinte maternité',
  },
  {
    id: 'dr-bali',
    name: 'Dr. Bali',
    post: 'Réanimation · Anesthésie',
    pole: 'Réanimation Médicale & Anesthésiologie',
    initials: 'BA',
    photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80',
    summary: 'Prise en charge anesthésique des blocs opératoires et surveillance per et post-opératoire continue.',
    details: [
      'Consultations et évaluations pré-anesthésiques approfondies',
      'Anesthésie générale, loco-régionale et rachidienne',
      'Surveillance continue et monitorage en salle de réveil',
      'Réanimation polyvalente des défaillances aiguës',
    ],
    disponibilite: 'Garde continue & astreinte blocs opératoires 24/7',
  },
  {
    id: 'dr-benachour',
    name: 'Dr. M Benachour',
    post: 'Gastro-entérologie · Hépatologie',
    pole: 'Gastroentérologie & Endoscopie Digestive',
    initials: 'MB',
    photo: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=800&q=80',
    summary: 'Diagnostic et traitement des pathologies digestives et hépato-biliaires avec explorations endoscopiques haute définition.',
    details: [
      'Gastroscopie diagnostique et biopsies muqueuses',
      'Colonoscopie de dépistage et résection de polypes',
      'Prise en charge des maladies hépatobiliaires et pancréatiques',
      'Bilan des troubles fonctionnels et inflammatoires intestinaux',
    ],
    disponibilite: 'Consultations sur rendez-vous & explorations programmées',
  },
  {
    id: 'dr-bensaid',
    name: 'Dr. M Bensaid',
    post: 'Orthopédie · Traumatologie',
    pole: 'Chirurgie Orthopédique & Traumatologie',
    initials: 'MB',
    photo: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80',
    summary: 'Chirurgie réparatrice et reconstructrice ostéo-articulaire, arthroscopie et traumatologie d’urgence.',
    details: [
      'Chirurgie prothétique de la hanche (PTH) et du genou (PTG)',
      'Chirurgie arthroscopique mini-invasive articulaire',
      'Prise en charge des traumatismes osseux et ligamentaires',
      'Suivi post-opératoire et coordination de rééducation',
    ],
    disponibilite: 'Consultations spécialisées & urgences traumatologiques',
  },
  {
    id: 'dr-benghanem',
    name: 'Dr. A Benghanem',
    post: 'Pédiatrie · Néonatologie',
    pole: 'Pédiatrie & Pôle Mère-Enfant',
    initials: 'AB',
    photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80',
    summary: 'Suivi médical pédiatrique continu, soins néonataux en salle de naissance et urgences pédiatriques.',
    details: [
      'Examens systématiques et réanimation néonatale dès la naissance',
      'Suivi régulier du développement staturo-pondéral et psychomoteur',
      'Application du calendrier national de vaccination',
      'Prise en charge des pathologies pédiatriques aiguës',
    ],
    disponibilite: 'Consultations régulières & astreinte pédiatrique',
  },
  {
    id: 'dr-chaker',
    name: 'Dr. Y Chaker',
    post: 'Maternité · Gynéco-Obstétrique',
    pole: 'Gynécologie Obstétrique & Maternité',
    initials: 'YC',
    photo: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=800&q=80',
    summary: 'Expertise obstétricale, échographies fœtales et suivi bienveillant de la femme à toutes les étapes de la maternité.',
    details: [
      'Consultations de surveillance prénatale et post-natale',
      'Échographies morphologiques et biométriques fœtales',
      'Prise en charge des accouchements physiologiques',
      'Suivi gynécologique préventif et contraception',
    ],
    disponibilite: 'Consultations sur rendez-vous & permanence maternité',
  },
  {
    id: 'dr-mekki',
    name: 'Dr. A Mekki',
    post: 'Réanimation · Anesthésie',
    pole: 'Réanimation Médicale & Soins Continus',
    initials: 'AM',
    photo: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=800&q=80',
    summary: 'Protocoles d’analgésie, sécurité anesthésique des interventions et réanimation médicale polyvalente.',
    details: [
      'Anesthésie obstétricale et analgésie du travail (péridurale)',
      'Gestion anesthésique des interventions chirurgicales lourdes',
      'Surveillance monitorée et soins critiques en unité de soins continus',
      'Interventions en urgence vitale 24h/24',
    ],
    disponibilite: 'Astreinte chirurgicale & présence continue 24/7',
  },
  {
    id: 'dr-sid',
    name: 'Dr. M Sid',
    post: 'Chirurgie Générale',
    pole: 'Chirurgie Viscérale & Abdominale',
    initials: 'MS',
    photo: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=800&q=80',
    summary: 'Chirurgie viscérale, abdominale et de la paroi, privilégiant les abords mini-invasifs par cœlioscopie.',
    details: [
      'Chirurgie cœlioscopique mini-invasive (vésicule, appendice)',
      'Cures chirurgicales de hernies inguinales et éventrations',
      'Chirurgie viscérale et digestive programmée',
      'Prise en charge des urgences chirurgicales abdominales',
    ],
    disponibilite: 'Consultations chirurgicales & urgences opératoires',
  },
];

export default function SectionDoctors() {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  return (
    <section
      id="medecins"
      className="w-full bg-[#FAF7F2] py-24 sm:py-32 border-b border-[#1E2260]/10 scroll-mt-20 relative overflow-hidden"
    >
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#1E2260]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20 pb-8 border-b border-[#1E2260]/12">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-editorial-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1E2260] leading-tight tracking-tight">
              Médecins & Spécialistes Référents
            </h2>
            <p className="text-base sm:text-lg text-[#1E2260]/80 font-normal leading-relaxed">
              L’équipe médicale permanente de la Clinique Nedjma réunit des praticiens chevronnés au service de la santé des familles à Kouba.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#1E2260]/15 shadow-xs text-xs font-semibold text-[#1E2260]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Praticiens Hospitaliers & Spécialistes</span>
            </div>
          </div>
        </div>

        {/* 8 Doctors Grid (Clicking a card opens the pop-in modal window) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-start">
          {DOCTORS.map((doc) => (
            <div
              key={doc.id}
              onClick={() => setSelectedDoctor(doc)}
              className="cursor-pointer group bg-white rounded-2xl border border-[#1E2260]/10 hover:border-[#FBB900]/70 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col hover:-translate-y-1"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedDoctor(doc);
                }
              }}
              aria-label={`Consulter la fiche du ${doc.name}`}
            >
              {/* Photo Plate with Name & Post Overlay */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#1E2260]">
                <Image
                  src={doc.photo}
                  alt={doc.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500 filter saturate-[1.05]"
                />
                
                {/* Contrast Gradient for Name Legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101338]/95 via-[#101338]/35 to-transparent" />

                {/* Top-Left: Department Watermark Tag */}
                <div className="absolute top-3 left-3 bg-[#101338]/85 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider text-[#FFD13B] border border-white/10">
                  {doc.pole.split('&')[0].trim()}
                </div>

                {/* Top-Right: Info Action Indicator */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#101338]/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#FBB900] group-hover:bg-[#FBB900] group-hover:text-[#101338] transition-colors shadow-md">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                {/* Bottom Overlay: Name and Post */}
                <div className="absolute bottom-0 left-0 right-0 p-5 pt-10 space-y-1">
                  <h3 className="font-editorial-serif text-2xl font-bold text-white tracking-tight leading-snug group-hover:text-[#FFD13B] transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-extrabold text-[#FBB900] uppercase tracking-wider">
                    {doc.post}
                  </p>
                </div>
              </div>

              {/* Bottom Action Bar */}
              <div className="px-5 py-3.5 bg-white border-t border-[#1E2260]/8 flex items-center justify-between text-xs font-semibold text-[#1E2260]">
                <span className="text-[#1E2260]/75 group-hover:text-[#1E2260] transition-colors">
                  Détails & prise en charge
                </span>
                <span className="text-[#FBB900] group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* =======================================================================
          POPUP MODAL WINDOW FOR DOCTORS
          (Identical layout as services: Picture Left, Info Right, Fits Screen,
           NO CTA button: no booking, no calls, just closing button in top-right)
          ======================================================================= */}
      <AnimatePresence>
        {selectedDoctor && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDoctor(null)}
              className="fixed inset-0 bg-[#060B24]/85 backdrop-blur-md"
            />

            {/* Modal Dialog Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-4xl bg-[#141A4A] border border-[#FBB900]/40 rounded-2xl sm:rounded-3xl shadow-2xl z-10 overflow-hidden my-auto max-h-[92vh] flex flex-col md:flex-row"
            >
              {/* Close Button in Top-Right Corner */}
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                className="absolute top-3.5 right-3.5 z-30 w-8 h-8 rounded-full bg-[#0A0E2A]/80 hover:bg-[#FBB900] text-white hover:text-[#0A0E2A] flex items-center justify-center transition-colors border border-white/20 shadow-lg cursor-pointer"
                aria-label="Fermer la fenêtre"
              >
                <X className="w-4 h-4" />
              </button>

              {/* LEFT SIDE: Doctor Portrait Photographic Plate */}
              <div className="relative w-full md:w-5/12 h-56 sm:h-64 md:h-auto min-h-[220px] bg-[#0A0E2A] shrink-0 overflow-hidden">
                <Image
                  src={selectedDoctor.photo}
                  alt={selectedDoctor.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-top filter saturate-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-[#141A4A]/80" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141A4A] via-transparent to-transparent md:hidden" />

                {/* Left Tags / Monogram */}
                <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FBB900] bg-[#0A0E2A]/90 backdrop-blur-md px-2.5 py-1 rounded border border-white/10 w-fit">
                    {selectedDoctor.pole}
                  </span>
                </div>
              </div>

              {/* RIGHT SIDE: Doctor Information */}
              <div className="w-full md:w-7/12 p-5 sm:p-7 flex flex-col justify-between overflow-y-auto text-[#FAF7F2] gap-4">
                
                {/* Header Information */}
                <div className="space-y-1.5 pr-8">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FBB900]">
                    Corps Médical Permanent · Clinique Nedjma
                  </span>
                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {selectedDoctor.name}
                  </h3>
                  <p className="text-xs font-extrabold text-[#FBB900] uppercase tracking-wider">
                    {selectedDoctor.post}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#FAF7F2]/85 leading-relaxed pt-1">
                    {selectedDoctor.summary}
                  </p>
                </div>

                {/* Key Interventions / Details */}
                <div className="bg-[#0A0E2A]/50 rounded-xl p-3.5 sm:p-4 border border-[#FAF7F2]/10 space-y-2">
                  <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#FBB900]">
                    Domaines d’intervention & Prise en charge :
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#FAF7F2]/90">
                    {selectedDoctor.details.map((detail, index) => (
                      <li key={index} className="flex items-start gap-1.5 leading-tight">
                        <span className="text-[#FBB900] text-[10px] shrink-0 mt-0.5">✦</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Availability Box */}
                <div className="p-3 rounded-xl bg-[#0A0E2A]/60 border border-[#FAF7F2]/10 flex items-start gap-2.5 text-xs text-[#FAF7F2]/80">
                  <Clock className="w-4 h-4 text-[#FBB900] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="font-bold text-[#FBB900] block uppercase tracking-wider text-[10px]">
                      Disponibilité & Permanence :
                    </span>
                    <p className="text-[11px] leading-tight text-white font-medium">{selectedDoctor.disponibilite}</p>
                  </div>
                </div>

                {/* Footer: Strictly informational, NO CTA BUTTON (no booking, no calls) */}
                <div className="pt-3 border-t border-[#FAF7F2]/10 flex items-center justify-between text-[11px] text-[#FAF7F2]/60">
                  <span>Clinique Médico-Chirurgicale Nedjma · Kouba</span>
                  <span className="text-[#FFD13B]">Praticien Référent</span>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
