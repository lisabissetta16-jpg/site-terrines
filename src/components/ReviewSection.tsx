/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Flame, Check, HelpCircle, PenTool } from 'lucide-react';
import { Review, Product } from '../types';

interface ReviewSectionProps {
  reviews: Review[];
  products: Product[];
  onAddReview: (review: { author: string; rating: number; comment: string; productId: string }) => void;
}

export default function ReviewSection({ reviews, products, onAddReview }: ReviewSectionProps) {
  const [filterProductId, setFilterProductId] = useState<string>('all');
  const [isWritingReview, setIsWritingReview] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('all');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Group average rating calculation
  const stats = useMemo(() => {
    let relevantReviews = reviews;
    if (filterProductId !== 'all') {
      relevantReviews = reviews.filter((r) => r.productId === filterProductId);
    }

    if (relevantReviews.length === 0) return { avg: 5.0, total: 0 };
    const sum = relevantReviews.reduce((acc, curr) => acc + curr.rating, 0);
    return {
      avg: parseFloat((sum / relevantReviews.length).toFixed(1)),
      total: relevantReviews.length,
    };
  }, [reviews, filterProductId]);

  const filteredReviewsList = useMemo(() => {
    if (filterProductId === 'all') return reviews;
    return reviews.filter((r) => r.productId === filterProductId);
  }, [reviews, filterProductId]);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    onAddReview({
      author: name,
      rating,
      comment,
      productId: selectedProduct,
    });

    // Reset Form & Show success
    setName('');
    setRating(5);
    setComment('');
    setSelectedProduct('all');
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setIsWritingReview(false);
    }, 2500);
  };

  return (
    <section id="reviews" className="py-20 bg-sand-light border-y border-sand/40 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-secondary-gold uppercase tracking-[0.25em] block mb-2">
            Témoignages & Avis
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl text-primary font-bold inline-block pb-3 relative luxury-border-separator">
            L'Écho de Nos Clients
          </h2>
          <p className="text-primary/70 text-sm sm:text-base mt-6 leading-relaxed">
            Parce que le raffinement se partage, découvrez les ressentis et les dégustations vécus par nos esthètes et chefs de gastronomie.
          </p>
        </div>

        {/* Global Statistics Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
          
          {/* STATS RATING METRICS BOX (Col 4) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-sm border border-sand shadow-xs text-center space-y-4">
            <h3 className="font-editorial text-sm font-bold uppercase tracking-wider text-primary/75">
              Note Globale Moyenne
            </h3>
            
            <div className="space-y-1">
              <span className="font-editorial text-5xl sm:text-6xl font-black text-secondary-gold block">
                {stats.avg} / 5
              </span>
              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4.5 w-4.5 ${
                      i < Math.round(stats.avg) ? 'text-secondary-gold fill-secondary-gold animate-pulse' : 'text-primary/20'
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-primary/50 font-semibold uppercase tracking-wider pt-2">
                Basé sur {stats.total} avis authentiques
              </p>
            </div>

            <div className="pt-4 border-t border-sand">
              <button
                onClick={() => setIsWritingReview(!isWritingReview)}
                className="w-full py-3 bg-primary hover:bg-secondary-gold text-white font-bold text-xs uppercase tracking-widest transition-colors rounded-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <PenTool className="h-4 w-4" />
                Laisser mon avis d'esthete
              </button>
            </div>
          </div>

          {/* INTERACTIVE FORM OR LIST BOARD (Col 8) */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {isWritingReview ? (
                /* WRITE REVIEW PANEL FORM */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white p-6 sm:p-8 rounded-sm border border-secondary-gold/20 shadow-xs space-y-6"
                >
                  <div className="flex justify-between items-center pb-3 border-b border-sand">
                    <h3 className="font-editorial text-lg font-bold text-primary">Votre témoignage culinaire</h3>
                    <button
                      onClick={() => setIsWritingReview(false)}
                      className="text-xs text-secondary-gold hover:text-primary font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Annuler
                    </button>
                  </div>

                  {submitSuccess ? (
                    <div className="py-12 text-center space-y-3">
                      <div className="inline-flex p-3 bg-green-50 text-green-600 rounded-full">
                        <Check className="h-6 w-6" />
                      </div>
                      <h4 className="font-editorial text-lg font-bold text-primary">Merci pour votre retour !</h4>
                      <p className="text-xs text-primary/60">
                        Votre avis est très important. Il a été ajouté en temps réel à l'atelier d'estimation.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitReview} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                            Votre Nom / Signature *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Comte Jean-Yves de Bretagne"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-sand px-3.5 py-2.5 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                            Terrine ou coffret dégusté *
                          </label>
                          <select
                            value={selectedProduct}
                            onChange={(e) => setSelectedProduct(e.target.value)}
                            className="w-full bg-sand px-3.5 py-2.5 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                          >
                            <option value="all">Avis Général de la Conserverie</option>
                            {products.map((p) => (
                              <option key={p.id} value={p.id}>
                                {p.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* STAR RATING PICKER */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                          Note d'évaluation ({rating} étoiles) *
                        </label>
                        <div className="flex gap-2">
                          {Array.from({ length: 5 }).map((_, idx) => {
                            const starValue = idx + 1;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setRating(starValue)}
                                className="p-1 cursor-pointer transition-transform hover:scale-110"
                              >
                                <Star
                                  className={`h-7 w-7 ${
                                    starValue <= rating ? 'fill-secondary-gold text-secondary-gold' : 'text-primary/20'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                          Commentaire de dégustation *
                        </label>
                        <textarea
                          required
                          rows={4}
                          placeholder="Partagez vos sensations, la texture iodée, l'accord en vin et toasts recommandés..."
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          className="w-full bg-sand px-3.5 py-2.5 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 bg-secondary-gold hover:bg-primary text-white text-xs font-bold uppercase tracking-widest transition-colors font-semibold"
                      >
                        Soumettre ma critique de dégustation
                      </button>
                    </form>
                  )}
                </motion.div>
              ) : (
                /* REVIEWS LOGS LISTS */
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {/* Mini-filters for reviews lists */}
                  <div className="flex border-b border-sand gap-3.5 overflow-x-auto pb-2 scrollbar-none">
                    <button
                      onClick={() => setFilterProductId('all')}
                      className={`text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 block rounded-xs shrink-0 cursor-pointer ${
                        filterProductId === 'all'
                          ? 'bg-primary text-white'
                          : 'bg-white hover:bg-sand border border-sand text-primary/60'
                      }`}
                    >
                      Tout afficher ({reviews.length})
                    </button>
                    {products.slice(0, 4).map((p) => {
                      const count = reviews.filter((r) => r.productId === p.id).length;
                      return (
                        <button
                          key={p.id}
                          onClick={() => setFilterProductId(p.id)}
                          className={`text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-xs shrink-0 cursor-pointer ${
                            filterProductId === p.id
                              ? 'bg-primary text-white'
                              : 'bg-white hover:bg-sand border border-sand text-primary/60'
                          }`}
                        >
                          {p.name} ({count})
                        </button>
                      );
                    })}
                  </div>

                  {/* Testimonies list looping */}
                  <div className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
                    {filteredReviewsList.length > 0 ? (
                      filteredReviewsList.map((review) => {
                        const targetProduct = products.find((p) => p.id === review.productId);

                        return (
                          <div
                            key={review.id}
                            className="bg-white p-5 rounded-sm border border-sand flex items-start gap-4 hover:border-secondary-gold/15 transition-all"
                          >
                            {/* Static user avatar icon wrapper */}
                            <div className="h-10 w-10 bg-sand rounded-full flex items-center justify-center font-editorial text-sm font-bold text-secondary-gold uppercase shrink-0">
                              {review.author.charAt(0)}
                            </div>

                            <div className="flex-grow space-y-2">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                <div>
                                  <span className="font-editorial text-sm font-bold text-primary block">
                                    {review.author}
                                  </span>
                                  <span className="text-[9px] font-bold text-secondary-gold uppercase tracking-wider block">
                                    {targetProduct ? `Recette évaluée : ${targetProduct.name}` : 'Avis d’esthete général'}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center gap-0.5">
                                    {Array.from({ length: 5 }).map((_, st) => (
                                      <Star
                                        key={st}
                                        className={`h-3 w-3 ${
                                          st < review.rating ? 'fill-secondary-gold text-secondary-gold' : 'text-primary/10'
                                        }`}
                                      />
                                    ))}
                                  </div>
                                  <span className="text-[10px] text-primary/40 font-mono font-medium shrink-0">
                                    {review.date}
                                  </span>
                                </div>
                              </div>

                              <p className="text-xs sm:text-sm text-primary/70 leading-relaxed font-sans italic">
                                "{review.comment}"
                              </p>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-12 bg-white rounded-sm border border-sand text-primary/50 text-xs">
                        Aucun avis déposé pour ce bocal précis. Soyez le premier d'exception !
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
