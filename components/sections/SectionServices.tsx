'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, X, Phone, Calendar, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ServiceItem {
  id: string;
  number: string;
  categoryTag: string;
  badge?: string;
  title: string;
  shortSummary: string;
  fullDescription: string;
  acts: string[];
  equipment: string;
  availability: string;
  image: string;
  colSpanClass: string;
}

const SERVICES_DATA: ServiceItem[] = [
  // ROW 1: 2 Large Cards (col-span-6 each)
  {
    id: 'chirurgie-generale',
    number: '01',
    categoryTag: 'BLOCS CHIRURGICAUX',
    badge: 'Chirurgie Polyvalente',
    title: 'Chirurgie Générale',
    shortSummary:
      'Chirurgie viscérale, endocrinienne, pédiatrique, réparatrice, bariatrique, sénologique, urologie, neurochirurgie, ORL et petite chirurgie.',
    fullDescription:
      'Le service de chirurgie générale et polyvalente assure la prise en charge opératoire d’un large éventail de spécialités chirurgicales, par voies mini-invasives (cœlioscopie) ou conventionnelles. Les interventions couvrent la chirurgie viscérale et digestive, endocrinienne, pédiatrique, réparatrice et bariatrique, sénologique (sein), urologique, neurochirurgicale, ORL et la petite chirurgie ambulatoire.',
    acts: [
      'Chirurgie viscérale, digestive et cœlioscopie',
      'Chirurgie endocrinienne et métabolique',
      'Chirurgie pédiatrique et néonatale',
      'Chirurgie réparatrice et bariatrique',
      'Chirurgie sénologique (pathologies du sein)',
      'Urologie et interventions urogénitales',
      'Neurochirurgie et affections rachidiennes',
      'Oto-Rhino-Laryngologie (ORL) et petite chirurgie',
    ],
    equipment: 'Blocs opératoires pluridisciplinaires équipés pour cœlioscopie avancée, microchirurgie et monitoring anesthésique complet',
    availability: 'Interventions programmées et prise en charge chirurgicale d’urgence 24h/24',
    image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1200&q=80',
    colSpanClass: 'lg:col-span-6',
  },
  {
    id: 'gynecologie-obstetrique',
    number: '02',
    categoryTag: 'PÔLE MÈRE-ENFANT',
    badge: 'Équipe 100% Féminine',
    title: 'Gynécologie Obstétrique & Maternité',
    shortSummary:
      'Suivi prénatal, accouchement par voie basse et césarienne, hystéroscopie, curetage, cerclage et pathologies mammaires avec équipe 100% féminine.',
    fullDescription:
      'Le service de gynécologie-obstétrique et maternité offre un accompagnement bienveillant et hautement sécurisé pour les femmes et les futures mamans. Assurée par une équipe médicale et soignante exclusivement féminine, l’activité englobe le suivi de grossesse, les accouchements par voie basse et césarienne, la chirurgie gynécologique (curetage, cerclage, hystéroscopie) et la prise en charge des pathologies mammaires.',
    acts: [
      'Accouchement par voie basse et par césarienne',
      'Surveillance prénatale et échographies fœtales',
      'Hystéroscopie diagnostique et opératoire',
      'Curetage et cerclage utérin',
      'Prise en charge des pathologies mammaires',
      'Chirurgie et consultations gynécologiques',
    ],
    equipment: 'Salles d’accouchement dédiées, monitoring fœtal continu, échographes de haute précision',
    availability: 'Permanence obstétricale et urgences maternité 24h/24 et 7j/7 sans interruption',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
    colSpanClass: 'lg:col-span-6',
  },

  // ROW 2: 3 Cards (col-span-4 each)
  {
    id: 'laboratoire',
    number: '03',
    categoryTag: 'BIOLOGIE MÉDICALE',
    badge: 'Permanence 24/7',
    title: 'Laboratoire d’Analyses Médicales',
    shortSummary:
      'Plateau d’analyses de biologie médicale interne ouvert 24h/24 et 7j/7 pour bilans d’urgence, pré-opératoires et examens de routine.',
    fullDescription:
      'Le laboratoire d’analyses médicales interne de la Clinique Nedjma assure en continu la réalisation des examens de biologie médicale indispensables aux diagnostics d’urgence, au suivi des patients hospitalisés et aux bilans pré-opératoires, ainsi qu’aux patients ambulatoires.',
    acts: [
      'Biochimie clinique et métabolique',
      'Hématologie et numération formule sanguine (NFS)',
      'Hémostase, coagulation et bilans pré-opératoires',
      'Microbiologie, bactériologie et sérologie',
    ],
    equipment: 'Automates d’analyses de biologie médicale conformes aux normes rigoureuses de contrôle qualité',
    availability: 'Prélèvements et analyses biologiques 24h/24 et 7j/7 sans interruption',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80',
    colSpanClass: 'lg:col-span-4',
  },
  {
    id: 'medecine',
    number: '04',
    categoryTag: 'CONSULTATIONS MÉDICALES',
    badge: 'Consultations Générales',
    title: 'Médecine',
    shortSummary:
      'Consultations de médecine pour l’évaluation diagnostique, l’orientation clinique et le suivi thérapeutique des patients.',
    fullDescription:
      'Le service de médecine accueille les patients pour des consultations d’évaluation diagnostique, de bilan de santé général et de coordination thérapeutique. Il assure la prise en charge initiale et l’orientation vers les différents pôles médico-chirurgicaux de l’établissement.',
    acts: [
      'Consultations médicales et bilans d’orientation',
      'Prescription et suivi des traitements',
      'Coordination diagnostique avec le laboratoire et l’imagerie',
    ],
    equipment: 'Cabinets de consultation médicale équipés pour l’examen clinique',
    availability: 'Consultations du samedi au jeudi selon le planning médical',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1200&q=80',
    colSpanClass: 'lg:col-span-4',
  },
  {
    id: 'orthopedie-traumatologie',
    number: '05',
    categoryTag: 'CHIRURGIE ARTICULAIRE',
    badge: 'Prothèses & Arthroscopie',
    title: 'Orthopédie & Traumatologie',
    shortSummary:
      'Chirurgie de la hanche, du genou et de l’épaule, arthroscopie, traumatologie osseuse, rééducation post-opératoire et consultations quotidiennes.',
    fullDescription:
      'Le service d’orthopédie et traumatologie prend en charge l’ensemble des affections ostéo-articulaires et des traumatismes de l’appareil locomoteur. L’activité chirurgicale comprend le remplacement prothétique articulaire (hanche, genou), la chirurgie de l’épaule, les interventions arthroscopiques mini-invasives, le traitement des fractures et le suivi de rééducation post-opératoire.',
    acts: [
      'Chirurgie prothétique de la hanche (PTH) et du genou (PTG)',
      'Chirurgie de l’épaule et arthroscopie articulaire',
      'Prise en charge des traumatismes osseux et fractures',
      'Suivi et rééducation fonctionnelle post-opératoire',
      'Consultations quotidiennes d’orthopédie',
    ],
    equipment: 'Blocs opératoires de chirurgie osseuse avec amplificateur de brillance per-opératoire',
    availability: 'Consultations quotidiennes et urgences traumatologiques 24h/24 et 7j/7',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=80',
    colSpanClass: 'lg:col-span-4',
  },

  // ROW 3: 2 Large Cards (col-span-6 each)
  {
    id: 'pediatrie-neonatologie',
    number: '06',
    categoryTag: 'SANTÉ DE L’ENFANT',
    badge: 'Néonatologie & Urgences',
    title: 'Pédiatrie & Néonatologie',
    shortSummary:
      'Suivi médical de l’enfant, couveuses et réanimation néonatale, urgences pédiatriques et service officiel de vaccination.',
    fullDescription:
      'Le pôle pédiatrique veille sur la santé des nouveau-nés, nourrissons et enfants. Il intègre une unité néonatale équipée pour les soins de naissance, un service de consultations de suivi de croissance, le service national de vaccination et l’accueil des urgences pédiatriques.',
    acts: [
      'Examen et surveillance néonatale en salle de naissance',
      'Service de vaccination selon le calendrier national officiel',
      'Consultations pédiatriques et suivi de développement',
      'Accueil et prise en charge des urgences pédiatriques',
    ],
    equipment: 'Couveuses néonatales, matériel de photothérapie et de réanimation néonatale, instrumentation pédiatrique',
    availability: 'Consultations pédiatriques, vaccination et urgences pédiatriques',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=1200&q=80',
    colSpanClass: 'lg:col-span-6',
  },
  {
    id: 'radiologie-imagerie',
    number: '07',
    categoryTag: 'IMAGERIE MÉDICALE',
    badge: 'Scanner, Écho & Doppler',
    title: 'Radiologie & Imagerie Médicale',
    shortSummary:
      'Scanner TDM, échographies, Doppler vasculaire, radiographie numérique, mammographie et radiologie interventionnelle.',
    fullDescription:
      'Le centre d’imagerie médicale met à disposition des praticiens et des patients un ensemble d’explorations morphologiques et vasculaires. Le plateau comprend le scanner (TDM), l’échographie Doppler, la radiographie conventionnelle numérisée, la mammographie et la radiologie interventionnelle (ponctions et biopsies guidées).',
    acts: [
      'Scanner (tomodensitométrie - TDM)',
      'Échographies générales et échographie Doppler vasculaire',
      'Radiographie générale numérisée',
      'Mammographie de dépistage et de diagnostic',
      'Radiologie interventionnelle (ponctions et biopsies échoguidées)',
    ],
    equipment: 'Scanner médical, table de radiologie numérique, échographes Doppler, unité de mammographie',
    availability: 'Examens d’urgence 24h/24 et 7j/7 · Examens programmés sur rendez-vous',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80',
    colSpanClass: 'lg:col-span-6',
  },

  // ROW 4: 3 Cards (col-span-4 each)
  {
    id: 'reanimation',
    number: '08',
    categoryTag: 'SOINS CRITIQUES',
    badge: '14 Lits · Permanence 24/7',
    title: 'Réanimation',
    shortSummary:
      'Unité de 14 lits de réanimation polyvalente pour la prise en charge des urgences vitales et la surveillance continue post-opératoire.',
    fullDescription:
      'L’unité de réanimation polyvalente de la Clinique Nedjma dispose d’une capacité de 14 lits de soins critiques. Elle a pour vocation médicale d’assurer la réanimation et la suppléance des défaillances vitales aiguës, la surveillance continue post-opératoire des chirurgies lourdes et la prise en charge immédiate des détresses médicales.',
    acts: [
      'Unité de réanimation polyvalente de 14 lits dédiés',
      'Prise en charge des détresses vitales et déchoquage',
      'Surveillance post-opératoire continue et soins intensifs',
      'Monitorage et assistance des fonctions vitales',
    ],
    equipment: 'Moniteurs multiparamétriques de soins critiques, respirateurs de réanimation, défibrillateurs',
    availability: 'Unité opérationnelle 24h/24 et 7j/7 avec équipe médicale et soignante de garde sur place',
    image: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=1200&q=80',
    colSpanClass: 'lg:col-span-4',
  },
  {
    id: 'gastroenterologie',
    number: '09',
    categoryTag: 'ENDOSCOPIE DIGESTIVE',
    badge: 'Dépistage & Diagnostic',
    title: 'Gastroentérologie',
    shortSummary:
      'Consultations spécialisées (Sam, Dim, Lun, Mer), gastroscopie, coloscopie et dépistage des cancers digestifs.',
    fullDescription:
      'Le service de gastroentérologie et hépatologie prend en charge les maladies du tube digestif, du foie et du pancréas. Il réalise les explorations endoscopiques diagnostiques et thérapeutiques (gastroscopie, coloscopie) et participe activement au dépistage précoce des cancers de l’appareil digestif.',
    acts: [
      'Gastroscopie diagnostique (fibroscopie œso-gastro-duodénale)',
      'Coloscopie diagnostique et dépistage',
      'Dépistage précoce des cancers digestifs et polypes',
      'Consultations spécialisées d’hépato-gastroentérologie',
    ],
    equipment: 'Plateau d’endoscopie digestive vidéo haute définition avec circuit de désinfection sécurisé',
    availability: 'Jours de consultation : Samedi, Dimanche, Lundi et Mercredi · Examens sur rendez-vous',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=1200&q=80',
    colSpanClass: 'lg:col-span-4',
  },
  {
    id: 'soins-a-domicile',
    number: '10',
    categoryTag: 'UNITÉ SOINS À DOMICILE',
    badge: 'Coordination : 0560 05 89 52',
    title: 'Soins à Domicile',
    shortSummary:
      'Actes infirmiers à domicile coordonnés au 0560 05 89 52 : retrait de fils, ECG, injections, perfusions, prélèvements, pansements et sonde urinaire.',
    fullDescription:
      'Le service de soins à domicile de la Clinique Nedjma déploie une équipe infirmière qualifiée directement au domicile des patients sur Alger pour réaliser les actes de soins prescrits, garantissant confort, sécurité et continuité des soins sans déplacement.',
    acts: [
      'Retrait de fils de suture',
      'Électrocardiogramme (ECG)',
      'Injections',
      'Perfusions',
      'Prélèvements sanguins',
      'Soins de pansements',
      'Pose de sonde urinaire',
    ],
    equipment: 'Matériel stérile à usage unique, électrocardiographe mobile, consommables de prélèvement sécurisés',
    availability: 'Interventions coordonnées au 0560 05 89 52 (permanence clinique : 0770 51 40 84)',
    image: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1200&q=80',
    colSpanClass: 'lg:col-span-4',
  },
];

