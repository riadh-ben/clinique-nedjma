'use client';

import React from 'react';
import { Star, Quote, CheckCircle2, HeartHandshake } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  location: string;
  specialty: string;
  date: string;
  rating: number;
  content: string;
}

const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Yasmine B.',
    location: 'Kouba, Alger',
    specialty: 'Maternité & Pôle Féminin',
    date: 'Octobre 2026',
    rating: 5,
    content:
      'Un accueil exceptionnel pour mon accouchement. L’équipe médicale 100% féminine a été d’une douceur et d’un professionnalisme remarquables. Les chambres sont impeccables et la prise en charge CNAS a été gérée sans aucune avance de frais.',
  },
  {
    id: 'rev-2',
    author: 'Karim T.',
    location: 'Bir Mourad Raïs',
    specialty: 'Chirurgie Orthopédique (PTH)',
    date: 'Septembre 2026',
    rating: 5,
    content:
      'Opéré de la hanche par le Dr. Bensaid. L’organisation du bloc opératoire, l’anesthésie et le suivi post-opératoire ont été parfaits. J’ai pu remarcher dès le lendemain avec un accompagnement de rééducation très rassurant.',
  },
  {
    id: 'rev-3',
    author: 'Samia M.',
    location: 'El Madania',
    specialty: 'Pédiatrie & Néonatologie',
    date: 'Août 2026',
    rating: 5,
    content:
      'Venue en urgence un dimanche soir pour mon nourrisson de 4 mois. La pédiatre de garde l’a ausculté immédiatement avec une grande écoute. Diagnostic précis et personnel soignant très prévenant avec les parents.',
  },
  {
    id: 'rev-4',
    author: 'Nadir H.',
    location: 'Hussein Dey',
    specialty: 'Soins à Domicile (HAD)',
    date: 'Novembre 2026',
    rating: 5,
    content:
      'Le service de soins à domicile a été un véritable soulagement pour mon père âgé. Les infirmiers sont passés chaque jour avec ponctualité pour les pansements et les bilans sanguins, avec un matériel stérile irréprochable.',
  },
];

export default function SectionReviews() {
  return (
    <section
      id="avis"
      className="w-full bg-[#FAF7F2] py-20 sm:py-28 border-b border-[#1E2260]/10 scroll-mt-20 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 relative z-10">
        
        {/* Section Header (No star eyebrow text as requested) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-18 pb-8 border-b border-[#1E2260]/12">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-editorial-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1E2260] leading-tight tracking-tight">
              La Confiance des Familles depuis 1982
            </h2>
            <p className="text-base sm:text-lg text-[#1E2260]/80 font-normal leading-relaxed">
              Chaque témoignage reflète notre exigence de rigueur clinique, la bienveillance de nos soignants et la réputation forgée sur les hauteurs de Kouba.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#1E2260]/12 shadow-xs">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span className="text-xs font-bold text-[#1E2260]">4.9 / 5</span>
              <span className="text-[11px] text-[#1E2260]/60">(Avis vérifiés)</span>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-6 border border-[#1E2260]/10 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Rating & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#D4AF37]/40" />
                </div>

                {/* Testimonial Quote */}
                <p className="text-xs sm:text-[13px] text-[#1E2260]/85 leading-relaxed italic">
                  « {rev.content} »
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-4 mt-4 border-t border-[#1E2260]/8 flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-[#1E2260] tracking-tight">
                    {rev.author}
                  </h4>
                  <span className="text-[10px] text-[#1E2260]/50 font-medium">
                    {rev.date}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#D4AF37] font-semibold">
                    {rev.specialty}
                  </span>
                  <span className="text-[#1E2260]/60">
                    {rev.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
