/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Waves, ShoppingBag, Menu, X, ArrowRight, Sparkles, Anchor } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  cart: CartItem[];
  cartCount: number;
  onOpenCart: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBoxBuilder: () => void;
}

export default function Header({
  cart,
  cartCount,
  onOpenCart,
  activeTab,
  setActiveTab,
  onOpenBoxBuilder,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Accueil' },
    { id: 'story', label: 'Notre Histoire' },
    { id: 'products', label: 'Nos Terrines' },
    { id: 'box-builder', label: 'Coffret Sur-Mesure', highlight: true },
    { id: 'reviews', label: 'Avis Clients' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleLinkClick = (id: string, highlight?: boolean) => {
    setMobileMenuOpen(false);
    if (highlight) {
      onOpenBoxBuilder();
    } else {
      setActiveTab(id);
      const targetElement = document.getElementById(id);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-sand-light/90 backdrop-blur-md border-b border-sand/50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleLinkClick('home')} 
          className="flex items-center gap-3 cursor-pointer group"
          id="brand-logo"
        >
          <div className="bg-primary hover:bg-secondary-gold text-white p-2 rounded-sm transition-colors duration-300">
            <Waves className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <span className="font-editorial text-2xl font-semibold tracking-tight text-primary group-hover:text-secondary-gold transition-colors block">
              L'Écume des Jours
            </span>
            <span className="text-[10px] uppercase tracking-widest text-secondary-gold font-semibold block -mt-1 font-sans">
              Gastronomie Maritime
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id, link.highlight)}
              className={`relative py-1 text-sm font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                link.highlight
                  ? 'flex items-center gap-1.5 px-3 py-1 bg-secondary-gold text-white rounded-sm text-xs hover:bg-primary transition-colors hover:shadow'
                  : activeTab === link.id
                  ? 'text-secondary-gold'
                  : 'text-primary/75 hover:text-primary'
              }`}
            >
              {link.highlight && <Sparkles className="h-3 w-3" />}
              {link.label}
              {!link.highlight && activeTab === link.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-secondary-gold"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          {/* Cart Trigger Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 text-primary hover:text-secondary-gold hover:bg-sand rounded-sm transition-all flex items-center justify-center cursor-pointer"
            id="shopping-cart-button"
            aria-label="Voir le panier"
          >
            <ShoppingBag className="h-6 w-6" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 bg-secondary-gold text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2.5 text-primary hover:bg-sand rounded-sm cursor-pointer"
            id="mobile-menu-open-button"
            aria-label="Ouvrir le menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            />

            {/* Sidebar Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm bg-sand-light p-6 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-sand">
                  <div className="flex items-center gap-2">
                    <Waves className="h-5 w-5 text-secondary-gold h-6 w-6" />
                    <span className="font-editorial text-xl font-bold text-primary">L'Écume des Jours</span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded-sm hover:bg-sand text-primary cursor-pointer"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="flex flex-col gap-5 pt-8">
                  {navLinks.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => handleLinkClick(link.id, link.highlight)}
                      className={`text-left py-2 font-sans text-lg font-medium tracking-wide flex items-center justify-between group cursor-pointer ${
                        link.highlight
                          ? 'text-secondary-gold font-bold px-3 py-2 bg-secondary-gold/10 rounded-sm'
                          : 'text-primary/80 hover:text-primary hover:translate-x-1 duration-150 transition-transform'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {link.highlight ? (
                          <Sparkles className="h-4 w-4" />
                        ) : (
                          <Anchor className="h-4 w-4 text-primary/30" />
                        )}
                        {link.label}
                      </span>
                      <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity text-secondary-gold" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pb-4 pt-6 border-t border-sand">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCart();
                  }}
                  className="w-full bg-primary hover:bg-primary-container text-white py-3.5 px-4 font-semibold rounded-sm flex items-center justify-center gap-3 transition-colors shadow-md text-sm cursor-pointer"
                >
                  <ShoppingBag className="h-5 w-5" />
                  Voir mon panier ({cartCount})
                </button>
                <p className="text-center text-xs text-primary/50 mt-4 font-medium">
                  Maison fondée en Bretagne - 100% Artisanal
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
