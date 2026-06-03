/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Compass, Heart, ShieldCheck, Ship, Flame } from 'lucide-react';

export default function OurStory() {
  const [activeStoryTab, setActiveStoryTab] = useState<'origine' | 'peche' | 'engagement'>('origine');

  const tabsContent = {
    origine: {
      title: "Depuis 1984 sur les Côtes Bretonnes",
      text: "Née au cœur des tempêtes et de la beauté brute des côtes de Finistère, notre conserverie familiale perpétue l'excellence de la terrine fine depuis près de quatre décennies. Inspirée par l'œuvre poétique de Boris Vian, notre maison 'L'Écume des Jours' célèbre la magie insaisissable des saveurs de l'océan Atlantique à travers des recettes authentiques.",
      bullet1: "Savoir-faire hérité de génération en génération",
      bullet2: "Préparations à petite échelle dans nos ateliers littoraux",
      icon: <Award className="h-5 w-5 text-secondary-gold shrink-0 mt-1" />
    },
    peche: {
      title: "Pêche Responsable et Sourcing Local",
      text: "Nous travaillons sans aucun intermédiaire avec les petits bateaux côtiers et marins-pêcheurs des ports de Douarnenez, Concarneau, et Saint-Brieuc. Notre approvisionnement respecte scrupuleusement les saisons biologiques de reproduction et privilégie la pêche sélective à la ligne ou au casier doux, évitant le chalutage destructeur.",
      bullet1: "Traçabilité intégrale du bateau jusqu'en bocal de verre",
      bullet2: "Valorisation financière équitable de nos artisans pêcheurs",
      icon: <Ship className="h-5 w-5 text-secondary-gold shrink-0 mt-1" />
    },
    engagement: {
      title: "L'art de la Pureté Culinaire",
      text: "Nous refusons tout compromis industriel. Toutes nos terrines de la mer sont garanties sans aucun additif, fécule, gélifiant chimique, ni colorant artificiel. C'est l'assemblage patient de poissons entiers nobles, de beurre de baratte AOP de Bretagne et d'épices d'ici et d'ailleurs qui donne cette onctuosité mémorable.",
      bullet1: "Recettes saines, riches en nutriments et iodes sauvages",
      bullet2: "Produits et emballages 100% biosécurisés et recyclables",
      icon: <Flame className="h-5 w-5 text-secondary-gold shrink-0 mt-1" />
    }
  };

  return (
    <section id="story" className="py-20 lg:py-32 bg-sand-light scroll-mt-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Aesthetic Left Column (Artisan image with floating badge) */}
          <div className="lg:col-span-6 relative">
            <div className="relative group overflow-hidden shadow-2xl">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoYunPKU_4Lbdk6nJ95WS4VYqDKQkqguwQzF4AjhOdEAjELB_BxlyW3dLW15opRqo1kl1fUBs8X0It2h7aaHmpMYZEzVHp_NU5debmu-RhznjbGXqBfUrcX8BsnweunKfZ0mZalNVAEz7siTiVwJ4f691O5ipp5eifDTCRbcOCG3tyxlD42D7NTJU9vabvhfk7KCuFvy4Egqa02qR0MaX6GksxbzxjLIK-LwN5yylGcg117cZotVQobnZFUmw4Nd_rhw6VKA3CFECw"
                alt="Travail manuel de mélange des épices et herbes avec le poisson frais"
                className="w-full aspect-[4/5] object-cover rounded-sm group-hover:scale-105 duration-700 transition-transform"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
            </div>

            {/* floating badge badge */}
            <div className="absolute -bottom-6 -right-4 md:-right-6 bg-primary text-white p-6 rounded-sm shadow-xl border border-white/10 hidden sm:block max-w-[180px]">
              <span className="font-editorial text-3xl font-bold text-secondary-gold block mb-1">Since</span>
              <span className="font-sans font-bold uppercase tracking-widest text-sm text-sand/80 block">
                1984 &bull; Bretagne
              </span>
            </div>
          </div>

          {/* Descriptive Content Section */}
          <div className="lg:col-span-6 space-y-8">
            <div className="text-left">
              <span className="text-xs font-bold text-secondary-gold uppercase tracking-[0.2em] block mb-2">
                Héritage Artisanal
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl text-primary font-bold relative pb-4 inline-block after:absolute after:bottom-0 after:left-0 after:w-16 after:h-[2px] after:bg-secondary-gold">
                Une Passion de l'Océan
              </h2>
            </div>

            {/* Interactive Story Tabs Controls */}
            <div className="flex border-b border-sand gap-4 sm:gap-6 overflow-x-auto pb-px">
              {(['origine', 'peche', 'engagement'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveStoryTab(tab)}
                  className={`py-3 text-xs sm:text-sm font-bold uppercase tracking-wider relative cursor-pointer whitespace-nowrap ${
                    activeStoryTab === tab ? 'text-secondary-gold' : 'text-primary/60 hover:text-primary'
                  }`}
                >
                  {tab === 'origine' ? 'Origines' : tab === 'peche' ? 'La Pêche Durable' : 'Le Savoir-Faire'}
                  {activeStoryTab === tab && (
                    <motion.div
                      layoutId="activeStoryTabIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-secondary-gold"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Stories Interactive Board */}
            <div className="min-h-[220px] bg-sand/35 p-6 rounded-sm border border-sand/50">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStoryTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <h3 className="font-editorial text-xl font-bold text-primary flex items-center gap-2">
                    {tabsContent[activeStoryTab].title}
                  </h3>
                  <p className="text-primary/75 text-sm sm:text-base leading-relaxed">
                    {tabsContent[activeStoryTab].text}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                    <div className="flex items-start gap-2.5">
                      {tabsContent[activeStoryTab].icon}
                      <span className="text-xs font-bold text-primary/80">{tabsContent[activeStoryTab].bullet1}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      {tabsContent[activeStoryTab].icon}
                      <span className="text-xs font-bold text-primary/80">{tabsContent[activeStoryTab].bullet2}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Absolute Brand Values badging */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3.5 p-3.5 bg-sand-light rounded-sm border border-sand/30 hover:border-secondary-gold/30 transition-colors">
                <ShieldCheck className="h-6 w-6 text-secondary-gold shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-primary">Savoir-Faire Français</h4>
                  <p className="text-[11px] text-primary/60 mt-0.5">Ateliers agréés basés en mer d'Iroise</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 bg-sand-light rounded-sm border border-sand/30 hover:border-secondary-gold/30 transition-colors">
                <Heart className="h-6 w-6 text-secondary-gold shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-primary">Engagé Mer Bleue</h4>
                  <p className="text-[11px] text-primary/60 mt-0.5">Sourcing 100% durable local certifié</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
