/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Waves, Mail, Anchor, ArrowRight, ShieldAlert, Sparkles, Check } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;

    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-white border-t-2 border-secondary-gold/20">
      
      {/* Top Newsletter & Promo Banner */}
      <div className="border-b border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-1.5 text-center lg:text-left">
            <span className="flex items-center justify-center lg:justify-start gap-1.5 text-xs text-secondary-gold font-bold uppercase tracking-[0.2em]">
              <Sparkles className="h-4.5 w-4.5" /> Lettre d'information d'Exception
            </span>
            <h3 className="font-editorial text-xl sm:text-2xl font-bold">
              Rejoignez le Cercle des Esthètes de Mer
            </h3>
            <p className="text-xs text-white/60">
              Inscrivez-vous pour recevoir nos parutions saisonnières, offres privées et lancements de terrines éphémères.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="relative w-full max-w-md shrink-0">
            {subscribed ? (
              <div className="bg-secondary-gold text-white p-3.5 rounded-sm text-xs font-bold flex items-center justify-center gap-2 animate-pulse">
                <Check className="h-4 w-4" /> Merci pour votre inscription au Cercle !
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="votre.courriel@gourmand.fr"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-grow bg-white/5 pl-4 pr-3 py-3 text-xs text-white placeholder:text-white/40 rounded-sm border border-white/15 focus:outline-hidden focus:border-secondary-gold focus:bg-white/10"
                />
                <button
                  type="submit"
                  className="px-5 py-3 bg-secondary-gold hover:bg-white hover:text-primary text-white font-bold text-xs uppercase tracking-widest transition-colors rounded-sm flex items-center gap-1 cursor-pointer"
                >
                  S'inscrire <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Main dense links block */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        
        {/* Column 1: Brand representation */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="bg-secondary-gold text-white p-2 rounded-sm">
              <Waves className="h-5 w-5" />
            </div>
            <div>
              <span className="font-editorial text-xl font-bold tracking-tight text-white block">
                L'Écume des Jours
              </span>
              <span className="text-[9px] uppercase tracking-widest text-secondary-gold font-bold block -mt-1 font-sans">
                Gastronomie maritime d'exception
              </span>
            </div>
          </div>

          <p className="text-white/65 text-xs sm:text-sm leading-relaxed max-w-sm">
            Depuis 1984, notre maison prépare artisanalement des terrines et des bocaux savoureux qui capturent l'esprit sauvage des côtes bretonnes. Cuisinés avec des matières nobles et de l'âme iodée.
          </p>

          <div className="flex items-center gap-2 text-[10px] text-white/55 font-bold uppercase tracking-wider bg-white/5 p-2 rounded-xs inline-flex max-w-sm border border-white/5">
            <Anchor className="h-3.5 w-3.5 text-secondary-gold shrink-0 mt-0.5" />
            <span>Pêche durable et traçabilité 100% garantie</span>
          </div>
        </div>

        {/* Column 2: Navigation inside single pager */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-secondary-gold uppercase tracking-widest border-b border-white/10 pb-2">
            Navigation
          </h4>
          <ul className="space-y-2 text-xs text-white/70">
            <li>
              <button onClick={() => scrollToSection('home')} className="hover:text-secondary-gold duration-150 transition-colors cursor-pointer text-left">
                Accueil
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('story')} className="hover:text-secondary-gold duration-150 transition-colors cursor-pointer text-left">
                Notre Histoire & Métier
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('products')} className="hover:text-secondary-gold duration-150 transition-colors cursor-pointer text-left">
                Découvrir la Boutique
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('reviews')} className="hover:text-secondary-gold duration-150 transition-colors cursor-pointer text-left">
                Avis Clients d'Esthète
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('contact')} className="hover:text-secondary-gold duration-150 transition-colors cursor-pointer text-left">
                Nous Contacter
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Custom assortments / boxes */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-secondary-gold uppercase tracking-widest border-b border-white/10 pb-2">
            Nos Produits
          </h4>
          <ul className="space-y-2 text-xs text-white/70">
            <li>
              <button onClick={() => scrollToSection('products')} className="hover:text-secondary-gold transition-colors text-left font-bold cursor-pointer text-secondary-gold">
                &bull; Saint-Jacques & Truffe
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('products')} className="hover:text-secondary-gold transition-colors text-left cursor-pointer">
                &bull; Homard à l'Armoricaine
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('products')} className="hover:text-secondary-gold transition-colors text-left cursor-pointer">
                &bull; Maquereau au Citron Vert
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('products')} className="hover:text-secondary-gold transition-colors text-left cursor-pointer">
                &bull; Coffret Prestige l'Écume
              </button>
            </li>
            <li>
              <button onClick={() => scrollToSection('products')} className="hover:text-secondary-gold transition-colors text-left cursor-pointer">
                &bull; Crabe Royal au Piment
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal warnings */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold text-secondary-gold uppercase tracking-widest border-b border-white/10 pb-2">
            Mentions Légales
          </h4>
          <ul className="space-y-2 text-xs text-white/70">
            <li><a href="#Story" className="hover:text-secondary-gold transition-colors">Mentions Légales</a></li>
            <li><a href="#Story" className="hover:text-secondary-gold transition-colors">Conditions Générales de vente</a></li>
            <li><a href="#Story" className="hover:text-secondary-gold transition-colors">Politique de Confidentialité</a></li>
            <li><a href="#Story" className="hover:text-secondary-gold transition-colors">Protection des Espèces CITES</a></li>
            <li><span className="opacity-50 text-[10px]">TVA FR 42 1984 4142</span></li>
          </ul>
        </div>

      </div>

      {/* Extreme Bottom block */}
      <div className="border-t border-white/10 bg-black/10 py-6 text-center text-xs text-white/50 px-6">
        <p className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px]">
          <span>© 2026 L'Écume des Jours - Tous droits réservés. Gastronomie Maritime d'Exception.</span>
          <span>Fait main avec passion en Bretagne, France &nbsp;&bull;&nbsp; Code APE 1020Z</span>
        </p>
      </div>

    </footer>
  );
}