export default function SectionServices() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Lock body scroll when modal popup is open
  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedService(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedService]);

  return (
    <section
      id="services"
      className="w-full bg-[#0D1333] text-[#FAF7F2] py-20 sm:py-28 relative overflow-hidden scroll-mt-20 border-b border-[#FAF7F2]/10"
    >
      {/* Background celestial ambient light */}
      <div className="absolute top-1/4 -right-40 w-96 h-96 rounded-full bg-[#FBB900]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-40 w-96 h-96 rounded-full bg-[#1E2260]/60 blur-3xl pointer-events-none" />

      <div className="max-w-[1540px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="mb-14 sm:mb-20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#FAF7F2]/15 relative">
            <div>
              <h2 className="font-editorial-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.08] tracking-tight text-[#FAF7F2]">
                Nos Pôles d&apos;Excellence Médicale
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#FAF7F2]/75 font-normal max-w-xl">
                Cliquez sur une spécialité pour afficher le détail des interventions, du plateau technique et des modalités de prise en charge.
              </p>
            </div>

            <div className="text-xs font-bold uppercase tracking-wider text-[#FBB900] bg-[#161B4E] border border-[#FAF7F2]/15 px-4 py-2 rounded-full shrink-0">
              Prise en charge Tiers-Payant CNAS · CASNOS
            </div>

            {/* Extended Star Ray Graphic Anchor */}
            <div className="absolute -bottom-[1px] left-0 w-32 h-[2px] bg-[#FBB900]" />
          </div>
        </div>

        {/* =======================================================================
            BENTO GRID (Design inspired directly by user reference):
            Row 1: 2 Wide Cards (Chirurgie Générale, Gynécologie Obstétrique & Maternité)
            Row 2: 3 Cards (Laboratoire, Médecine, Orthopédie & Traumatologie)
            Row 3: 2 Wide Cards (Pédiatrie & Néonatologie, Radiologie & Imagerie Médicale)
            Row 4: 3 Cards (Réanimation, Gastroentérologie, Soins à Domicile)
            ======================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className={`${service.colSpanClass} group cursor-pointer bg-[#141A4A]/90 hover:bg-[#1A225E] border border-[#FAF7F2]/12 hover:border-[#FBB900]/70 rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_36px_rgba(0,0,0,0.35)] hover:-translate-y-1 relative overflow-hidden`}
            >
              {/* Top Photographic Plate */}
              <div className="relative h-44 sm:h-52 w-full rounded-xl overflow-hidden mb-4 bg-[#0A0E2A]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover filter saturate-[1.05] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141A4A]/80 via-transparent to-transparent pointer-events-none" />

                {/* Top-Left: Category Tag Pill */}
                <div className="absolute top-3 left-3 bg-[#0A0E2A]/85 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider text-[#FAF7F2]/90 border border-white/10">
                  {service.categoryTag}
                </div>

                {/* Top-Right: Circular Info Action Indicator */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#0A0E2A]/75 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#FBB900] group-hover:bg-[#FBB900] group-hover:text-[#0A0E2A] transition-colors shadow-md">
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>

                {/* Optional Badge */}
                {service.badge && (
                  <div className="absolute bottom-3 left-3 bg-[#FBB900] text-[#0A0E2A] font-extrabold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded shadow-sm">
                    {service.badge}
                  </div>
                )}
              </div>

              {/* Accent Indicator: Gold Dash + Dots */}
              <div className="flex items-center gap-1.5 mb-2.5">
                <span className="w-6 h-1 bg-[#FBB900] rounded-full group-hover:w-9 transition-all duration-300" />
                <span className="w-1 h-1 bg-white/30 rounded-full" />
                <span className="w-1 h-1 bg-white/30 rounded-full" />
              </div>

              {/* Card Title */}
              <h3 className="font-editorial-serif text-xl sm:text-2xl font-bold text-white group-hover:text-[#FFD13B] transition-colors leading-snug mb-2">
                {service.title}
              </h3>

              {/* Short Summary (2 lines clamp) */}
              <p className="text-xs sm:text-[13px] text-[#FAF7F2]/75 leading-relaxed line-clamp-2 mb-5 font-normal">
                {service.shortSummary}
              </p>

              {/* Bottom Row: Link with Arrow & Pole Index */}
              <div className="pt-3 border-t border-[#FAF7F2]/10 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 text-[#FBB900] group-hover:text-[#FFD13B] font-bold">
                  <span>Détails & prise en charge</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
                <span className="text-[11px] font-extrabold text-[#FAF7F2]/50 tracking-wider uppercase">
                  PÔLE {service.number}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* =======================================================================
          POPUP MODAL WINDOW (Redesigned: Picture on Left, Info on Right, Fits Screen)
          ======================================================================= */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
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
                onClick={() => setSelectedService(null)}
                className="absolute top-3.5 right-3.5 z-30 w-8 h-8 rounded-full bg-[#0A0E2A]/80 hover:bg-[#FBB900] text-white hover:text-[#0A0E2A] flex items-center justify-center transition-colors border border-white/20 shadow-lg cursor-pointer"
                aria-label="Fermer la fenêtre"
              >
                <X className="w-4 h-4" />
              </button>

              {/* LEFT SIDE: Photographic Plate */}
              <div className="relative w-full md:w-5/12 h-52 sm:h-64 md:h-auto min-h-[220px] bg-[#0A0E2A] shrink-0 overflow-hidden">
                <Image
                  src={selectedService.image}
                  alt={selectedService.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover filter saturate-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-[#141A4A]/80" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141A4A] via-transparent to-transparent md:hidden" />

                {/* Left Tags / Badge */}
                <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FBB900] bg-[#0A0E2A]/90 backdrop-blur-md px-2.5 py-1 rounded border border-white/10 w-fit">
                    Pôle {selectedService.number} · {selectedService.categoryTag}
                  </span>
                  {selectedService.badge && (
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-[#0A0E2A] bg-[#FBB900] px-2 py-0.5 rounded shadow-sm w-fit">
                      {selectedService.badge}
                    </span>
                  )}
                </div>
              </div>

              {/* RIGHT SIDE: Informations */}
              <div className="w-full md:w-7/12 p-5 sm:p-7 flex flex-col justify-between overflow-y-auto text-[#FAF7F2] gap-4">
                
                {/* Header Information */}
                <div className="space-y-1.5 pr-8">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FBB900]">
                    Clinique Médico-Chirurgicale Nedjma
                  </span>
                  <h3 className="font-editorial-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {selectedService.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#FAF7F2]/85 leading-relaxed">
                    {selectedService.fullDescription}
                  </p>
                </div>

                {/* Key Acts / Interventions */}
                <div className="bg-[#0A0E2A]/50 rounded-xl p-3.5 sm:p-4 border border-[#FAF7F2]/10 space-y-2">
                  <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#FBB900] flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#FBB900]" />
                    <span>Actes & Prestations Documentés :</span>
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#FAF7F2]/90">
                    {selectedService.acts.map((act, index) => (
                      <li key={index} className="flex items-start gap-1.5 leading-tight">
                        <span className="text-[#FBB900] text-[10px] shrink-0 mt-0.5">✦</span>
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Equipment & Availability Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-[#FAF7F2]/80 pt-1 border-t border-[#FAF7F2]/10">
                  <div className="space-y-0.5">
                    <span className="font-bold text-[#FBB900] block uppercase tracking-wider text-[10px]">
                      Plateau Technique :
                    </span>
                    <p className="text-[11px] leading-tight line-clamp-2">{selectedService.equipment}</p>
                  </div>
                  <div className="space-y-0.5">
                    <span className="font-bold text-[#FBB900] block uppercase tracking-wider text-[10px]">
                      Disponibilité :
                    </span>
                    <p className="text-[11px] leading-tight line-clamp-2">{selectedService.availability}</p>
                  </div>
                </div>

                {/* Footer: ONLY the calling button as requested (no close button) */}
                <div className="pt-3 border-t border-[#FAF7F2]/10 flex items-center justify-between gap-3">
                  <div className="text-[11px] text-[#FAF7F2]/60 hidden sm:block">
                    Conventionné <strong className="text-white">CNAS & CASNOS</strong>
                  </div>
                  <a
                    href={selectedService.id === 'soins-a-domicile' ? 'tel:0560058952' : 'tel:0770514084'}
                    className="inline-flex items-center justify-center gap-2 bg-[#FBB900] hover:bg-[#FFD13B] text-[#0A0E2A] text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md w-full sm:w-auto"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#0A0E2A]" />
                    <span>
                      {selectedService.id === 'soins-a-domicile'
                        ? 'Coordination HAD : 0560 05 89 52'
                        : 'Appeler la permanence : 0770 51 40 84'}
                    </span>
                  </a>
                </div>

              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
