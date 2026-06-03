/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Truck, Calendar, MapPin, X, Sparkles, ShoppingBag, Waves, ChevronRight } from 'lucide-react';
import { Product, CartItem, Review, OrderInfo } from './types';
import { PRODUCTS, INITIAL_REVIEWS } from './data';

import Header from './components/Header';
import Hero from './components/Hero';
import OurStory from './components/OurStory';
import ProductSection from './components/ProductSection';
import BoxBuilder from './components/BoxBuilder';
import CartDrawer from './components/CartDrawer';
import ReviewSection from './components/ReviewSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [activeTab, setActiveTab] = useState('home');

  // Popup overlay modallers
  const [activeProductModal, setActiveProductModal] = useState<Product | null>(null);
  const [boxBuilderOpen, setBoxBuilderOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  // Simulated Checkout result tracking
  const [recentOrder, setRecentOrder] = useState<OrderInfo | null>(null);
  const [orderConfirmedModalOpen, setOrderConfirmedModalOpen] = useState(false);

  // Cart helper toast notification list
  const [toasts, setToasts] = useState<{ id: string; text: string }[]>([]);

  // Page Scroll Listeners to dynamically update active navbar tabs
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      const sections = ['home', 'story', 'products', 'reviews', 'contact'];

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToast = (text: string) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((item) => item.type === 'product' && item.product?.id === product.id);

      if (existingIdx !== -1) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        const newItem: CartItem = {
          id: `product-${product.id}`,
          type: 'product',
          product,
          quantity,
          price: product.price,
        };
        return [...prevCart, newItem];
      }
    });

    addToast(`Ajouté au panier: ${product.name} (x${quantity})`);
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveItem = (id: string) => {
    const item = cart.find((it) => it.id === id);
    const itemName = item?.type === 'product' 
      ? item.product?.name 
      : `Coffret de ${item?.boxDetails?.size} Terrines`;

    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    addToast(`Retiré : ${itemName}`);
  };

  // Custom multi-box validation and addition to core shopping cart
  const handleAddBoxToCart = (size: number, selectedProducts: Product[], totalPrice: number) => {
    // Group select counts of products within box
    const groupedItems: { product: Product; quantity: number }[] = [];
    selectedProducts.forEach((product) => {
      const foundIdx = groupedItems.findIndex((it) => it.product.id === product.id);
      if (foundIdx !== -1) {
        groupedItems[foundIdx].quantity += 1;
      } else {
        groupedItems.push({ product, quantity: 1 });
      }
    });

    const boxId = `custom-box-${Date.now()}`;
    const boxCartItem: CartItem = {
      id: boxId,
      type: 'box',
      boxDetails: {
        size,
        items: groupedItems,
        totalCost: totalPrice,
      },
      quantity: 1,
      price: totalPrice,
    };

    setCart((prevCart) => [...prevCart, boxCartItem]);
    addToast(`Coffret Sur-Mesure de ${size} bocaux ajouté au panier !`);
  };

  const handlePlaceOrder = (customerInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    postalCode: string;
    city: string;
  }) => {
    const subtotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const shipping = subtotal >= 60 ? 0 : 6.90;
    const finalTotal = subtotal + shipping;

    // Simulate order configuration details
    const orderNumber = `FR-COLI-${Math.floor(100000 + Math.random() * 900000)}B`;
    const newOrder: OrderInfo = {
      customerName: customerInfo.name,
      email: customerInfo.email,
      phone: customerInfo.phone,
      address: customerInfo.address,
      postalCode: customerInfo.postalCode,
      city: customerInfo.city,
      status: 'pending',
      trackingNumber: orderNumber,
      items: [...cart],
      totalPrice: finalTotal,
      orderDate: new Date().toLocaleDateString('fr-FR'),
    };

    setRecentOrder(newOrder);
    setCart([]); // Reset Cart contents
    setCartDrawerOpen(false); // Close slider
    setOrderConfirmedModalOpen(true); // Open dispatch tracking dashboard
  };

  const handleAddReview = (reviewData: {
    author: string;
    rating: number;
    comment: string;
    productId: string;
  }) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: reviewData.author,
      rating: reviewData.rating,
      comment: reviewData.comment,
      productId: reviewData.productId,
      date: new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };

    setReviews((prev) => [newReview, ...prev]);
  };

  const cartCount = useMemo(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  return (
    <div className="relative min-h-screen font-sans bg-sand-light antialiased transition-all duration-300">
      
      {/* 1. TOAST NOTIFICATION CORNER */}
      <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: -30, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: -30, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="bg-primary text-white border-l-4 border-secondary-gold px-5 py-3.5 rounded-sm shadow-2xl flex items-center gap-3 font-medium text-xs sm:text-sm pointer-events-auto"
            >
              <div className="bg-secondary-gold/20 p-1 rounded-sm">
                <Waves className="h-4 w-4 text-secondary-gold animate-bounce" />
              </div>
              <span>{toast.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 2. PRIMARY HEADER COMPONENT */}
      <Header
        cart={cart}
        cartCount={cartCount}
        onOpenCart={() => setCartDrawerOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBoxBuilder={() => setBoxBuilderOpen(true)}
      />

      {/* 3. HERO PARALLAX BANNER */}
      <div id="home">
        <Hero
          onExploreProducts={() => {
            const productsEl = document.getElementById('products');
            if (productsEl) productsEl.scrollIntoView({ behavior: 'smooth' });
          }}
          onExploreStory={() => {
            const storyEl = document.getElementById('story');
            if (storyEl) storyEl.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenBoxBuilder={() => setBoxBuilderOpen(true)}
        />
      </div>

      {/* 4. HERITAGE / OUR STORY PRESENTATION */}
      <OurStory />

      {/* 5. INTERACTIVE BOUTIQUE PRODUCT GRID */}
      <ProductSection
        products={PRODUCTS}
        onViewDetails={(product) => setActiveProductModal(product)}
        onAddToCart={(product) => handleAddToCart(product, 1)}
        onOpenCustomBoxBuild={() => setBoxBuilderOpen(true)}
      />

      {/* 6. TESTIMONIALS & USER REVIEWS LISTINGS */}
      <ReviewSection
        reviews={reviews}
        products={PRODUCTS}
        onAddReview={handleAddReview}
      />

      {/* 7. CUSTOM BRAND INQUIRIES & CONTACTS */}
      <ContactSection />

      {/* 8. GENERAL DENSE CORPORATE FOOTER */}
      <Footer />

      {/* ---- FLOATING POPUP OVERLAYS ---- */}

      {/* A. PRODUCT INGREDIENTS DETAIL MODAL */}
      <ProductModal
        product={activeProductModal}
        onClose={() => setActiveProductModal(null)}
        onAddToCartWithQty={handleAddToCart}
      />

      {/* B. ATELIER COFFRET CADO BUILDER */}
      <BoxBuilder
        products={PRODUCTS}
        isOpen={boxBuilderOpen}
        onClose={() => setBoxBuilderOpen(false)}
        onAddBoxToCart={handleAddBoxToCart}
      />

      {/* C. SLIDING SHOPPING CART PANEL */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* D. LUXURY simulated checkout success order-info tracker overlay */}
      <AnimatePresence>
        {orderConfirmedModalOpen && recentOrder && (
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                onClick={() => setOrderConfirmedModalOpen(false)}
                className="fixed inset-0 bg-primary/80 backdrop-blur-xs"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 15 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="relative w-full max-w-2xl transform rounded-sm bg-sand-light p-6 sm:p-10 text-left shadow-2xl border border-white/20 z-10 space-y-8 outline-hidden"
              >
                <button
                  onClick={() => setOrderConfirmedModalOpen(false)}
                  className="absolute right-4 top-4 p-1.5 rounded-sm hover:bg-sand text-primary transition-colors cursor-pointer"
                  aria-label="Fermer"
                >
                  <X className="h-6 w-6" />
                </button>

                {/* Banner success title */}
                <div className="text-center space-y-2">
                  <div className="inline-flex p-3 bg-secondary-gold/15 text-secondary-gold rounded-full mb-2 animate-bounce">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-secondary-gold block">
                    Expédition d’exception validée
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl text-primary font-bold">
                    Commande Confirmée !
                  </h3>
                  <p className="text-primary/65 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                    Votre commande est désormais entre les mains de notre chef écailler. Un courriel récapitulatif contenant votre reçu vient d'être dépêché.
                  </p>
                </div>

                {/* Dispatch timeline stepper tracking */}
                <div className="bg-white p-5 rounded-sm border border-sand space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-primary/50 border-b border-sand pb-2">
                    État d'acheminement de la marée
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-start relative">
                    {/* Stepper Line for desktop */}
                    <div className="hidden sm:block absolute top-[13px] left-8 right-8 h-0.5 bg-sand z-0" />

                    <div className="flex sm:flex-col items-center gap-3 sm:gap-1.5 text-center relative z-10">
                      <div className="h-7 w-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center border-2 border-primary">
                        ✓
                      </div>
                      <div>
                        <p className="text-xs font-bold text-primary">Enregistrée</p>
                        <p className="text-[9px] text-primary/55">Aujourd'hui</p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center gap-3 sm:gap-1.5 text-center relative z-10">
                      <div className="h-7 w-7 rounded-full bg-secondary-gold text-white text-xs font-bold flex items-center justify-center border-2 border-secondary-gold animate-pulse">
                        2
                      </div>
                      <div>
                        <p className="text-xs font-bold text-secondary-gold">En Préparation</p>
                        <p className="text-[9px] text-secondary-gold/80 font-bold">Conserverie</p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center gap-3 sm:gap-1.5 text-center relative z-10">
                      <div className="h-7 w-7 rounded-full bg-sand text-primary/40 text-xs font-bold flex items-center justify-center border-2 border-sand">
                        3
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-primary/50">Remis Colissimo</p>
                        <p className="text-[9px] text-primary/40">Demain 08h</p>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center gap-3 sm:gap-1.5 text-center relative z-10">
                      <div className="h-7 w-7 rounded-full bg-sand text-primary/40 text-xs font-bold flex items-center justify-center border-2 border-sand">
                        4
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-primary/50">Livré chez vous</p>
                        <p className="text-[9px] text-primary/40">Sous 48h</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bill summary layout */}
                <div className="bg-white p-5 rounded-sm border border-sand space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs border-b border-sand pb-3">
                    <div>
                      <span className="text-primary/50 font-bold uppercase text-[9px] block">Numéro de Suivi</span>
                      <span className="text-primary font-bold text-sm block tracking-widest">{recentOrder.trackingNumber}</span>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-primary/50 font-bold uppercase text-[9px] block">Destinataire d’exception</span>
                      <span className="text-primary font-bold block">{recentOrder.customerName}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="text-primary/50 font-bold uppercase text-[9px] block mb-1">Articles d'exception commandés</span>
                    {recentOrder.items.map((it, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs">
                        <span className="text-primary/80 font-medium">
                          {it.type === 'product' ? it.product?.name : `Coffret Custom de ${it.boxDetails?.size} Terrines`}
                          <strong className="text-secondary-gold pl-1.5">x{it.quantity}</strong>
                        </span>
                        <span className="font-mono text-primary font-bold">{(it.price * it.quantity).toFixed(2)}€</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-sand pt-3 flex justify-between items-center font-bold text-xs">
                    <span className="text-primary">Montant payé (TTC compris)</span>
                    <span className="text-secondary-gold text-lg font-bold font-editorial">{recentOrder.totalPrice.toFixed(2)}€</span>
                  </div>
                </div>

                {/* Subfooter info instructions */}
                <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center text-xs">
                  <div className="flex items-center gap-2 text-primary/60">
                    <MapPin className="h-4 w-4 text-secondary-gold" />
                    <span>Adresse : {recentOrder.address}, {recentOrder.postalCode} {recentOrder.city}</span>
                  </div>
                  <button
                    onClick={() => setOrderConfirmedModalOpen(false)}
                    className="px-6 py-3 bg-primary hover:bg-secondary-gold text-white font-bold uppercase tracking-wider text-[11px] transition-colors rounded-sm text-center cursor-pointer"
                  >
                    Retourner à la boutique
                  </button>
                </div>

              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
