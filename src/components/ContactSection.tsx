/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, HelpCircle, Check, Anchor } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('produits');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setName('');
      setEmail('');
      setSubject('produits');
      setMessage('');
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white scroll-mt-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-secondary-gold uppercase tracking-[0.25em] block mb-2">
            Prendre Contact
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl text-primary font-bold inline-block pb-3 relative luxury-border-separator">
            L'Écho des Criées
          </h2>
          <p className="text-primary/70 text-sm sm:text-base mt-6 leading-relaxed">
            Pour des demandes de coffrets d'affaires sur-mesure, des services événementiels, ou un suivi de commande, notre conciergerie est à votre écoute.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column Left: Contact Details Cards (Col 5) */}
          <div className="lg:col-span-5 bg-sand-light p-8 rounded-sm border border-sand flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-editorial text-2xl font-bold text-primary">Conserverie Royale</h3>
              <p className="text-primary/70 text-xs sm:text-sm leading-relaxed">
                Notre secrétariat d'administration est installé face à l'océan, sur le port de pêche de Douarnenez. Nous accueillons vos demandes écrites d'exception de jour comme de nuit.
              </p>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-white text-secondary-gold rounded-sm border border-sand">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-primary/50 uppercase block">Notre Adresse</span>
                    <span className="text-xs sm:text-sm text-primary font-bold block mt-0.5">
                      42 Avenue du Grand Large, Quai Ouest &bull; 29100 Douarnenez
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-white text-secondary-gold rounded-sm border border-sand">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-primary/50 uppercase block">Conciergerie Téléphonique</span>
                    <span className="text-xs sm:text-sm text-primary font-bold block mt-0.5">
                      +33 (0)2 98 42 19 84
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-white text-secondary-gold rounded-sm border border-sand">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-primary/50 uppercase block">Courriel Officiel</span>
                    <span className="text-xs sm:text-sm text-primary font-bold block mt-0.5">
                      concierge@lecumedesjours.fr
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-sand/60 flex items-center gap-3">
              <Anchor className="h-5 w-5 text-secondary-gold animate-spin" style={{ animationDuration: '8s' }} />
              <p className="text-[10px] text-primary/55 font-bold uppercase tracking-wider">
                Maison certifiée "Artisan d'Occident"
              </p>
            </div>
          </div>

          {/* Column Right: Message submission panel (Col 7) */}
          <div className="lg:col-span-7 bg-sand/35 p-8 rounded-sm border border-sand/40">
            <h3 className="font-editorial text-lg font-bold text-primary mb-6">
              Écrire à Notre Équipage
            </h3>

            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="inline-flex p-3.5 bg-green-50 text-green-700 rounded-full">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-editorial text-lg font-bold text-primary">Message expédié avec ferveur</h4>
                  <p className="text-xs text-primary/65 max-w-sm mx-auto leading-relaxed">
                    Nous avons bien reçu votre demande d'exception. Notre capitaine adjoint de terre vous contactera par courriel sous 12h ouvrées max.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                        Votre Prénom / Nom *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Roch de Quiberon"
                        className="w-full bg-white px-3.5 py-2.5 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                        Courriel de Contact *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="roch@iroise.net"
                        className="w-full bg-white px-3.5 py-2.5 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                      Sujet de votre message *
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-white px-3.5 py-2.5 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold cursor-pointer"
                    >
                      <option value="produits">Question sur une recette ou approvisionnement</option>
                      <option value="partenariat">Devis coffrets d'affaires / Événementiel</option>
                      <option value="commande">Suivi de commande de bocaux</option>
                      <option value="autre">Autre demande marine spécifique</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                      Cœur de votre Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Indiquez l'objet de vos souhaits..."
                      className="w-full bg-white px-3.5 py-2.5 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                    />
                  </div>

                  <button
                    disabled={submitting}
                    type="submit"
                    className="w-full py-4 bg-primary hover:bg-secondary-gold text-white font-bold text-xs uppercase tracking-widest transition-all rounded-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    {submitting ? 'Connexion radio en cours...' : 'Expédier mon message'}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
