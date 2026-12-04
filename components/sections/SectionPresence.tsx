'use client';

import React, { useState } from 'react';
import { Phone, Clock, MapPin, MessageSquare, Mail, Send, CheckCircle2, ShieldCheck, ArrowUpRight } from 'lucide-react';

export default function SectionPresence() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Consultation générale',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setLoading(true);
    // Simulate swift client submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section
      id="contact"
      className="w-full bg-[#F4EFE6] py-20 sm:py-28 border-b border-[#1E2260]/10 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20">
        
        {/* Section Header (No star eyebrow text as requested) */}
        <div className="max-w-3xl mb-14 sm:mb-18">
          <h2 className="font-editorial-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1E2260] leading-[1.1] tracking-tight">
            Une présence médicale continue. Jour, nuit et jours fériés.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5C6479] leading-relaxed font-normal">
            Parce que les nécessités de santé ne connaissent ni trêve ni délai, nos équipes médicales et soignantes demeurent mobilisées 24 heures sur 24 à Kouba.
          </p>
        </div>

        {/* Priority 01: 24/7 Hotline & Emergency Monolith */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch mb-12">
          
          {/* Main Navy Emergency Box (7 cols) */}
          <div className="lg:col-span-7 bg-[#1E2260] text-[#FAF7F2] rounded-2xl p-8 sm:p-12 flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#FBB900]/10 blur-2xl pointer-events-none" />

            <div>
              {/* Status Beacon */}
              <div className="flex items-center justify-between mb-8 pb-5 border-b border-[#FAF7F2]/15">
                <div className="inline-flex items-center gap-2.5">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
                  </span>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#FBB900]">
                    Service d'Urgence Ouvert 24/7
                  </span>
                </div>
                <span className="text-xs text-[#FAF7F2]/70 font-semibold tracking-wide hidden sm:block">
                  Admission directe sans rendez-vous
                </span>
              </div>

              <h3 className="font-editorial-serif text-3xl sm:text-4xl font-normal mb-3 text-[#FAF7F2]">
                Lignes d&apos;Urgence Médico-Chirurgicale
              </h3>
              
              <p className="text-sm sm:text-base text-[#FAF7F2]/80 leading-relaxed mb-8 font-normal">
                Pour toute urgence vitale, traumatisme orthopédique aigu, admission en maternité ou ambulance, joignez notre permanence téléphonique 24h/24 :
              </p>

              {/* Direct Emergency Phone Numbers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <a
                  href="tel:0770514084"
                  className="group p-4 sm:p-5 rounded-xl bg-[#101338] border border-[#FAF7F2]/15 hover:border-[#FBB900] transition-colors flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-full bg-[#FBB900]/20 flex items-center justify-center text-[#FBB900] group-hover:bg-[#FBB900] group-hover:text-[#101338] transition-colors shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#FAF7F2]/60">
                      Ligne Principale 24/7
                    </div>
                    <div className="text-base sm:text-lg font-extrabold text-[#FAF7F2] tracking-tight group-hover:text-[#FFD13B]">
                      0770 51 40 84
                    </div>
                  </div>
                </a>

                <a
                  href="tel:0560058951"
                  className="group p-4 sm:p-5 rounded-xl bg-[#101338] border border-[#FAF7F2]/15 hover:border-[#FBB900] transition-colors flex items-center gap-4"
                >
                  <div className="w-11 h-11 rounded-full bg-[#FBB900]/20 flex items-center justify-center text-[#FBB900] group-hover:bg-[#FBB900] group-hover:text-[#101338] transition-colors shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#FAF7F2]/60">
                      Ligne Secondaire 24/7
                    </div>
                    <div className="text-base sm:text-lg font-extrabold text-[#FAF7F2] tracking-tight group-hover:text-[#FFD13B]">
                      0560 05 89 51
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Service Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-[#FAF7F2]/15 text-xs text-[#FAF7F2]/85">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#FBB900] shrink-0" />
                <span>Garde médicale 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FBB900] shrink-0" />
                <span>Convention CNAS/CASNOS</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FBB900] shrink-0" />
                <span>Kouba, Alger</span>
              </div>
            </div>
          </div>

          {/* Secondary Column: Address & Direct WhatsApp (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            
            {/* Address Card */}
            <div className="bg-white rounded-2xl p-7 border border-[#1E2260]/10 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#1E2260]/5 border border-[#1E2260]/10 flex items-center justify-center text-[#1E2260] shrink-0">
                  <MapPin className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div>
                  <h4 className="font-editorial-serif text-xl font-bold text-[#1E2260]">
                    Localisation & Accès
                  </h4>
                  <p className="text-xs text-[#5C6479]">
                    Kouba · Face Station des Ateliers
                  </p>
                </div>
              </div>

              <p className="text-sm text-[#1E2260]/85 leading-relaxed">
                <strong className="text-[#1E2260]">63, Boulevard des Frères Bouadou</strong><br />
                Les Quatre Chemins de Kouba, Alger, Algérie
              </p>

              <div className="text-xs text-[#5C6479] pt-2 border-t border-[#1E2260]/8 space-y-1">
                <div>• Ligne Soins à Domicile : <strong className="text-[#1E2260]">0560 05 89 52</strong></div>
                <div>• Standard Administratif : <strong className="text-[#1E2260]">0560 05 89 53</strong></div>
                <div>• Courriel : <a href="mailto:info@cliniquenedjma.com" className="text-[#1E2260] font-semibold underline">info@cliniquenedjma.com</a></div>
              </div>
            </div>

            {/* Direct WhatsApp Assistance Card */}
            <div className="bg-white rounded-2xl p-7 border border-[#1E2260]/10 shadow-xs flex flex-col justify-between">
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-wider">
                  <MessageSquare className="w-4 h-4" />
                  <span>Coordination Médicale WhatsApp</span>
                </div>
                <h4 className="font-editorial-serif text-xl font-bold text-[#1E2260]">
                  Échangez en direct avec notre équipe
                </h4>
                <p className="text-xs sm:text-sm text-[#5C6479] leading-relaxed">
                  Pour l&apos;envoi d&apos;ordonnances, l&apos;organisation d&apos;un transport ambulancier ou une demande d&apos;hospitalisation à domicile.
                </p>
              </div>

              <a
                href="https://wa.me/213770514084"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:shadow transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ouvrir WhatsApp (+213 770 51 40 84)</span>
              </a>
            </div>

          </div>

        </div>

        {/* Priority 02: Interactive Email Sending Section & Map Location */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Email Sending Form (6 cols) */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-7 sm:p-9 border border-[#1E2260]/10 shadow-sm">
            <div className="mb-6 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                <Mail className="w-4 h-4" />
                <span>Messagerie Directe</span>
              </div>
              <h3 className="font-editorial-serif text-2xl sm:text-3xl font-bold text-[#1E2260]">
                Écrire à la Clinique Nedjma
              </h3>
              <p className="text-xs sm:text-sm text-[#5C6479]">
                Renseignez vos coordonnées pour nous faire parvenir votre demande. Notre secrétariat médical vous répondra dans les plus brefs délais.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 space-y-3">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Message envoyé avec succès</span>
                </div>
                <p className="text-xs leading-relaxed">
                  Merci <strong>{formState.name}</strong>. Votre message a bien été transmis à l’adresse <span className="underline">info@cliniquenedjma.com</span>. Notre équipe médicale ou administrative reviendra vers vous à l’adresse <strong>{formState.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: '', email: '', phone: '', service: 'Consultation générale', message: '' });
                  }}
                  className="text-xs font-bold text-emerald-700 underline pt-1"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#1E2260]">
                      Nom et prénom <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Mohamed Benali"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#1E2260]/15 bg-[#FAF7F2]/50 text-xs text-[#1E2260] focus:outline-none focus:border-[#1E2260] transition-colors"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#1E2260]">
                      Adresse e-mail <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="exemple@domaine.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#1E2260]/15 bg-[#FAF7F2]/50 text-xs text-[#1E2260] focus:outline-none focus:border-[#1E2260] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone field */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#1E2260]">
                      Numéro de téléphone
                    </label>
                    <input
                      type="tel"
                      placeholder="05 / 06 / 07 ..."
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#1E2260]/15 bg-[#FAF7F2]/50 text-xs text-[#1E2260] focus:outline-none focus:border-[#1E2260] transition-colors"
                    />
                  </div>

                  {/* Service selector */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-[#1E2260]">
                      Service concerné
                    </label>
                    <select
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#1E2260]/15 bg-[#FAF7F2]/50 text-xs text-[#1E2260] focus:outline-none focus:border-[#1E2260] transition-colors"
                    >
                      <option value="Consultation générale">Médecine générale & consultations</option>
                      <option value="Maternité & Gynécologie">Gynécologie Obstétrique & Maternité</option>
                      <option value="Orthopédie & Traumatologie">Orthopédie & Traumatologie</option>
                      <option value="Chirurgie Générale">Chirurgie Générale & Blocs</option>
                      <option value="Pédiatrie & Néonatologie">Pédiatrie & Néonatologie</option>
                      <option value="Gastroentérologie">Gastroentérologie & Endoscopie</option>
                      <option value="Radiologie & Scanner">Radiologie & Imagerie (Scanner)</option>
                      <option value="Laboratoire 24/7">Laboratoire d’Analyses Médicales</option>
                      <option value="Soins à Domicile">Soins & Hospitalisation à Domicile</option>
                      <option value="Conventions & Prise en charge">Conventions CNAS/CASNOS/Entreprises</option>
                    </select>
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#1E2260]">
                    Votre message ou question médicale <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Précisez votre demande, les dates souhaitées ou vos questions..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#1E2260]/15 bg-[#FAF7F2]/50 text-xs text-[#1E2260] focus:outline-none focus:border-[#1E2260] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#1E2260] hover:bg-[#161a4d] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5 text-[#FBB900]" />
                  <span>{loading ? 'Envoi en cours...' : 'Envoyer mon message'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Map Location Section (6 cols) */}
          <div className="lg:col-span-6 bg-white rounded-2xl p-7 sm:p-9 border border-[#1E2260]/10 shadow-sm flex flex-col justify-between gap-5 h-full">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                <MapPin className="w-4 h-4" />
                <span>Plan d'Accès Interactif</span>
              </div>
              <h3 className="font-editorial-serif text-2xl sm:text-3xl font-bold text-[#1E2260]">
                Situation Géographique à Kouba
              </h3>
              <p className="text-xs sm:text-sm text-[#5C6479]">
                Facilement accessible depuis la rocade sud et les hauteurs d’Alger. Station de transport des Ateliers à proximité immédiate.
              </p>
            </div>

            {/* Embedded Responsive Google Map */}
            <div className="relative w-full h-72 sm:h-80 rounded-xl overflow-hidden border border-[#1E2260]/15 shadow-inner">
              <iframe
                title="Localisation Clinique Nedjma Kouba"
                src="https://maps.google.com/maps?q=Clinique+Nedjma+Kouba+Alger&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>

            {/* Map Action Link */}
            <div className="flex items-center justify-between pt-2">
              <div className="text-xs text-[#1E2260]/75">
                <strong>Coordonnées GPS :</strong> Kouba, Alger (Les 4 Chemins)
              </div>
              <a
                href="https://maps.google.com/?q=Clinique+Nedjma+Kouba+Alger"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E2260] hover:text-[#D4AF37] transition-colors"
              >
                <span>Ouvrir dans Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
