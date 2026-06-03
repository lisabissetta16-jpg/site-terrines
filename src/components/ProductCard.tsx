/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Eye, ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  key?: string;
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onViewDetails, onAddToCart }: ProductCardProps) {
  // Simple stars representation (defaults to 5)
  const productRating = product.id === 'saint-jacques-truffe' || product.id === 'homard-armoricaine' ? 5 : 4.8;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="bg-white group rounded-sm overflow-hidden flex flex-col justify-between border border-sand/40 hover:border-secondary-gold/20 hover:shadow-[0_12px_32px_rgba(0,43,73,0.05)] transition-all duration-300"
    >
      {/* Product Image Area */}
      <div className="relative aspect-[4/3] bg-sand overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        {/* Soft overlay on hover */}
        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => onViewDetails(product)}
            className="p-3 bg-white text-primary hover:bg-secondary-gold hover:text-white transition-colors rounded-sm shadow-md flex items-center justify-center cursor-pointer"
            title="Détails de la recette"
          >
            <Eye className="h-5 w-5" />
          </button>
          <button
            onClick={() => onAddToCart(product)}
            className="p-3 bg-secondary-gold text-white hover:bg-primary transition-colors rounded-sm shadow-md flex items-center justify-center cursor-pointer"
            title="Ajouter au Panier"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>

        {/* Dynamic Badges */}
        {product.badge && (
          <div className="absolute top-3 left-3 z-10">
            <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm shadow-sm ${
              product.badge === 'Best Seller'
                ? 'bg-secondary-gold text-white'
                : product.badge === 'Nouveauté'
                ? 'bg-primary-container text-white'
                : 'bg-primary text-white'
            }`}>
              {product.badge}
            </span>
          </div>
        )}

        {/* Weight tag */}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="px-2 py-0.5 text-[10px] font-bold bg-white/80 backdrop-blur-xs text-primary/80 uppercase tracking-widest rounded-xs">
            {product.weight}
          </span>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            {/* Category */}
            <span className="text-[10px] uppercase font-bold tracking-widest text-secondary-gold">
              {product.category === 'poissons'
                ? 'Poissons fins'
                : product.category === 'crustaces'
                ? 'Crustacés nobles'
                : product.category === 'coquillages'
                ? 'Coquillages rares'
                : 'Sélections Offertes'}
            </span>
            {/* Simple Rating stars */}
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-secondary-gold text-secondary-gold" />
              <span className="text-xs font-bold text-primary">{productRating}</span>
            </div>
          </div>

          <h3
            onClick={() => onViewDetails(product)}
            className="font-editorial text-lg sm:text-[19px] font-bold text-primary group-hover:text-secondary-gold transition-colors line-clamp-1 cursor-pointer mb-2"
          >
            {product.name}
          </h3>

          <p className="text-primary/70 text-xs sm:text-sm line-clamp-2 leading-relaxed mb-4">
            {product.description}
          </p>
        </div>

        {/* Add to Cart Footer section */}
        <div className="pt-4 border-t border-sand flex items-center justify-between">
          <span className="font-editorial text-base sm:text-lg font-bold text-secondary-gold">
            {product.price.toFixed(2)}€
          </span>
          
          <button
            onClick={() => onAddToCart(product)}
            className="px-4 py-2 bg-primary group-hover:bg-secondary-gold text-white hover:bg-primary-container text-[11px] font-bold uppercase tracking-wider transition-all duration-300 rounded-sm flex items-center gap-1.5 cursor-pointer"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            Ajouter
          </button>
        </div>
      </div>
    </motion.div>
  );
}
