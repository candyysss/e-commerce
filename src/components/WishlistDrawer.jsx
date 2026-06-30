import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { X, ShoppingBag, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const WishlistDrawer = () => {
  const {
    wishlistOpen,
    setWishlistOpen,
    wishlistItems,
    toggleWishlist,
    addToCart,
    setCartOpen
  } = useContext(ShopContext);

  const sidebarVariants = {
    closed: { x: '100%', transition: { type: 'tween', duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
    open: { x: 0, transition: { type: 'tween', duration: 0.55, ease: [0.16, 1, 0.3, 1] } }
  };

  const backdropVariants = {
    closed: { opacity: 0 },
    open: { opacity: 1 }
  };

  const handleMoveToCart = (product) => {
    // Default to first size and color
    const defaultSize = product.sizes[0];
    const defaultColor = product.colors[0];
    addToCart(product, defaultSize, defaultColor, 1);
    toggleWishlist(product); // Remove from wishlist
    setWishlistOpen(false); // Close wishlist
    setCartOpen(true); // Open cart
  };

  return (
    <AnimatePresence>
      {wishlistOpen && (
        <>
          {/* Backdrop overlay */}
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={backdropVariants}
            onClick={() => setWishlistOpen(false)}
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
                My Wishlist
              </h2>
              <button
                onClick={() => setWishlistOpen(false)}
                className="text-luxury-beige hover:text-luxury-white transition-luxury cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Wishlist Items List */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
              {wishlistItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <p className="font-serif text-base text-luxury-beige/60 italic">
                    Your wishlist is empty
                  </p>
                  <button
                    onClick={() => setWishlistOpen(false)}
                    className="font-sans text-[11px] uppercase tracking-[0.2em] text-luxury-gold hover:text-luxury-white transition-luxury border-b border-luxury-gold/30 pb-1 cursor-pointer"
                  >
                    Explore Products
                  </button>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {wishlistItems.map((product) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.35 }}
                      className="flex space-x-4 border-b border-white/5 pb-6 last:border-b-0"
                    >
                      {/* Image Thumbnail */}
                      <div className="w-20 h-24 bg-luxury-darkGray overflow-hidden relative group shrink-0 rounded-sm">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-luxury duration-700"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-sans text-xs uppercase tracking-[0.1em] text-luxury-white font-medium">
                              {product.name}
                            </h3>
                            <span className="font-sans text-xs text-luxury-gold">
                              ${product.price}
                            </span>
                          </div>
                          <p className="font-sans text-[10px] text-luxury-beige/50 mt-1 uppercase tracking-[0.05em]">
                            {product.category}
                          </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center justify-between mt-4">
                          {/* Add to Cart icon button */}
                          <button
                            onClick={() => handleMoveToCart(product)}
                            className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.15em] text-luxury-gold hover:text-luxury-white transition-luxury cursor-pointer border border-luxury-gold/20 hover:border-luxury-gold px-3 py-1.5 rounded-sm"
                          >
                            <ShoppingBag className="w-3 h-3" />
                            <span>Add to Cart</span>
                          </button>

                          {/* Remove button */}
                          <button
                            onClick={() => toggleWishlist(product)}
                            className="text-luxury-beige/40 hover:text-red-400 transition-luxury cursor-pointer p-1"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
