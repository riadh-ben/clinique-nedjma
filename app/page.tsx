import React from 'react';
import HeroEclipse from '@/components/hero/HeroEclipse';
import SectionConventions from '@/components/sections/SectionConventions';
import SectionIdentity from '@/components/sections/SectionIdentity';
import SectionServices from '@/components/sections/SectionServices';
import SectionDoctors from '@/components/sections/SectionDoctors';
import SectionReviews from '@/components/sections/SectionReviews';
import SectionFaq from '@/components/sections/SectionFaq';
import SectionPresence from '@/components/sections/SectionPresence';
import FloatingEmergencyCTA from '@/components/ui/FloatingEmergencyCTA';

export default function HomePage() {
  return (
    <>
      {/* 01. Accueil (#accueil) — Approved Master Hero with Shining Gold Arc & Floaty Stars */}
      <HeroEclipse />

      {/* 02. Conventions (#conventions) — Partenaires & Tiers-Payant d'Entreprise (CNAS, CASNOS, Sonatrach, etc.) */}
      <SectionConventions />

      {/* 03. La Clinique (#clinique) — L'identité de Nedjma (Histoire, Philosophie & Rigueur) */}
      <SectionIdentity />

      {/* 04. Services (#services) — The Nedjma Medical Atlas (10 Pôles Officiels, Pop-up Window) */}
      <SectionServices />

      {/* 05. Médecins (#medecins) — Corps Médical Permanent (8 Médecins avec Pop-up Window) */}
      <SectionDoctors />

      {/* 06. Avis (#avis) — Témoignages & Confiance des Familles depuis 1982 */}
      <SectionReviews />

      {/* 07. FAQ (#faq) — Questions Fréquentes des Patients & Familles (Accordéon Interactif) */}
      <SectionFaq />

      {/* 08. Contact (#contact) — Messagerie Directe, Localisation Google Maps & Urgences 24/7 */}
      <SectionPresence />

      {/* Persistent Floating Emergency & Call CTA Button */}
      <FloatingEmergencyCTA />
    </>
  );
}
