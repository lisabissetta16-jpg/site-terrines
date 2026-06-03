/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Trash2, Tag, Gift, Truck, Key, CreditCard } from 'lucide-react';
import { CartItem, Product } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onPlaceOrder: (customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    postalCode: string;
    city: string;
  }) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent: number } | null>(null);
  const [couponError, setCouponError] = useState('');

  // Shipping cost: 6.90€, or free for orders over 60€
  const [shippingPrice, setShippingPrice] = useState(6.90);

  // Form Fields
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutEmail, setCheckoutEmail] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [checkoutPostalCode, setCheckoutPostalCode] = useState('');
  const [checkoutCity, setCheckoutCity] = useState('');
  const [formError, setFormError] = useState('');

  // Calculations
  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }, [cart]);

  const discountsCost = useMemo(() => {
    if (!appliedDiscount) return 0;
    return subtotal * (appliedDiscount.percent / 100);
  }, [subtotal, appliedDiscount]);

  const finalShipping = useMemo(() => {
    if (subtotal >= 60 || subtotal === 0) return 0;
    return 6.90;
  }, [subtotal]);

  const finalTotal = useMemo(() => {
    const sum = subtotal - discountsCost + finalShipping;
    return Math.max(0, sum);
  }, [subtotal, discountsCost, finalShipping]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const codeNormalized = couponCode.trim().toUpperCase();

    if (codeNormalized === 'ECOUME10') {
      setAppliedDiscount({ code: 'ECOUME10', percent: 10 });
      setCouponCode('');
    } else if (codeNormalized === 'BIENVENUE15') {
      setAppliedDiscount({ code: 'BIENVENUE15', percent: 15 });
      setCouponCode('');
    } else if (codeNormalized === 'BRETAGNE20') {
      setAppliedDiscount({ code: 'BRETAGNE20', percent: 20 });
      setCouponCode('');
    } else {
      setCouponError("Code promotionnel invalide. Essayez 'ECOUME10', 'BIENVENUE15' ou 'BRETAGNE20'.");
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedDiscount(null);
  };

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (
      !checkoutName.trim() ||
      !checkoutEmail.trim() ||
      !checkoutPhone.trim() ||
      !checkoutAddress.trim() ||
      !checkoutPostalCode.trim() ||
      !checkoutCity.trim()
    ) {
      setFormError('Veuillez remplir tous les champs requis pour expédier votre commande.');
      return;
    }

    // Pass details to main state to trigger a gorgeous order simulation popup!
    onPlaceOrder({
      name: checkoutName,
      email: checkoutEmail,
      phone: checkoutPhone,
      address: checkoutAddress,
      postalCode: checkoutPostalCode,
      city: checkoutCity,
    });

    // Reset checkout form fields
    setCheckoutName('');
    setCheckoutEmail('');
    setCheckoutPhone('');
    setCheckoutAddress('');
    setCheckoutPostalCode('');
    setCheckoutCity('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        />

        {/* Sliding Panel */}
        <div className="fixed inset-y-0 right-0 max-w-full pl-10 flex">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="w-screen max-w-lg bg-sand-light h-full flex flex-col justify-between shadow-2xl border-l border-sand outline-hidden"
          >
            {/* Cart Header */}
            <div className="p-5 bg-white border-b border-sand flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-secondary-gold" />
                <h2 className="font-editorial text-xl font-bold text-primary">Votre Panier de Mer</h2>
                <span className="text-xs bg-sand px-2 py-0.5 rounded-xs font-bold text-primary/70">
                  {cart.length} Articles
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-sm hover:bg-sand text-primary transition-colors cursor-pointer"
                aria-label="Fermer le panier"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Main Content Area (Scrollable items and checkout form) */}
            <div className="flex-grow overflow-y-auto p-5 space-y-8 scrollbar-thin">
              {cart.length === 0 ? (
                /* Empty bag indicators */
                <div className="text-center py-20 space-y-4">
                  <div className="inline-flex p-4 bg-sand text-primary/45 rounded-full animate-bounce">
                    <ShoppingBag className="h-8 w-8" />
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-primary">Votre panier est vide</h3>
                  <p className="text-primary/60 text-xs sm:text-sm max-w-xs mx-auto">
                    Nos précieuses terrines attendent d'être choisies pour garnir vos tablées gourmandes.
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-2 px-5 py-2.5 bg-primary hover:bg-secondary-gold text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                  >
                    Découvrir l'Atelier
                  </button>
                </div>
              ) : (
                /* Non-empty cart lines list */
                <div className="space-y-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-widest text-primary/50">
                    Détail de votre sélection artisanale
                  </h3>
                  
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white p-4 rounded-sm border border-sand flex gap-4 justify-between items-start hover:border-secondary-gold/20 transition-colors"
                    >
                      {/* Left: Product Image representation */}
                      <div className="w-16 h-16 bg-sand rounded-sm overflow-hidden shrink-0">
                        <img
                          src={item.type === 'product' ? item.product?.image : 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&q=80&w=200&h=150'}
                          alt={item.type === 'product' ? item.product?.name : 'Coffret Sur-Mesure'}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Middle: Name, quantities / custom choices */}
                      <div className="flex-grow min-w-0">
                        <h4 className="font-editorial text-sm font-bold text-primary truncate">
                          {item.type === 'product' ? item.product?.name : `Coffret Sur-Mesure de ${item.boxDetails?.size} Terrines`}
                        </h4>
                        
                        {item.type === 'product' ? (
                          <p className="text-[10px] text-primary/55 font-bold uppercase tracking-wider mt-0.5">
                            {item.product?.weight} &bull; {item.product?.category}
                          </p>
                        ) : (
                          <div className="mt-1 bg-sand/40 p-1.5 rounded-sm flex flex-col gap-0.5 border border-sand/40">
                            {item.boxDetails?.items.map((bItem, bIdx) => (
                              <p key={bIdx} className="text-[9px] text-primary/75 truncate font-medium">
                                • {bItem.product.name} <span className="text-[8px] text-secondary-gold font-bold">x{bItem.quantity}</span>
                              </p>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center gap-2.5 mt-3">
                          {/* Decrement */}
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1 rounded-sm bg-sand hover:bg-primary hover:text-white transition-all cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-xs font-bold text-primary font-mono select-none">
                            {item.quantity}
                          </span>
                          {/* Increment */}
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1 rounded-sm bg-sand hover:bg-primary hover:text-white transition-all cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      {/* Right: Actions and price */}
                      <div className="text-right shrink-0 flex flex-col items-end gap-5">
                        <span className="font-editorial text-sm font-bold text-secondary-gold block">
                          {(item.price * item.quantity).toFixed(2)}€
                        </span>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="p-1.5 text-primary/40 hover:text-red-500 rounded-sm duration-150 cursor-pointer"
                          title="Supprimer la terrine du panier"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Promotion/Coupon entry form */}
                  <div className="bg-white p-4 rounded-sm border border-sand space-y-3 pt-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-sans font-bold uppercase tracking-wide text-primary/70 flex items-center gap-1.5">
                        <Tag className="h-3.5 w-3.5 text-secondary-gold" /> Code privilège d'exception
                      </span>
                      <span className="text-[10px] text-secondary-gold font-bold">Ex: ECOUME10 (10%)</span>
                    </div>

                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Saisir votre code..."
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="flex-grow bg-sand pl-3 pr-2 py-2 text-xs rounded-sm border border-sand/50 text-primary placeholder:text-primary/45 uppercase font-bold focus:outline-hidden focus:border-secondary-gold"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-primary hover:bg-secondary-gold text-white text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0 rounded-sm"
                      >
                        Appliquer
                      </button>
                    </form>

                    {couponError && <p className="text-[10px] text-red-500 font-bold">{couponError}</p>}

                    {appliedDiscount && (
                      <div className="bg-green-50 p-2 rounded-sm flex items-center justify-between text-xs text-green-700 font-bold border border-green-200/50">
                        <span className="flex items-center gap-1.5 font-sans">
                          <Gift className="h-3.5 w-3.5" /> Code '{appliedDiscount.code}' activé (-{appliedDiscount.percent}%)
                        </span>
                        <button
                          type="button"
                          onClick={handleRemoveCoupon}
                          className="text-red-500 hover:text-red-700 px-1 text-[10px] underline tracking-widest cursor-pointer"
                        >
                          Retirer
                        </button>
                      </div>
                    )}
                  </div>

                  {/* SHIPPING PROGRESS BAR TO ACCENT FREE SHIPPING */}
                  <div className="bg-white p-4 rounded-sm border border-sand space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold tracking-wide text-primary flex items-center gap-1.5">
                        <Truck className="h-4 w-4 text-secondary-gold" /> Livraison Offerte
                      </span>
                      <span className="text-[10px] font-bold text-secondary-gold">
                        {subtotal >= 60 ? 'Frais offerts !' : `${(60 - subtotal).toFixed(2)}€ restant`}
                      </span>
                    </div>
                    {/* Visual bar container */}
                    <div className="h-2 w-full bg-sand rounded-full overflow-hidden">
                      <div
                        className="h-full bg-secondary-gold transition-all duration-500"
                        style={{ width: `${Math.min(100, (subtotal / 60) * 100)}%` }}
                      />
                    </div>
                    <p className="text-[10px] text-primary/60">
                      {subtotal >= 60 
                        ? "Félicitations ! Vous bénéficiez de la livraison offerte sous 48h." 
                        : "Ajoutez à hauteur de 60€ pour profiter d'une livraison Colissimo offerte."}
                    </p>
                  </div>

                  {/* DETAILED CHECKOUT FORM ACCESSIBLE IN ONE-PAGER */}
                  <div className="bg-white p-5 rounded-sm border border-secondary-gold/20 pt-6 space-y-4">
                    <h3 className="font-editorial text-base font-bold text-primary pb-2 border-b border-sand flex items-center gap-2">
                      <CreditCard className="h-4.5 w-4.5 text-secondary-gold" /> Validation d'expédition d'exception
                    </h3>

                    {formError && (
                      <p className="p-2.5 bg-red-50 text-red-700 text-xs font-bold rounded-sm border border-red-200">
                        {formError}
                      </p>
                    )}

                    <form onSubmit={handleSubmitCheckout} className="space-y-3.5">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                          Prénom & Nom du destinataire *
                        </label>
                        <input
                          type="text"
                          required
                          value={checkoutName}
                          onChange={(e) => setCheckoutName(e.target.value)}
                          placeholder="Marie-Charlotte de Rohan"
                          className="w-full bg-sand px-3 py-2 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                            Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={checkoutEmail}
                            onChange={(e) => setCheckoutEmail(e.target.value)}
                            placeholder="marie@luxe-gastronomie.fr"
                            className="w-full bg-sand px-3 py-2 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                            Téléphone portable *
                          </label>
                          <input
                            type="tel"
                            required
                            value={checkoutPhone}
                            onChange={(e) => setCheckoutPhone(e.target.value)}
                            placeholder="06 12 34 56 78"
                            className="w-full bg-sand px-3 py-2 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                          Adresse de livraison complète *
                        </label>
                        <input
                          type="text"
                          required
                          value={checkoutAddress}
                          onChange={(e) => setCheckoutAddress(e.target.value)}
                          placeholder="Château du Clos des Fées, 42 Allée Marine"
                          className="w-full bg-sand px-3 py-2 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                            Code Postal *
                          </label>
                          <input
                            type="text"
                            required
                            value={checkoutPostalCode}
                            onChange={(e) => setCheckoutPostalCode(e.target.value)}
                            placeholder="29000"
                            className="w-full bg-sand px-3 py-2 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold uppercase tracking-wider text-primary/65 block">
                            Ville *
                          </label>
                          <input
                            type="text"
                            required
                            value={checkoutCity}
                            onChange={(e) => setCheckoutCity(e.target.value)}
                            placeholder="Quimper"
                            className="w-full bg-sand px-3 py-2 text-xs text-primary rounded-sm border border-sand focus:outline-hidden focus:border-secondary-gold"
                          />
                        </div>
                      </div>

                      <div className="pt-2 bg-sand/30 p-3 rounded-xs border border-dashed border-sand flex items-center gap-2 text-[10px] text-primary/50">
                        <Key className="h-3.5 w-3.5 shrink-0 text-secondary-gold" />
                        <span>Paiement sécurisé crypté SSL à la livraison ou en Click&Collect.</span>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-primary hover:bg-secondary-gold text-white tracking-widest py-3.5 text-xs font-bold uppercase rounded-sm transition-all shadow-md mt-2 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Gift className="h-4 w-4" /> Passer à la validation ({finalTotal.toFixed(2)}€)
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Foot billing calculations summary */}
            {cart.length > 0 && (
              <div className="p-5 bg-white border-t border-sand space-y-4">
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-primary/75 font-semibold">
                    <span>Sous-total bocaux</span>
                    <span>{subtotal.toFixed(2)}€</span>
                  </div>

                  {discountsCost > 0 && (
                    <div className="flex justify-between text-green-700 font-bold">
                      <span>Remise code privilège</span>
                      <span>-{discountsCost.toFixed(2)}€</span>
                    </div>
                  )}

                  <div className="flex justify-between text-primary/75 font-semibold">
                    <span>Frais de port (Colissimo)</span>
                    <span>{finalShipping === 0 ? 'OFFERTS' : `${finalShipping.toFixed(2)}€`}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-sand flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-primary/50 uppercase tracking-widest block">
                      Total de la Commande
                    </span>
                    <span className="font-editorial text-2xl sm:text-3xl font-black text-secondary-gold">
                      {finalTotal.toFixed(2)}€
                    </span>
                  </div>
                  <span className="text-[9px] font-bold text-primary/45 uppercase italic">
                    Préparé avec soin sous 24h
                  </span>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
