import React, { createContext, useState, useEffect } from 'react';

export const ShopContext = createContext();

// Asset imports mapped from generated files
import blazerImg from '../assets/images/product_blazer.png';
import sweaterImg from '../assets/images/product_sweater.png';
import bagImg from '../assets/images/product_bag.png';
import trenchImg from '../assets/images/product_trench.png';
import heroImg from '../assets/images/campaign_hero.png';

const PRODUCTS = [
  {
    id: 'blazer',
    name: 'Structured Wool Blazer',
    price: 1250,
    category: 'Tailoring',
    image: blazerImg,
    hoverImage: heroImg,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Matte Black', hex: '#0B0B0B' },
      { name: 'Warm Beige', hex: '#D5D0C9' }
    ],
    description: 'A modern interpretation of classic tailoring. Cut from premium Italian virgin wool, this structured blazer features sharp peak lapels, a single-button closure, and clean, architectural shoulders. Designed for a slightly oversized, editorial silhouette.',
    composition: '100% Virgin Wool. Lining: 100% Viscose.',
    details: ['Peak lapels', 'Single-button closure', 'Structured shoulders', 'Flap pockets', 'Made in Italy']
  },
  {
    id: 'sweater',
    name: 'Cashmere Turtleneck Sweater',
    price: 780,
    category: 'Knitwear',
    image: sweaterImg,
    hoverImage: heroImg,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Off White', hex: '#F7F5F2' },
      { name: 'Warm Beige', hex: '#D5D0C9' },
      { name: 'Matte Black', hex: '#0B0B0B' }
    ],
    description: 'Unmatched softness meets timeless design. Crafted from exceptional ultra-fine 12-gauge Mongolian cashmere, this turtleneck sweater offers a relaxed fit, ribbed collar and cuffs, and a delicate drape. A foundational luxury layer for cold seasons.',
    composition: '100% Grade-A Mongolian Cashmere.',
    details: ['Ribbed turtleneck', 'Relaxed silhouette', '12-gauge knit', 'Seamless construction', 'Made in Italy']
  },
  {
    id: 'bag',
    name: 'Sleek Leather Handbag',
    price: 1850,
    category: 'Accessories',
    image: bagImg,
    hoverImage: heroImg,
    sizes: ['OS'],
    colors: [
      { name: 'Warm Beige', hex: '#C5A880' },
      { name: 'Matte Black', hex: '#0B0B0B' }
    ],
    description: 'Architectural form meets everyday functionality. Sculpted from premium full-grain Italian calfskin, this classic shoulder bag features a sleek curved silhouette, custom brushed-gold hardware, and an adjustable strap. Finished with hand-painted edges.',
    composition: '100% Calfskin Leather. Lining: Suede.',
    details: ['Brushed gold hardware', 'Magnetic flap closure', 'Internal zip pocket', 'Adjustable shoulder strap', 'Made in France']
  },
  {
    id: 'trench',
    name: 'Tailored Oversized Trench',
    price: 2100,
    category: 'Outerwear',
    image: trenchImg,
    hoverImage: heroImg,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Warm Beige', hex: '#D5D0C9' },
      { name: 'Matte Black', hex: '#0B0B0B' }
    ],
    description: 'A cinematic investment piece. The classic trench coat reimagined with dramatic proportions, clean storm flaps, and a structured belt to define the waist. Tailored from a water-resistant technical cotton gabardine that holds its structural shape.',
    composition: '80% Cotton, 20% Polyester. Lining: Suede-touch cotton.',
    details: ['Storm flap detail', 'Detachable waist belt', 'Double-breasted', 'Adjustable wrist straps', 'Made in Italy']
  }
];

export const ShopProvider = ({ children }) => {
  const [activePage, setActivePage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  
  // UI States
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('aura_cart');
    const savedWishlist = localStorage.getItem('aura_wishlist');
    if (savedCart) setCartItems(JSON.parse(savedCart));
    if (savedWishlist) setWishlistItems(JSON.parse(savedWishlist));
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // Navigate helper
  const navigateTo = (page, productId = null) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setActivePage(page);
    if (productId) setSelectedProductId(productId);
  };

  // Cart operations
  const addToCart = (product, size, color, quantity = 1) => {
    setCartItems((prev) => {
      const existingItemIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.size === size && item.color.hex === color.hex
      );

      if (existingItemIndex > -1) {
        const newCart = [...prev];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }

      return [...prev, { product, size, color, quantity }];
    });
    setCartOpen(true); // Open cart drawer on add
  };

  const removeFromCart = (productId, size, colorHex) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size && item.color.hex === colorHex)
      )
    );
  };

  const updateCartQuantity = (productId, size, colorHex, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, colorHex);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.size === size && item.color.hex === colorHex
          ? { ...item, quantity }
          : item
      )
    );
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const clearCart = () => {
    setCartItems([]);
  };

  // Wishlist operations
  const toggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const isInWishlist = (productId) => {
    return wishlistItems.some((item) => item.id === productId);
  };

  const getSelectedProduct = () => {
    return PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];
  };

  return (
    <ShopContext.Provider
      value={{
        products: PRODUCTS,
        activePage,
        selectedProductId,
        cartItems,
        wishlistItems,
        cartOpen,
        wishlistOpen,
        searchOpen,
        searchQuery,
        scrollProgress,
        setCartOpen,
        setWishlistOpen,
        setSearchOpen,
        setSearchQuery,
        setScrollProgress,
        navigateTo,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        getCartTotal,
        getCartCount,
        clearCart,
        toggleWishlist,
        isInWishlist,
        selectedProduct: getSelectedProduct()
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};
