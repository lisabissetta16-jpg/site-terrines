/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Check, Trash2, Box, PackageOpen, Minus, Plus, AlertCircle, ShoppingCart } from 'lucide-react';
import { Product, CartItem } from '../types';

interface BoxBuilderProps {
  products: Product[];
  isOpen: boolean;
  onClose: () => void;
  onAddBoxToCart: (size: number, selectedProducts: Product[], totalPrice: number) => void;
}

type BoxSize = 3 | 5 | 7;

export default function BoxBuilder({ products, isOpen, onClose, onAddBoxToCart }: BoxBuilderProps) {
  const [boxSize, setBoxSize] = useState<BoxSize>(3);
  const [selectedItems, setSelectedItems] = useState<Product[]>([]);

  // Filter out preexisting coffrets to only allow building with individual jars
  const jarProducts = useMemo(() => {
    return products.filter((p) => p.category !== 'coffrets');
  }, [products]);

  // Pricing formula for custom boxes
  const boxPrice = useMemo(() => {
    if (boxSize === 3) return 29.00;
    if (boxSize === 5) return 45.00;
    return 59.00; // 7 jars
  }, [boxSize]);

  const handleSizeChange = (size: BoxSize) => {
    setBoxSize(size);
    // Truncate if current selection exceeds new size
    if (selectedItems.length > size) {
      setSelectedItems(selectedItems.slice(0, size));
    }
  };

  const handleAddJar = (product: Product) => {
    if (selectedItems.length < boxSize) {
      setSelectedItems([...selectedItems, product]);
    }
  };

  const handleRemoveJarIndex = (index: number) => {
    const updated = [...selectedItems];
    updated.splice(index, 1);
    setSelectedItems(updated);
  };

  const handleClearSelection = () => {
    setSelectedItems([]);
  };

  const handleValidateAndAdd = () => {
    if (selectedItems.length !== boxSize) return;
    onAddBoxToCart(boxSize, selectedItems, boxPrice);
    handleClearSelection();
    onClose();
  };

  // Group counts of currently selected jars to show in preview list
  const selectedCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    selectedItems.forEach((item) => {
      counts[item.id] = (counts[item.id] || 0) + 1;
    });
    return counts;
  }, [selectedItems]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-6">
          
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-primary/80 backdrop-blur-xs"
          />

          {/* Builder Window container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-5xl transform rounded-sm bg-sand-light p-6 sm:p-8 text-left shadow-2xl border border-white/20 z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 outline-hidden"
          >
            {/* Close Button overlay */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 p-1.5 rounded-sm hover:bg-sand text-primary transition-colors cursor-pointer z-20"
              aria-label="Fermer"
            >
              <X className="h-6 w-6" />
            </button>

            {/* LEFT COLUMN: Controls & Selections (Col 7) */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="space-y-1">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-secondary-gold uppercase tracking-wider">
                    <Sparkles className="h-3.5 w-3.5" /> Atelier de Création Royale
                  </span>
                  <h2 className="font-editorial text-2xl sm:text-3xl text-primary font-bold">
                    Votre Plumier sur-mesure
                  </h2>
                </div>

                <p className="text-primary/70 text-xs sm:text-sm mt-3 leading-relaxed">
                  Composez un coffret cadeau gastronomique unique. Sélectionnez la taille de votre plumier en bois de hêtre d'origine certifiée, puis garnissez-le selon vos désirs.
                </p>

                {/* Step 1: Choosing Box Dimensions */}
                <div className="mt-6 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-widest text-primary/70">
                    Étape 1 : Choisir le gabarit du coffret
                  </h3>
                  <div className="grid grid-cols-3 gap-3">
                    {([3, 5, 7] as const).map((size) => {
                      const sizePrice = size === 3 ? 29.00 : size === 5 ? 45.00 : 59.00;
                      return (
                        <button
                          key={size}
                          onClick={() => handleSizeChange(size)}
                          className={`p-4 rounded-sm border text-center transition-all cursor-pointer ${
                            boxSize === size
                              ? 'border-secondary-gold bg-primary text-white shadow-md'
                              : 'border-sand bg-white text-primary hover:border-primary/40'
                          }`}
                        >
                          <span className="block font-editorial text-xl font-bold">{size} Pots</span>
                          <span className={`block text-[11px] font-bold ${boxSize === size ? 'text-secondary-gold' : 'text-primary/60'}`}>
                            {sizePrice.toFixed(2)}€
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Selecting actual jars from individual list */}
                <div className="mt-8 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary/70">
                      Étape 2 : Garnir votre plumier
                    </h3>
                    <span className="text-[11px] font-bold text-secondary-gold opacity-90">
                      {selectedItems.length} / {boxSize} pots ajoutés
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[320px] overflow-y-auto pr-1">
                    {jarProducts.map((product) => {
                      const count = selectedCounts[product.id] || 0;
                      const isFull = selectedItems.length >= boxSize;

                      return (
                        <div
                          key={product.id}
                          className="bg-white p-3.5 rounded-sm border border-sand/50 flex gap-3 items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-11 h-11 object-cover rounded-sm bg-sand shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <h4 className="font-editorial text-xs sm:text-sm font-bold text-primary truncate max-w-[150px]">
                                {product.name}
                              </h4>
                              <p className="text-[10px] text-primary/60">{product.weight}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {count > 0 && (
                              <button
                                onClick={() => {
                                  // Remove first instance found
                                  const idx = selectedItems.findIndex((it) => it.id === product.id);
                                  if (idx !== -1) handleRemoveJarIndex(idx);
                                }}
                                className="p-1 rounded-sm bg-sand hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                                aria-label="Retirer 1"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                            )}
                            {count > 0 && <span className="text-xs font-bold text-primary">{count}</span>}
                            <button
                              disabled={isFull}
                              onClick={() => handleAddJar(product)}
                              className={`p-1 rounded-sm transition-all cursor-pointer ${
                                isFull
                                  ? 'bg-sand text-primary/30 cursor-not-allowed'
                                  : 'bg-primary hover:bg-secondary-gold text-white'
                              }`}
                              aria-label="Ajouter 1"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Status footer warning inside left column */}
              <div className="mt-6 pt-4 border-t border-sand flex items-center justify-between text-xs text-primary/50 font-bold uppercase tracking-wider">
                <span>Plumier luxueux offert</span>
                <span>Fermetures à glissières</span>
              </div>
            </div>

            {/* RIGHT COLUMN: Selection preview & validation (Col 5) */}
            <div className="lg:col-span-5 bg-sand/65 p-6 rounded-sm border border-sand/80 flex flex-col justify-between">
              <div>
                <h3 className="font-editorial text-lg font-bold text-primary mb-4 flex items-center gap-2">
                  <Box className="h-5 w-5 text-secondary-gold" /> Aperçu du Plumier ({selectedItems.length}/{boxSize})
                </h3>

                {/* Visual empty spaces placeholders */}
                <div className="space-y-3">
                  {Array.from({ length: boxSize }).map((_, idx) => {
                    const filledProduct = selectedItems[idx];

                    return (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-sm border flex items-center justify-between transition-all ${
                          filledProduct
                            ? 'bg-white border-secondary-gold/30 shadow-xs'
                            : 'bg-transparent border-dashed border-primary/20'
                        }`}
                      >
                        {filledProduct ? (
                          <div className="flex items-center gap-3 w-full">
                            <span className="text-xs font-bold font-mono text-primary/40 shrink-0">
                              #{idx + 1}
                            </span>
                            <img
                              src={filledProduct.image}
                              alt={filledProduct.name}
                              className="w-9 h-9 object-cover rounded-xs shrink-0"
                            />
                            <div className="flex-grow min-w-0">
                              <h4 className="font-editorial text-xs font-bold text-primary truncate">
                                {filledProduct.name}
                              </h4>
                              <p className="text-[9px] text-secondary-gold font-bold uppercase tracking-wider">
                                {filledProduct.weight} &bull; {filledProduct.category}
                              </p>
                            </div>
                            <button
                              onClick={() => handleRemoveJarIndex(idx)}
                              className="p-1 text-primary/50 hover:text-red-500 duration-150 shrink-0 cursor-pointer"
                              title="Retirer cette terrine du coffret"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-3 text-primary/45 w-full py-1">
                            <span className="text-xs font-bold font-mono">#{idx + 1}</span>
                            <PackageOpen className="h-4 w-4 animate-pulse text-primary/30" />
                            <span className="text-[11px] font-bold uppercase tracking-widest text-primary/35">
                              Sélectionner une terrine
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Validation and Pricing block */}
              <div className="mt-8 pt-6 border-t border-sand space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary/60 block">
                      Tarif Plumier Prestige en Bois
                    </span>
                    <span className="font-editorial text-3xl font-black text-secondary-gold">
                      {boxPrice.toFixed(2)}€
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-primary/45 bg-white px-2 py-1 rounded-xs border border-sand">
                    TVA incluse ({((boxPrice * 0.055)).toFixed(2)}€)
                  </span>
                </div>

                <div className="space-y-2">
                  {selectedItems.length !== boxSize ? (
                    <div className="p-3 bg-secondary-gold/10 text-secondary-gold rounded-sm flex items-start gap-2.5 text-xs">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                      <span>
                        Veuillez encore ajouter <strong>{boxSize - selectedItems.length} terrines</strong> pour pouvoir valider l'assortiment sur-mesure de votre coffret.
                      </span>
                    </div>
                  ) : (
                    <div className="p-3 bg-green-50 text-green-700 rounded-sm flex items-center gap-2.5 text-xs font-medium">
                      <Check className="h-4 w-4 shrink-0" />
                      <span>Votre assortiment d'exception est complet et prêt !</span>
                    </div>
                  )}

                  <button
                    disabled={selectedItems.length !== boxSize}
                    onClick={handleValidateAndAdd}
                    className={`w-full py-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2.5 rounded-sm transition-all shadow-md cursor-pointer ${
                      selectedItems.length === boxSize
                        ? 'bg-primary text-white hover:bg-secondary-gold'
                        : 'bg-primary/20 text-primary/40 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    Ajouter le coffret au panier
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
