/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Flame, Compass, HelpCircle, Anchor, Ship } from 'lucide-react';

interface HeroProps {
  onExploreProducts: () => void;
  onExploreStory: () => void;
  onOpenBoxBuilder: () => void;
}

export default function Hero({ onExploreProducts, onExploreStory, onOpenBoxBuilder }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] md:min-h-[820px] flex items-center justify-center overflow-hidden bg-primary text-white">
      {/* Background Graphic with Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa6novfeJbH1TJCJyQRdl34PJvkVitF__HKiDH24SD6ElDAmwhV7kpPyDPA7O4nFy6wbw5JW5mzAMk4lFBrXty6VKgGMBfux67piDdi2_0h3XdhKm7c81WBGee22zMRX5P1nqOvVYe_UaP2UMd1R3jDxoOR6YHIMSHdXXK0wnZxUCr76NOz9uJH1yWZcY6MUL6QOE2WgmtXt_tBwBobHFzRhp4zS0vcC0gVF_aTmYUBIH56C1vpTkpnjevoDLnWh_25jalefws-ZNA"
          alt="L'Écume des Jours - Mer Atlantique sauvage au petit matin"
          className="w-full h-full object-cover opacity-60 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Gradients to merge seamlessly */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-black/40" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-primary/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 py-16 w-full text-center lg:text-left flex flex-col lg:flex-row items-center gap-12 justify-between">
        {/* Editorial Title Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl lg:max-w-2xl bg-primary-container/70 backdrop-blur-md p-8 sm:p-10 rounded-sm border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 text-left"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '80px' }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="h-[2px] bg-secondary-gold mb-6"
          />

          <h1 className="font-editorial italic text-4xl sm:text-5xl md:text-6xl text-white mb-4 leading-tight">
            L'Écume des Jours
          </h1>
          <p className="font-editorial text-lg sm:text-2xl text-sand/90 font-medium mb-6">
            L'authenticité de la mer dans chaque terrine.
          </p>
          <p className="font-sans text-sm sm:text-base text-white/70 mb-8 leading-relaxed">
            Née sur les côtes sauvages de Bretagne, notre maison cultive l'art de la conserve maritime artisanale d'exception. Des recettes créées avec ferveur, sans colorants ni additifs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onExploreProducts}
              className="px-8 py-3.5 bg-secondary-gold text-white hover:bg-white hover:text-primary font-bold uppercase text-xs tracking-widest transition-all duration-300 shadow-lg cursor-pointer"
            >
              Découvrir nos terrines
            </button>
            <button
              onClick={onExploreStory}
              className="px-8 py-3.5 border border-white/60 text-white hover:bg-white hover:text-primary hover:border-white font-bold uppercase text-xs tracking-widest transition-all duration-300 cursor-pointer"
            >
              Notre Savoir-faire
            </button>
          </div>
        </motion.div>

        {/* Floating Accent badges widget */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="bg-white/5 border border-white/10 backdrop-blur-sm p-6 sm:p-8 rounded-sm text-left max-w-sm lg:mr-8 space-y-6 self-stretch lg:self-auto flex flex-col justify-center"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-secondary-gold">
            La Révolution de l'Apéritif
          </p>

          <div className="flex items-start gap-4">
            <Anchor className="h-6 w-6 text-secondary-gold shrink-0 mt-0.5 animate-bounce" />
            <div>
              <p className="font-editorial text-base text-white font-semibold">100% Marée Bretonne</p>
              <p className="text-xs text-white/60 mt-1">Poissons de ligne et crustacés d'arrivage noble breton par de petits armateurs locaux.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Ship className="h-6 w-6 text-secondary-gold shrink-0 mt-0.5" />
            <div>
              <p className="font-editorial text-base text-white font-semibold">Boîte Dégustation Royale</p>
              <p className="text-xs text-white/60 mt-1">Composez vous-même votre assortiment d'exception et offrez le plus pur cadeau gastronomique maritime.</p>
            </div>
          </div>

          <button
            onClick={onOpenBoxBuilder}
            className="w-full py-3 bg-white/10 hover:bg-secondary-gold hover:text-white text-sand text-[11px] font-bold uppercase tracking-wider transition-colors text-center cursor-pointer"
          >
            Créer un coffret cadeau
          </button>
        </motion.div>
      </div>

      {/* Decorative arrow indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 animate-bounce text-white/50 hover:text-white transition-colors cursor-pointer" onClick={onExploreProducts}>
        <span className="text-[10px] uppercase font-bold tracking-[0.25em]">Boutique</span>
        <ArrowDown className="h-4 w-4" />
      </div>
    </section>
  );
}
