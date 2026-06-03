/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldCheck, Heart, Trash2, ShoppingCart, Info, Star, Leaf, Anchor } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCartWithQty: (product: Product, quantity: number) => void;
}

export default function ProductModal({ product, onClose, onAddToCartWithQty }: ProductModalProps) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleAddToCart = () => {
    onAddToCartWithQty(product, qty);
    setQty(1); // reset
    onClose();
  };

  const roundedStarRating = product.id === 'saint-jacques-truffe' || product.id === 'homard-armoricaine' ? 5 : 4.8;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-6">
          
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/75 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.45 }}
            className="relative w-full max-w-4xl transform rounded-sm bg-sand-light p-6 sm:p-10 text-left shadow-2xl border border-white/20 z-10 grid grid-cols-1 md:grid-cols-2 gap-8 outline-hidden"
          >
            {/* Close Button overlay */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-1.5 rounded-sm hover:bg-sand text-primary transition-colors cursor-pointer z-15"
              aria-label="Fermer"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Column Left: Visual imagery with metadata */}
            <div className="space-y-4">
              <div className="relative aspect-square sm:aspect-[4/5] bg-sand rounded-sm overflow-hidden border border-sand">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {product.badge && (
                  <span className="absolute top-4 left-4 z-10 bg-secondary-gold text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-sm shadow-sm">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Specific Harbor Info box */}
              <div className="p-4 bg-white rounded-sm border border-sand/50 flex gap-3">
                <Anchor className="h-5 w-5 text-secondary-gold shrink-0 mt-0.5 animate-pulse" />
                <div>
                  <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-primary">Origine d'Exception Certifiée</h4>
                  <p className="text-[11px] text-primary/65 mt-0.5 leading-relaxed">
                    {product.origin}
                  </p>
                </div>
              </div>
            </div>

            {/* Column Right: Informative details, ingredients and purchase selection */}
            <div className="flex flex-col justify-between">
              <div className="space-y-6">
                
                {/* Category & Title block */}
                <div className="space-y-2">
                  <span className="text-[11px] uppercase font-bold tracking-widest text-secondary-gold block">
                    {product.category === 'poissons'
                      ? 'Rillettes & Poissons fins'
                      : product.category === 'crustaces'
                      ? 'Luxe & Crustacés'
                      : product.category === 'coquillages'
                      ? 'Pépites de coquillages d\'Iroise'
                      : 'Coffret Cadeau de Saison'}
                  </span>
                  
                  <h2 className="font-editorial text-2xl sm:text-3xl text-primary font-bold">
                    {product.name}
                  </h2>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-secondary-gold text-secondary-gold" />
                      ))}
                    </div>
                    <span className="text-xs font-bold text-primary">{roundedStarRating} / 5</span>
                    <span className="text-[10px] text-primary/40 font-bold uppercase tracking-wider pl-2 border-l border-sand">
                      Poids net : {product.weight}
                    </span>
                  </div>
                </div>

                {/* Long description text */}
                <p className="text-primary/75 text-xs sm:text-sm leading-relaxed">
                  {product.description}
                </p>

                {/* Sub panels: Ingredients & Use advice */}
                <div className="space-y-4">
                  <div className="space-y-1 bg-white p-3.5 rounded-sm border border-sand">
                    <span className="text-[10px] font-bold text-secondary-gold uppercase tracking-widest flex items-center gap-1.5">
                      <Leaf className="h-3.5 w-3.5" /> Ingrédients nobles employés
                    </span>
                    <p className="text-[11px] text-primary/75 leading-relaxed mt-1">
                      {product.ingredients}
                    </p>
                  </div>

                  <div className="space-y-1 bg-white p-3.5 rounded-sm border border-sand">
                    <span className="text-[10px] font-bold text-secondary-gold uppercase tracking-widest flex items-center gap-1.5">
                      <Info className="h-3.5 w-3.5" /> Dégustation & Conservation
                    </span>
                    <p className="text-[11px] text-primary/75 leading-relaxed mt-1">
                      {product.conservation}
                    </p>
                  </div>
                </div>

              </div>

              {/* Bottom selection pricing & cart addition */}
              <div className="border-t border-sand pt-6 mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary/55 block">
                      Prix public TTC
                    </span>
                    <span className="font-editorial text-2xl sm:text-3xl font-black text-secondary-gold">
                      {product.price.toFixed(2)}€
                    </span>
                  </div>

                  {/* Quantity picker */}
                  <div className="flex items-center gap-3 bg-white border border-sand px-3 py-1.5 rounded-sm">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="p-1 text-primary hover:text-secondary-gold font-bold"
                    >
                      -
                    </button>
                    <span className="text-xs font-bold text-primary font-mono select-none w-5 text-center">
                      {qty}
                    </span>
                    <button
                      onClick={() => setQty(qty + 1)}
                      className="p-1 text-primary hover:text-secondary-gold font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="lg:pt-2">
                  <button
                    onClick={handleAddToCart}
                    className="w-full bg-primary hover:bg-secondary-gold text-white font-bold tracking-widest py-3.5 uppercase text-xs rounded-sm transition-all shadow-md flex items-center justify-center gap-2.5 cursor-pointer"
                  >
                    <ShoppingCart className="h-4.5 w-4.5" />
                    Ajouter {(qty * product.price).toFixed(2)}€ au Panier
                  </button>
                </div>
              </div>

            </div>

          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
