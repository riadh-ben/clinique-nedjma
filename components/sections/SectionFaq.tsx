'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const FAQS: FaqItem[] = [
  {
    id: 'visites',
    category: 'Hospitalisation',
    question: 'Quels sont les horaires des visites pour les patients hospitalisés ?',
    answer:
      'Afin de préserver le repos indispensable de nos patients et le bon déroulement des soins médicaux, les visites sont autorisées tous les jours de 13h00 à 15h00 et de 18h00 à 20h00. Les admissions d’urgence et la prise en charge des parturientes s’effectuent quant à elles 24h/24 et 7j/7 sans interruption.',
  },
  {
    id: 'maternite',
    category: 'Maternité & Pôle Féminin',
    question: 'Quelles sont les modalités d’admission pour la maternité ?',
    answer:
      'L’accueil à la maternité est assuré jour et nuit par une équipe médicale, obstétricale et soignante 100% féminine dans le respect absolu de l’intimité. Pour votre admission, veuillez vous munir de votre pièce d’identité, de votre dossier prénatal complet et de votre carte d’assuré social (CNAS / CASNOS) pour le bénéfice du tiers-payant.',
  },
  {
    id: 'cnas',
    category: 'Tiers-Payant',
    question: 'Comment fonctionne la convention avec la CNAS et la CASNOS ?',
    answer:
      'La Clinique Nedjma est officiellement conventionnée avec la CNAS et la CASNOS. Sur présentation d’une carte Chifa ou attestation de droits valide et de la prescription médicale, les actes médico-chirurgicaux couverts bénéficient d’une dispense d’avance des frais (tiers-payant) selon la nomenclature et les barèmes officiels.',
  },
  {
    id: 'laboratoire',
    category: 'Biologie Médicale',
    question: 'Le laboratoire d’analyses fonctionne-t-il en urgence la nuit ?',
    answer:
      'Oui, notre plateau technique de biologie médicale est opérationnel 24h/24 et 7j/7 sans interruption. Les bilans d’urgence, bilans pré-anesthésiques et dosages sanguins critiques sont traités immédiatement avec délivrance rapide et sécurisée des résultats.',
  },
  {
    id: 'radiologie',
    category: 'Imagerie Numérique',
    question: 'Faut-il obligatoirement un rendez-vous pour un scanner ou une radiographie ?',
    answer:
      'En cas d’urgence traumatologique ou médicale, le scanner multi-barrettes et la radiologie numérique sont accessibles immédiatement 24h/24 sans rendez-vous. Pour les bilans programmés de routine, un rendez-vous rapide vous est attribué afin d’éviter toute attente prolongée.',
  },
  {
    id: 'domicile',
    category: 'Soins à Domicile',
    question: 'Comment solliciter l’équipe de soins et hospitalisation à domicile (HAD) ?',
    answer:
      'Notre unité mobile intervient sur Kouba et les communes limitrophes d’Alger. Il vous suffit de contacter notre permanence au 0770 51 40 84 ou par WhatsApp pour coordonner le passage de nos infirmiers diplômés pour pansements complexes, perfusions, injections ou surveillance post-opératoire.',
  },
];

export default function SectionFaq() {
  const [openId, setOpenId] = useState<string | null>('visites');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section
      id="faq"
      className="w-full bg-[#FAF7F2] py-20 sm:py-28 relative overflow-hidden scroll-mt-20 border-b border-[#1E2260]/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14 sm:mb-18">
          <h2 className="font-editorial-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1E2260] leading-[1.1] tracking-tight">
            Tout ce que vous devez savoir avant votre venue.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#5C6479] leading-relaxed font-normal">
            Retrouvez les réponses aux questions les plus courantes concernant les admissions, visites, urgences et conventions de prise en charge.
          </p>
        </div>

        {/* FAQ Accordion Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: Interactive Accordion (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl border border-[#1E2260]/12 bg-white overflow-hidden transition-all duration-200 shadow-sm hover:border-[#D4AF37]/50"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D4AF37]">
                        {faq.category}
                      </span>
                      <span className="text-base sm:text-lg font-bold text-[#1E2260] leading-snug">
                        {faq.question}
                      </span>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'bg-[#FBB900] text-[#1E2260] rotate-180' : 'bg-[#1E2260]/5 text-[#1E2260]'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-[15px] text-[#5C6479] leading-relaxed border-t border-[#1E2260]/8">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Column: Assistance & Direct Line Card (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#1E2260] text-[#FAF7F2] rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="w-10 h-10 rounded-full bg-[#FBB900]/20 flex items-center justify-center text-[#FBB900] mb-4">
                <HelpCircle className="w-5 h-5" />
              </div>
              <h3 className="font-editorial-serif text-2xl font-normal text-white mb-2">
                Une question spécifique ?
              </h3>
              <p className="text-xs sm:text-sm text-[#FAF7F2]/80 leading-relaxed mb-6 font-normal">
                Notre accueil médicalisé et nos équipes de permanence vous répondent sans délai par téléphone ou WhatsApp.
              </p>

              <div className="space-y-3">
                <a
                  href="tel:0770514084"
                  className="flex items-center justify-center gap-2.5 w-full bg-[#FBB900] hover:bg-[#FFD13B] text-[#1E2260] font-bold py-3 rounded-xl text-xs sm:text-sm tracking-wide transition-all shadow-md"
                >
                  <Phone className="w-4 h-4" />
                  <span>Appel direct : 0770 51 40 84</span>
                </a>

                <a
                  href="https://wa.me/213770514084"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl text-xs sm:text-sm tracking-wide transition-all"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp 24/7</span>
                </a>
              </div>

              <div className="mt-6 pt-4 border-t border-[#FAF7F2]/15 text-center">
                <span className="text-[11px] text-[#FAF7F2]/60 uppercase tracking-widest font-semibold">
                  Accueil Ouvert 24h/24 & 7j/7 · Kouba
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
