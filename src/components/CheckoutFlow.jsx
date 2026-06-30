import React, { useContext, useState, useRef } from 'react';
import { ShopContext } from '../context/ShopContext';
import { X, ArrowLeft, ArrowRight, CreditCard, ShieldCheck, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CheckoutFlow = () => {
  const {
    cartItems,
    getCartTotal,
    navigateTo,
    clearCart
  } = useContext(ShopContext);

  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Processing, 4: Success
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    country: 'United States',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
      // Simulate luxury transaction processing
      setTimeout(() => {
        setStep(4);
        clearCart(); // Empty cart on successful order
      }, 2500);
    }
  };

  const handleBackStep = () => {
    if (step > 1 && step < 3) {
      setStep((s) => s - 1);
    } else if (step === 1) {
      navigateTo('home');
    }
  };

  // Generate random order reference
  const orderNumber = useRef(`AT-${Math.floor(100000 + Math.random() * 900000)}`);

  return (
    <div className="min-h-screen pt-28 pb-16 px-6 md:px-12 bg-luxury-black text-luxury-white relative z-10 text-left">
      <div className="max-w-6xl mx-auto flex flex-col space-y-10">
        
        {/* Header Breadcrumb */}
        {step < 3 && (
          <button
            onClick={handleBackStep}
            className="flex items-center space-x-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-beige/50 hover:text-luxury-white transition-luxury self-start cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{step === 1 ? 'Back to Collection' : 'Back to Shipping'}</span>
          </button>
        )}

        <AnimatePresence mode="wait">
          {/* STEP 3: TRANSACTION PROCESSING */}
          {step === 3 && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-24 flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="w-12 h-12 rounded-full border border-luxury-gold/20 border-t-luxury-gold animate-spin" />
              <h2 className="font-serif text-2xl uppercase tracking-[0.2em] text-luxury-white animate-pulse">
                Authenticating Transaction
              </h2>
              <p className="font-sans text-xs text-luxury-beige/50 tracking-[0.1em] uppercase">
                Securing your order with Atelier Néo...
              </p>
            </motion.div>
          )}

          {/* STEP 4: ORDER SUCCESS */}
          {step === 4 && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-16 flex flex-col items-center justify-center text-center space-y-8 max-w-xl mx-auto"
            >
              <CheckCircle className="w-16 h-16 text-luxury-gold stroke-[1.2]" />
              
              <div className="space-y-3">
                <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gold">
                  Payment Approved
                </span>
                <h2 className="font-serif text-3xl md:text-4xl uppercase tracking-tight text-luxury-white">
                  Order Confirmed
                </h2>
                <p className="font-sans text-xs text-luxury-beige/60 tracking-[0.1em] uppercase">
                  Order Reference: <span className="text-luxury-white font-medium">{orderNumber.current}</span>
                </p>
              </div>

              <div className="w-full bg-luxury-darkGray border border-white/5 p-6 rounded-sm space-y-4">
                <p className="font-sans text-xs text-luxury-beige/70 tracking-wide leading-relaxed">
                  Thank you for shopping at Atelier Néo. A confirmation receipt and shipment tracking details have been sent to your email.
                </p>
                <div className="border-t border-white/5 pt-4 flex flex-col items-center space-y-1.5">
                  <span className="font-sans text-[9px] uppercase tracking-[0.15em] text-luxury-beige/40">
                    Complimentary Express Delivery
                  </span>
                  <span className="font-sans text-[9px] uppercase tracking-[0.15em] text-luxury-beige/40">
                    Estimated Arrival: 2 - 4 Business Days
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigateTo('home')}
                className="bg-luxury-white hover:bg-luxury-gold text-luxury-black font-sans text-[11px] uppercase tracking-[0.25em] py-4 px-8 rounded-sm transition-luxury cursor-pointer font-medium"
              >
                Return to Homepage
              </button>
            </motion.div>
          )}

          {/* STEP 1 & 2: FORM AND CHECKOUT SUMMARY */}
          {step < 3 && (
            <motion.div
              key="forms"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            >
              {/* Form columns */}
              <div className="lg:col-span-7 space-y-8">
                <h1 className="font-serif text-3xl uppercase tracking-tight text-luxury-white border-b border-white/5 pb-4">
                  {step === 1 ? 'Shipping Address' : 'Payment Details'}
                </h1>

                <form onSubmit={handleNextStep} className="space-y-6">
                  {step === 1 ? (
                    /* Step 1: Shipping Form */
                    <div className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex flex-col space-y-2">
                          <label className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/60">First Name</label>
                          <input
                            type="text"
                            name="firstName"
                            required
                            value={formData.firstName}
                            onChange={handleInputChange}
                            className="bg-luxury-darkGray border border-white/10 px-4 py-3 rounded-sm font-sans text-xs text-luxury-white uppercase tracking-[0.1em] focus:border-luxury-gold focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-col space-y-2">
                          <label className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/60">Last Name</label>
                          <input
                            type="text"
                            name="lastName"
                            required
                            value={formData.lastName}
                            onChange={handleInputChange}
                            className="bg-luxury-darkGray border border-white/10 px-4 py-3 rounded-sm font-sans text-xs text-luxury-white uppercase tracking-[0.1em] focus:border-luxury-gold focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="flex flex-col space-y-2">
                        <label className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/60">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="bg-luxury-darkGray border border-white/10 px-4 py-3 rounded-sm font-sans text-xs text-luxury-white tracking-[0.05em] focus:border-luxury-gold focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col space-y-2">
                        <label className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/60">Shipping Address</label>
                        <input
                          type="text"
                          name="address"
                          required
                          value={formData.address}
                          onChange={handleInputChange}
                          className="bg-luxury-darkGray border border-white/10 px-4 py-3 rounded-sm font-sans text-xs text-luxury-white uppercase tracking-[0.1em] focus:border-luxury-gold focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex flex-col space-y-2">
                          <label className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/60">City</label>
                          <input
                            type="text"
                            name="city"
                            required
                            value={formData.city}
                            onChange={handleInputChange}
                            className="bg-luxury-darkGray border border-white/10 px-4 py-3 rounded-sm font-sans text-xs text-luxury-white uppercase tracking-[0.1em] focus:border-luxury-gold focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-col space-y-2">
                          <label className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/60">Postal Code</label>
                          <input
                            type="text"
                            name="zipCode"
                            required
                            value={formData.zipCode}
                            onChange={handleInputChange}
                            className="bg-luxury-darkGray border border-white/10 px-4 py-3 rounded-sm font-sans text-xs text-luxury-white uppercase tracking-[0.15em] focus:border-luxury-gold focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Step 2: Payment Form */
                    <div className="space-y-5">
                      <div className="flex flex-col space-y-2">
                        <label className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/60">Cardholder Name</label>
                        <input
                          type="text"
                          name="cardName"
                          required
                          value={formData.cardName}
                          onChange={handleInputChange}
                          placeholder="AS WRITTEN ON CARD"
                          className="bg-luxury-darkGray border border-white/10 px-4 py-3 rounded-sm font-sans text-xs text-luxury-white uppercase tracking-[0.1em] focus:border-luxury-gold focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col space-y-2">
                        <label className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/60">Card Number</label>
                        <div className="relative">
                          <input
                            type="text"
                            name="cardNumber"
                            required
                            maxLength="19"
                            placeholder="0000 0000 0000 0000"
                            value={formData.cardNumber}
                            onChange={(e) => {
                              // Auto format spaces in credit card numbers
                              const val = e.target.value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim();
                              setFormData(f => ({ ...f, cardNumber: val }));
                            }}
                            className="bg-luxury-darkGray border border-white/10 px-4 py-3 pl-10 rounded-sm font-sans text-xs text-luxury-white tracking-[0.15em] w-full focus:border-luxury-gold focus:outline-none"
                          />
                          <CreditCard className="w-4 h-4 text-luxury-beige/40 absolute left-4 top-1/2 transform -translate-y-1/2" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col space-y-2">
                          <label className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/60">Expiry Date</label>
                          <input
                            type="text"
                            name="cardExpiry"
                            required
                            placeholder="MM/YY"
                            maxLength="5"
                            value={formData.cardExpiry}
                            onChange={(e) => {
                              let val = e.target.value.replace(/\D/g, '');
                              if (val.length > 2) val = `${val.slice(0, 2)}/${val.slice(2, 4)}`;
                              setFormData(f => ({ ...f, cardExpiry: val }));
                            }}
                            className="bg-luxury-darkGray border border-white/10 px-4 py-3 rounded-sm font-sans text-xs text-luxury-white tracking-[0.1em] focus:border-luxury-gold focus:outline-none"
                          />
                        </div>
                        <div className="flex flex-col space-y-2">
                          <label className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/60">CVV</label>
                          <input
                            type="password"
                            name="cardCvv"
                            required
                            maxLength="3"
                            placeholder="***"
                            value={formData.cardCvv}
                            onChange={(e) => {
                              const val = e.target.value.replace(/\D/g, '');
                              setFormData(f => ({ ...f, cardCvv: val }));
                            }}
                            className="bg-luxury-darkGray border border-white/10 px-4 py-3 rounded-sm font-sans text-xs text-luxury-white tracking-[0.2em] focus:border-luxury-gold focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Submission buttons */}
                  <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center space-x-2 text-luxury-beige/40">
                      <ShieldCheck className="w-4 h-4 text-luxury-gold" />
                      <span className="font-sans text-[9px] uppercase tracking-[0.15em]">
                        SSL Secured Encrypted Payment
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="bg-luxury-white hover:bg-luxury-gold text-luxury-black font-sans text-[11px] uppercase tracking-[0.25em] py-4 px-8 rounded-sm flex items-center justify-center space-x-2 transition-luxury cursor-pointer font-medium self-end"
                    >
                      <span>{step === 1 ? 'Continue to Payment' : 'Place Order'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>
              </div>

              {/* Order summary columns */}
              <div className="lg:col-span-5 bg-luxury-darkGray border border-white/5 p-6 md:p-8 rounded-sm shadow-xl space-y-6">
                <h3 className="font-serif text-lg uppercase tracking-[0.2em] text-luxury-white border-b border-white/5 pb-3">
                  Summary
                </h3>

                {/* Items preview list */}
                <div className="space-y-4 max-h-[220px] overflow-y-auto pr-2">
                  {cartItems.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}-${item.color.hex}`}
                      className="flex space-x-3 text-xs border-b border-white/5 pb-3 last:border-b-0"
                    >
                      <div className="w-12 h-16 bg-luxury-black overflow-hidden rounded-sm shrink-0">
                        <img src={item.product.image} className="w-full h-full object-cover" alt={item.product.name} />
                      </div>
                      <div className="flex-1 flex flex-col justify-between text-left">
                        <div>
                          <span className="font-sans text-xs text-luxury-white font-light block uppercase tracking-[0.05em] truncate max-w-[180px]">
                            {item.product.name}
                          </span>
                          <span className="font-sans text-[10px] text-luxury-beige/40 uppercase mt-0.5 block tracking-[0.05em]">
                            SIZE: {item.size} &bull; QTY: {item.quantity}
                          </span>
                        </div>
                        <span className="font-sans text-xs text-luxury-gold">${item.product.price * item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Costs details */}
                <div className="space-y-2.5 pt-2 border-t border-white/5">
                  <div className="flex justify-between text-xs uppercase tracking-[0.1em] text-luxury-beige/60">
                    <span>Subtotal</span>
                    <span>${getCartTotal()}</span>
                  </div>
                  <div className="flex justify-between text-xs uppercase tracking-[0.1em] text-luxury-beige/40">
                    <span>Shipping</span>
                    <span>Complimentary</span>
                  </div>
                  <div className="border-t border-white/5 my-2 pt-3 flex justify-between text-sm uppercase tracking-[0.15em] text-luxury-white font-medium">
                    <span>Order Total</span>
                    <span className="text-luxury-gold">${getCartTotal()}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
