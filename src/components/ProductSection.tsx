/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductSectionProps {
  products: Product[];
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenCustomBoxBuild: () => void;
}

type CategoryFilter = 'all' | 'poissons' | 'crustaces' | 'coquillages' | 'coffrets';
type SortKey = 'popular' | 'price-asc' | 'price-desc' | 'alphabetical';

export default function ProductSection({
  products,
  onViewDetails,
  onAddToCart,
  onOpenCustomBoxBuild,
}: ProductSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortKey>('popular');

  const categoriesList: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'Toutes les créations' },
    { id: 'poissons', label: 'Poissons' },
    { id: 'crustaces', label: 'Crustacés' },
    { id: 'coquillages', label: 'Coquillages' },
    { id: 'coffrets', label: 'Coffrets Cadeau & Assortissements' },
  ];

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Search query matching
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.ingredients.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'alphabetical') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }
    // "popular" stays in core order setup from DB

    return result;
  }, [products, activeCategory, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setSortBy('popular');
  };

  return (
    <section id="products" className="py-20 bg-sand/30 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Heading with center separator block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-secondary-gold uppercase tracking-[0.25em] block mb-2">
            La Collection
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl text-primary font-bold inline-block pb-3 relative luxury-border-separator">
            Nos Créations Signature
          </h2>
          <p className="text-primary/70 text-sm sm:text-base mt-6 leading-relaxed">
            Succombez à la délicatesse d'ingrédients fraichement débarqués des criées locales bretonnes et cuisinés avec le plus grand raffinement.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-white p-5 rounded-sm shadow-sm border border-sand/40 space-y-4 mb-10">
          
          {/* Top Row: Search and Sorting controls */}
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            {/* Search Input widget */}
            <div className="relative flex-grow max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-primary/40" />
              <input
                type="text"
                placeholder="Rechercher une recette, un ingrédient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-sand-light pl-11 pr-4 py-2.5 text-sm rounded-sm text-primary placeholder:text-primary/45 border border-sand focus:outline-hidden focus:border-secondary-gold transition-colors font-medium"
              />
            </div>

            {/* Sorting Widget */}
            <div className="flex items-center gap-3 shrink-0">
              <div className="flex items-center gap-2 text-primary/60 text-xs font-bold uppercase tracking-wider">
                <ArrowUpDown className="h-4 w-4 text-secondary-gold" />
                <span>Trier par :</span>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="bg-sand-light border border-sand text-xs font-bold uppercase tracking-wider text-primary py-2.5 px-4 rounded-sm hover:border-secondary-gold focus:outline-hidden cursor-pointer"
              >
                <option value="popular">Créations Recommandées</option>
                <option value="price-asc">Prix croissants</option>
                <option value="price-desc">Prix décroissants</option>
                <option value="alphabetical">Ordre alphabétique</option>
              </select>
            </div>

          </div>

          {/* Bottom Row: Category filters tabs */}
          <div className="flex items-center justify-between gap-4 border-t border-sand/40 pt-4 overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-1 max-w-full">
              {categoriesList.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                    activeCategory === category.id
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-sand-light hover:bg-sand text-primary/80 border border-transparent hover:border-sand'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>

            {/* Clear Filters */}
            {(activeCategory !== 'all' || searchQuery !== '' || sortBy !== 'popular') && (
              <button
                onClick={handleResetFilters}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary-gold hover:text-primary transition-colors cursor-pointer shrink-0"
              >
                <RefreshCw className="h-3 w-3" />
                Réinitialiser
              </button>
            )}
          </div>

        </div>

        {/* Dynamic Warning Promo for Custom Box Crafting */}
        <div className="bg-gradient-to-r from-primary-container to-primary text-white p-6 rounded-sm shadow-md mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="inline-block bg-secondary-gold text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-0.5 rounded-xs">
              Expérience Customisée
            </span>
            <h3 className="font-editorial text-xl font-bold">Créez votre propre assortiment sur-mesure !</h3>
            <p className="text-xs sm:text-sm text-sand/85 max-w-xl">
              Choisissez entre 3, 5 ou 7 terrines d'exception pour composer le coffret d'apéro idéal. Livré dans un magnifique plumier en bois noble.
            </p>
          </div>
          <button
            onClick={onOpenCustomBoxBuild}
            className="px-6 py-3 bg-secondary-gold hover:bg-white hover:text-primary text-white font-bold text-xs uppercase tracking-widest transition-all shrink-0 cursor-pointer shadow-sm"
          >
            Composer mon coffret
          </button>
        </div>

        {/* Dynamic Products Grid with Animations */}
        <AnimatePresence mode="popLayout">
          {filteredAndSortedProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
            >
              {filteredAndSortedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={onViewDetails}
                  onAddToCart={onAddToCart}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 bg-white rounded-sm border border-sand/40 max-w-xl mx-auto space-y-4"
            >
              <div className="inline-flex p-4 rounded-full bg-sand text-secondary-gold">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="font-editorial text-xl font-bold text-primary">Aucun bocal de terrine trouvé</h3>
              <p className="text-primary/70 text-sm max-w-md mx-auto">
                Désolé, nous n'avons trouvé aucun résultat correspondant à votre recherche. Essayez de réinitialiser vos critères de tri ou filtres.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 bg-primary text-white font-bold text-xs uppercase tracking-wider rounded-sm hover:bg-secondary-gold transition-colors cursor-pointer"
              >
                Réinitialiser les filtres
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
