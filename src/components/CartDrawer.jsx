import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { X, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CartDrawer = () => {
  const {
    cartOpen,
    setCartOpen,
    cartItems,
    updateCartQuantity,
    removeFromCart,
    getCartTotal,
    navigateTo
  } = useContext(ShopContext);

  const sidebarVariants = {
    closed: { x: '100%', transition: { type: 'tween', duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
    open: { x: 0, transition: { type: 'tween', duration: 0.55, ease: [0.16, 1, 0.3, 1] } }
  };

  const backdropVariants = {
    closed: { opacity: 0 },
    open: { opacity: 1 }
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={backdropVariants}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-luxury-black/60 backdrop-blur-[4px]"
          />

          {/* Drawer Panel */}
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={sidebarVariants}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] z-50 bg-luxury-black border-l border-white/5 shadow-[-10px_0_40px_rgba(0,0,0,0.5)] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between">
              <h2 className="font-serif text-lg uppercase tracking-[0.2em] text-luxury-white">
                Shopping Cart
              </h2>
              <button
                onClick={() => setCartOpen(false)}
                className="text-luxury-beige hover:text-luxury-white transition-luxury cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="font-serif text-base text-luxury-beige/60 italic">
                    Your cart is empty
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="font-sans text-[11px] uppercase tracking-[0.2em] text-luxury-gold hover:text-luxury-white transition-luxury border-b border-luxury-gold/30 pb-1 cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {cartItems.map((item, index) => {
                    const uniqueId = `${item.product.id}-${item.size}-${item.color.hex}`;
                    return (
                      <motion.div
                        key={uniqueId}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.35 }}
                        className="flex space-x-4 border-b border-white/5 pb-6 last:border-b-0"
                      >
                        {/* Image Thumbnail */}
                        <div className="w-20 h-24 bg-luxury-darkGray overflow-hidden relative group shrink-0 rounded-sm">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-luxury duration-700"
                          />
                        </div>

                        {/* Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start">
                              <h3 className="font-sans text-xs uppercase tracking-[0.1em] text-luxury-white font-medium pr-2">
                                {item.product.name}
                              </h3>
                              <span className="font-sans text-xs text-luxury-gold">
                                ${item.product.price * item.quantity}
                              </span>
                            </div>
                            <p className="font-sans text-[10px] text-luxury-beige/50 mt-1 uppercase tracking-[0.05em]">
                              Size: {item.size} &bull; Color:{' '}
                              <span
                                className="inline-block w-2.5 h-2.5 rounded-full border border-white/20 align-middle ml-1"
                                style={{ backgroundColor: item.color.hex }}
                              />
                            </p>
                          </div>

                          {/* Action panel (quantity change & remove) */}
                          <div className="flex items-center justify-between mt-4">
                            {/* Quantity buttons */}
                            <div className="flex items-center border border-white/10 rounded-sm">
                              <button
                                onClick={() =>
                                  updateCartQuantity(item.product.id, item.size, item.color.hex, item.quantity - 1)
                                }
                                className="p-1.5 text-luxury-beige hover:text-luxury-white transition-luxury cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="px-3 font-sans text-xs text-luxury-white select-none">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateCartQuantity(item.product.id, item.size, item.color.hex, item.quantity + 1)
                                }
                                className="p-1.5 text-luxury-beige hover:text-luxury-white transition-luxury cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            {/* Remove button */}
                            <button
                              onClick={() => removeFromCart(item.product.id, item.size, item.color.hex)}
                              className="text-luxury-beige/40 hover:text-red-400 transition-luxury cursor-pointer p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              )}
            </div>

            {/* Footer Summary & Checkout Button */}
            {cartItems.length > 0 && (
              <div className="p-6 md:p-8 bg-luxury-darkGray border-t border-white/5 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs tracking-[0.1em] uppercase text-luxury-beige">
                    <span>Subtotal</span>
                    <span>${getCartTotal()}</span>
                  </div>
                  <div className="flex justify-between text-xs tracking-[0.1em] uppercase text-luxury-beige/40">
                    <span>Shipping</span>
                    <span>Complimentary</span>
                  </div>
                  <div className="border-t border-white/5 my-3 pt-3 flex justify-between text-sm tracking-[0.15em] uppercase text-luxury-white font-medium">
                    <span>Total</span>
                    <span className="text-luxury-gold">${getCartTotal()}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCartOpen(false);
                    navigateTo('checkout');
                  }}
                  className="w-full bg-luxury-white text-luxury-black font-sans text-[11px] uppercase tracking-[0.25em] py-4 rounded-sm flex items-center justify-center space-x-2 transition-luxury hover:bg-luxury-gold hover:text-luxury-black cursor-pointer font-medium"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
