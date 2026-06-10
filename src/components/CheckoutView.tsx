/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { Product, CartItem, ShippingAddress } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface CheckoutViewProps {
  cart: CartItem[];
  onRemoveItem: (productId: string) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onClearCart: () => void;
  onTriggerToast: (msg: string, type: "success" | "error" | "info") => void;
  onInitDefaultSelection: () => void;
}

export default function CheckoutView({
  cart,
  onRemoveItem,
  onUpdateQuantity,
  onClearCart,
  onTriggerToast,
  onInitDefaultSelection,
}: CheckoutViewProps) {
  // Navigation back is simple because we have the navbar
  const [address, setAddress] = useState<ShippingAddress>({
    fullName: "Julianne Moore",
    emailAddress: "julianne@ethereal.com",
    streetAddress: "124 Madison Avenue",
    city: "New York",
    state: "NY",
    zip: "10016",
  });

  const [paymentMethod, setPaymentMethod] = useState<"card" | "paypal" | "apple">("card");
  const [cardNumber, setCardNumber] = useState("4111 2222 3333 1234");
  const [expiry, setExpiry] = useState("06 / 30");
  const [cvc, setCvc] = useState("123");

  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  // Subtotal calculation
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.08); // 8% tax
  const total = subtotal + tax;

  const handleFieldChange = (field: keyof ShippingAddress, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
  };

  const handlePurchase = (e: FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) {
      onTriggerToast("Your selection is empty. Please add items to complete purchase.", "error");
      return;
    }

    if (!address.fullName || !address.emailAddress || !address.streetAddress) {
      onTriggerToast("Please fill in the required shipping details first.", "error");
      return;
    }

    setIsProcessing(true);
    onTriggerToast("Connecting to the private secure bank vault...", "info");

    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      onTriggerToast("Order successfully placed! Authenticity Guaranteed.", "success");
      onClearCart();
    }, 2500);
  };

  const handleRestartDemo = () => {
    setIsCompleted(false);
    onInitDefaultSelection();
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 md:px-16 text-left">
      <header className="mb-12">
        <h1 className="font-display text-4xl md:text-5xl text-primary font-bold mb-2">
          Checkout
        </h1>
        <p className="text-on-surface-variant font-sans italic text-sm">
          Secure your ethereal pieces
        </p>
      </header>

      <AnimatePresence mode="wait">
        {isCompleted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-white border border-outline-variant/30 p-12 text-center max-w-2xl mx-auto whisper-shadow space-y-6"
          >
            <span className="material-symbols-outlined text-7xl text-primary animate-bounce">
              verified
            </span>
            <h2 className="font-display text-3xl text-primary">Purchase Confirmed</h2>
            <p className="font-sans text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
              Your celestial acquisition is now registered in our private ledger. A concierge will reach out to you shortly at <strong className="text-primary">{address.emailAddress}</strong> to coordinate white-glove security delivery.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <button
                onClick={handleRestartDemo}
                className="px-6 py-3 bg-primary text-white font-sans text-xs uppercase tracking-widest hover:bg-black transition-colors"
              >
                Reset Checkout Demo
              </button>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Summary and Shipping Info */}
            <div className="lg:col-span-7 space-y-12">
              {/* Cart Section */}
              <section className="bg-surface-container-low p-6 md:p-8 rounded-sm whisper-shadow">
                <div className="flex justify-between items-center mb-6 pb-3 border-b border-outline-variant/20">
                  <h2 className="font-display text-xl md:text-2xl text-on-surface font-medium">
                    Your Selection
                  </h2>
                  {cart.length === 0 && (
                    <button
                      onClick={onInitDefaultSelection}
                      className="text-xs uppercase tracking-widest text-primary hover:underline font-semibold font-sans"
                    >
                      Reset Default Items
                    </button>
                  )}
                </div>

                <div className="space-y-8">
                  {cart.length === 0 ? (
                    <div className="py-8 text-center text-on-surface-variant/70 space-y-4">
                      <span className="material-symbols-outlined text-4xl">shopping_cart</span>
                      <p className="font-sans text-xs">No items currently in your luxury tray.</p>
                      <button
                        onClick={onInitDefaultSelection}
                        className="px-4 py-2 border border-outline text-primary text-[10px] uppercase font-bold tracking-widest hover:bg-neutral-100"
                      >
                        Seed Celestial Gold & Studio Studs
                      </button>
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div key={item.product.id} className="flex gap-4 md:gap-6 group">
                        {/* Image Thumbnail */}
                        <div className="w-24 h-24 md:w-32 md:h-32 bg-surface-container overflow-hidden rounded-sm flex-shrink-0 relative">
                          <img
                            src={item.product.image}
                            alt={item.product.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Text controls */}
                        <div className="flex-grow flex flex-col justify-between py-1">
                          <div>
                            <h3 className="font-display text-lg text-on-surface font-medium leading-tight">
                              {item.product.title}
                            </h3>
                            <p className="font-sans text-[10px] text-on-surface-variant uppercase tracking-wider mt-1.5 font-medium">
                              {item.product.subtitle}
                            </p>
                          </div>

                          <div className="flex justify-between items-end flex-wrap gap-2">
                            <div className="flex items-center space-x-3 text-xs">
                              <span className="text-outline uppercase tracking-wider text-[10px]">
                                QTY:
                              </span>
                              <div className="flex items-center gap-2 border border-outline-variant/50 px-2 py-0.5 bg-white/50">
                                <button
                                  onClick={() =>
                                    onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))
                                  }
                                  className="text-sm font-bold hover:text-primary transition-opacity"
                                >
                                  -
                                </button>
                                <span className="font-sans font-bold px-1 text-xs">{item.quantity}</span>
                                <button
                                  onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                  className="text-sm font-bold hover:text-primary transition-opacity"
                                >
                                  +
                                </button>
                              </div>
                              <button
                                onClick={() => onRemoveItem(item.product.id)}
                                className="font-sans font-bold text-primary hover:underline transition-all text-[10px] uppercase tracking-wider pl-2"
                              >
                                Remove
                              </button>
                            </div>

                            <span className="font-sans text-sm md:text-base font-semibold text-primary">
                              $
                              {(item.product.price * item.quantity).toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                              })}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>

              {/* Shipping Details form */}
              <section className="bg-surface-container-lowest p-6 md:p-8 rounded-sm whisper-shadow border border-outline-variant/10">
                <div className="flex items-center justify-between mb-8 pb-3 border-b border-outline-variant/20">
                  <h2 className="font-display text-xl md:text-2xl text-on-surface font-medium">
                    Shipping Details
                  </h2>
                  <span className="font-sans text-[9px] font-bold text-primary uppercase tracking-widest bg-secondary-container px-3 py-1 rounded-full">
                    Step 1 of 2
                  </span>
                </div>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-8">
                  <div className="flex flex-col">
                    <label className="text-[10px] font-sans font-bold text-outline mb-1 uppercase tracking-widest">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={address.fullName}
                      onChange={(e) => handleFieldChange("fullName", e.target.value)}
                      placeholder="Julianne Moore"
                      className="input-boutique py-2 font-sans text-sm text-on-surface focus:outline-none"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] font-sans font-bold text-outline mb-1 uppercase tracking-widest">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={address.emailAddress}
                      onChange={(e) => handleFieldChange("emailAddress", e.target.value)}
                      placeholder="julianne@ethereal.com"
                      className="input-boutique py-2 font-sans text-sm text-on-surface focus:outline-none"
                      required
                    />
                  </div>

                  <div className="flex flex-col md:col-span-2">
                    <label className="text-[10px] font-sans font-bold text-outline mb-1 uppercase tracking-widest">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      value={address.streetAddress}
                      onChange={(e) => handleFieldChange("streetAddress", e.target.value)}
                      placeholder="124 Madison Avenue"
                      className="input-boutique py-2 font-sans text-sm text-on-surface focus:outline-none"
                      required
                    />
                  </div>

                  <div className="flex flex-col">
                    <label className="text-[10px] font-sans font-bold text-outline mb-1 uppercase tracking-widest">
                      City *
                    </label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) => handleFieldChange("city", e.target.value)}
                      placeholder="New York"
                      className="input-boutique py-2 font-sans text-sm text-on-surface focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col">
                      <label className="text-[10px] font-sans font-bold text-outline mb-1 uppercase tracking-widest">
                        State *
                      </label>
                      <input
                        type="text"
                        value={address.state}
                        onChange={(e) => handleFieldChange("state", e.target.value)}
                        placeholder="NY"
                        className="input-boutique py-2 font-sans text-sm text-on-surface focus:outline-none"
                        required
                      />
                    </div>
                    <div className="flex flex-col">
                      <label className="text-[10px] font-sans font-bold text-outline mb-1 uppercase tracking-widest">
                        Zip Code *
                      </label>
                      <input
                        type="text"
                        value={address.zip}
                        onChange={(e) => handleFieldChange("zip", e.target.value)}
                        placeholder="10016"
                        className="input-boutique py-2 font-sans text-sm text-on-surface focus:outline-none"
                        required
                      />
                    </div>
                  </div>
                </form>
              </section>
            </div>

            {/* Right Column: Encrypted Payment details panel */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <section className="bg-primary text-white p-6 md:p-8 rounded-sm shadow-xl relative overflow-hidden">
                {/* Subtle glass effect pattern background */}
                <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
                  <svg className="h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
                  </svg>
                </div>

                <div className="relative z-10 space-y-6">
                  <h2 className="font-display text-xl md:text-2xl font-medium tracking-tight mb-4">
                    Secure Payment
                  </h2>

                  {/* Payment Method Selector Tab Controls */}
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`flex-1 rounded-sm py-3 border flex flex-col items-center justify-center transition-all ${
                        paymentMethod === "card"
                          ? "bg-white/20 border-white/40"
                          : "bg-white/5 border-white/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <span className="material-symbols-outlined mb-1 text-lg">credit_card</span>
                      <span className="text-[9px] font-bold uppercase tracking-wider font-sans">
                        Card
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("paypal")}
                      className={`flex-1 rounded-sm py-3 border flex flex-col items-center justify-center transition-all ${
                        paymentMethod === "paypal"
                          ? "bg-white/20 border-white/40"
                          : "bg-white/5 border-white/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <span className="material-symbols-outlined mb-1 text-lg">account_balance_wallet</span>
                      <span className="text-[9px] font-bold uppercase tracking-wider font-sans">
                        PayPal
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setPaymentMethod("apple")}
                      className={`flex-1 rounded-sm py-3 border flex flex-col items-center justify-center transition-all ${
                        paymentMethod === "apple"
                          ? "bg-white/20 border-white/40"
                          : "bg-white/5 border-white/10 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <span className="material-symbols-outlined mb-1 text-lg">apps</span>
                      <span className="text-[9px] font-bold uppercase tracking-wider font-sans">
                        Apple Pay
                      </span>
                    </button>
                  </div>

                  {paymentMethod === "card" ? (
                    <div className="space-y-5 text-left pt-2 animate-in fade-in duration-300">
                      <div className="flex flex-col">
                        <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-white/80 mb-1">
                          Card Number
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="**** **** **** 1234"
                            className="w-full bg-white/15 border-b border-white/30 py-2 py-3 px-1 text-white placeholder-white/40 focus:outline-none focus:border-white transition-all font-sans text-sm"
                            required
                          />
                          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
                            <div className="w-6 h-4 bg-white/20 rounded-sm" />
                            <div className="w-6 h-4 bg-white/20 rounded-sm" />
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6">
                        <div className="flex flex-col">
                          <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-white/80 mb-1">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                            placeholder="MM / YY"
                            className="bg-white/15 border-b border-white/30 py-2.5 px-1 text-white placeholder-white/40 focus:outline-none focus:border-white transition-all font-sans text-sm text-left"
                            required
                          />
                        </div>

                        <div className="flex flex-col">
                          <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-white/80 mb-1">
                            CVC
                          </label>
                          <input
                            type="text"
                            value={cvc}
                            onChange={(e) => setCvc(e.target.value)}
                            placeholder="123"
                            maxLength={3}
                            className="bg-white/15 border-b border-white/30 py-2.5 px-1 text-white placeholder-white/40 focus:outline-none focus:border-white transition-all font-sans text-sm text-left"
                            required
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-6 px-4 bg-white/5 rounded-sm border border-white/10 text-center space-y-2 animate-in fade-in duration-300">
                      <p className="font-sans text-xs text-white/90">
                        {paymentMethod === "paypal" ? "PayPal Secure Checkout" : "Apple Pay Connected"}
                      </p>
                      <p className="font-sans text-[10px] text-white/60">
                        Authentication is authorized securely upon confirming purchase below.
                      </p>
                    </div>
                  )}

                  <hr className="border-white/10 my-4" />

                  {/* Summary math table */}
                  <div className="space-y-3 font-sans text-sm">
                    <div className="flex justify-between text-white/80">
                      <span>Subtotal</span>
                      <span>${subtotal.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                    </div>
                    <div className="flex justify-between text-white/80">
                      <span>Insured Shipping</span>
                      <span className="font-medium tracking-wide">Complimentary</span>
                    </div>
                    <div className="flex justify-between text-white/80">
                      <span>Estimated Tax (8%)</span>
                      <span>${tax.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
                    </div>

                    <div className="flex justify-between pt-4 text-lg font-bold border-t border-white/15">
                      <span className="font-display">Total</span>
                      <span className="font-display text-xl tracking-wide">
                        ${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  {/* Confirm CTA purchase controller with simulated states */}
                  <button
                    onClick={handlePurchase}
                    disabled={isProcessing}
                    className="w-full mt-6 bg-white text-primary font-bold py-4 rounded-sm hover:bg-neutral-50 active:scale-[0.99] transition-all flex items-center justify-center gap-3 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    id="complete-purchase"
                  >
                    {isProcessing ? (
                      <>
                        <span className="material-symbols-outlined animate-spin text-lg">sync</span>
                        <span className="uppercase tracking-[0.2em] text-xs">Processing Vault...</span>
                      </>
                    ) : (
                      <>
                        <span className="uppercase tracking-[0.2em] text-xs">Complete Purchase</span>
                        <span className="material-symbols-outlined text-lg">arrow_forward</span>
                      </>
                    )}
                  </button>

                  <p className="text-[9px] text-center text-white/60 uppercase tracking-widest flex items-center justify-center gap-1.5 mt-2">
                    <span className="material-symbols-outlined text-xs">lock</span>
                    Encrypted Secure 256-bit Payment
                  </p>
                </div>
              </section>

              {/* Trust badges */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="bg-surface-container-low p-4 rounded-sm flex items-center space-x-3 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-primary text-2xl">verified</span>
                  <div className="leading-tight text-left">
                    <p className="text-[10px] font-bold uppercase text-on-surface tracking-wider font-sans">
                      Certified
                    </p>
                    <p className="text-[9px] text-on-surface-variant font-sans uppercase">GIA Graded</p>
                  </div>
                </div>

                <div className="bg-surface-container-low p-4 rounded-sm flex items-center space-x-3 border border-outline-variant/10">
                  <span className="material-symbols-outlined text-primary text-2xl">local_shipping</span>
                  <div className="leading-tight text-left">
                    <p className="text-[10px] font-bold uppercase text-on-surface tracking-wider font-sans">
                      Secure
                    </p>
                    <p className="text-[9px] text-on-surface-variant font-sans uppercase">White Glove</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
