/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Product, ViewMode } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { PRODUCT_CATALOG } from "../data/products";

interface HomeViewProps {
  setView: (view: ViewMode) => void;
  onAddToCart: (product: Product) => void;
  onToggleFavorite: (product: Product) => void;
  favorites: string[];
}

const NEW_ARRIVALS: Product[] = PRODUCT_CATALOG;

const BENTO_COLLECTIONS = [
  {
    id: "eternal-union",
    title: "The Eternal Union",
    subtitle: "Bespoke engagement and bridal jewelry for the soul's deepest promise.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuIUHC7Gpj5o_uVA96iLqLfxlHqaWFBOkEVLu9u2JbuuwkAuqf-TiKqoJX6gWp1SglvrmEoC6bL6gcyD5BT82IseOXet86Q6AG-aRrE3Q039hUxdeKAEmN1Nz_ESI2i2tD4HziSvPNTlFiq0ys-LSUkz4B8kWVs_7VwciGUHSCGNvgoVaKDtub3xZuepkFA2cD5aBlsrsMDUZ7d0DH9Y1mVxDb5JJuKcr_RuJdDJ_Ibcvh68uj3SquTEJM0lhzkEcKypunKDU6tg",
    span: "md:col-span-7 md:row-span-2",
    btnText: "Explore"
  },
  {
    id: "golden-hour",
    title: "Golden Hour",
    subtitle: "A curated collection of delicate gold layers and chains reflecting twilight rays.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_XT069KRmWINXmd_N0bBtdy-7r8lXr5kKiygFmhiH9SMUJHUbsQIPv9zAWCS7kqOIgYu8eIotCYQmwOgGuxPyKB_B2azlr1vCLzeI-VI3MxW5eElnAOUIH4_3qgmpciBFl0sqs2W7cejaeZyUEaX35td4dXlRWEZ2-Lxl5RkVLWJScKA2TgAjO9cdBEcEEBLJEJVEqnKRkmdI8r5vNYyTSs3CIWyY_6jROgcpdYoESUhwGtbnSBp0Xf9v1WjkcbAEkP7FhELYeg",
    span: "md:col-span-5 md:row-span-1",
    btnText: "Shop Gifts"
  },
  {
    id: "atelier",
    title: "The Atelier",
    subtitle: "A legacy of hand-crafting premium, bespoke jewels inside our heritage workshop.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfngR1S57CXCCCI2F7_X_9_M-bpoDcwyduLgnZJEWDL_ME1T8D8ITuO_NOE1dNMkN9WvJHpFkxRpNCiwVIGiQoToZxEDtIrVGehMj3eNY6ZIqE-a4zmnL-gQKNubd0XvSRLo9JJzyU-CgSQu-Qqd9feMNjyKD6n-kWx6E2ZQQ_4vy1bGsEP_1v0r1W9yrHrUveYKHjSsxtBDO3EKKxEqrl-IJhnpXXjWHJTAhXEXmtyLSpg5-00EDWOODqplrQtLYhxvhhAl3Gpw",
    span: "md:col-span-5 md:row-span-1",
    btnText: "Our Heritage"
  }
];

export default function HomeView({ setView, onAddToCart, onToggleFavorite, favorites }: HomeViewProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-surface-container-low overflow-hidden">
        {/* Subtle decorative radial gradient */}
        <div className="absolute top-1/4 right-[10%] w-[350px] h-[350px] bg-secondary-container/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
          {/* Left Text details */}
          <div className="space-y-6 md:space-y-8 text-left z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container font-sans text-[10px] font-semibold uppercase tracking-[0.2em]">
              Est. 2024
            </span>
            
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[1.05] text-primary tracking-tight">
              Ethereal <br />
              <span className="italic font-normal font-display">Splendor</span>
            </h1>
            
            <p className="font-sans text-sm md:text-base text-on-surface-variant max-w-md leading-relaxed">
              Discover a realm of curated brilliance. Iyra blends celestial inspiration with artisanal precision to create jewelry that transcends time.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => {
                  const element = document.getElementById("new-arrivals");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-4 bg-primary text-white font-sans text-[10px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-on-surface hover:shadow-lg rounded-sm"
              >
                Explore Collection
              </button>
              <button
                onClick={() => {
                  const element = document.getElementById("philosophy-section");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-4 border border-outline text-primary font-sans text-[10px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:bg-surface-variant hover:text-black rounded-sm"
              >
                Our Story
              </button>
            </div>
          </div>

          {/* Right Image element */}
          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-full max-w-[450px] aspect-[4/5] rounded-sm overflow-hidden whisper-shadow">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_TXwYsAESJvoNriYRdcy63oAH0ppZ63_rkjR4Sh1G27Lv1pC9Ya8e4nXaFOyeE7tGOzznAJtJdIpcCjYPkGqziGaLxyliUk_RcXlJKvd1cQ95G_AubK6J7W89grpdhcN6BWd5SDpKgwJE6VbXztnfZe5zjZUsMKPNtKonm8WeZJVrUM0EDtjV8j2DXfTAGIeHnLqg-RwfxlabJIu5VxOyJPWxawFLICc1HeuHihH8SyR6a59MsDF11sY9DXc107j03GyG8VkwYg"
                alt="Macro jewelry photography of an exquisite platinum diamond necklace on draped silky purple lavender velvet"
                className="w-full h-full object-cover transform duration-[2s] hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Soft decorative blur */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section id="new-arrivals" className="py-24 bg-surface-bright">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="flex justify-between items-end mb-16">
            <div className="text-left">
              <h2 className="font-display text-3xl md:text-4xl text-primary font-medium mb-3">
                New Arrivals
              </h2>
              <p className="font-sans text-xs md:text-sm text-on-surface-variant">
                The latest expressions of our celestial craft.
              </p>
            </div>
            <button
              onClick={() => {
                const element = document.getElementById("collections-grid");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="font-sans text-[10px] font-bold text-primary uppercase border-b border-primary/30 pb-0.5 hover:border-primary transition-all tracking-widest"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-11 pb-12">
            {NEW_ARRIVALS.map((product, idx) => {
              const isLiked = favorites.includes(product.id);
              return (
                <div
                  key={product.id}
                  className="group cursor-pointer text-center space-y-4 transition-transform duration-500 hover:-translate-y-1.5"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="relative aspect-[3/4] bg-surface-container-low rounded-sm overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />

                    {/* Quick heart wishlist action button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(product);
                      }}
                      className="absolute top-4 right-4 p-2.5 rounded-full bg-white/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm text-primary hover:scale-110 active:scale-95"
                      aria-label="Toggle wishlist item"
                    >
                      <span
                        className={`material-symbols-outlined text-sm align-middle`}
                        style={{ fontVariationSettings: isLiked ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        favorite
                      </span>
                    </button>

                    {product.badge && (
                      <div className="absolute bottom-4 left-4">
                        <span className="px-3 py-1 bg-primary text-white text-[9px] font-bold uppercase tracking-widest rounded-full">
                          {product.badge}
                        </span>
                      </div>
                    )}

                    {/* Custom luxury ambient overlay */}
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>

                  <div>
                    <h3 className="font-display text-lg text-on-surface font-medium capitalize">
                      {product.title}
                    </h3>
                    <p className="font-sans text-xs text-on-surface-variant mt-1">
                      ${product.price.toLocaleString("en-US", { minimumFractionDigits: 0 })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curated Collections Section */}
      <section id="collections-grid" className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="text-center mb-16 space-y-3">
            <h2 className="font-display text-3xl md:text-4xl text-primary font-medium">
              Curated Collections
            </h2>
            <p className="font-sans text-xs md:text-sm text-on-surface-variant max-w-lg mx-auto leading-relaxed">
              Explore our themed universes, where every hand-cut piece tells a story of celestial beauty and earthly elegance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-6 h-auto md:h-[750px]">
            {BENTO_COLLECTIONS.map((bento, idx) => (
              <div
                key={bento.id}
                id={bento.id}
                className={`${bento.span} relative overflow-hidden rounded-sm group cursor-pointer aspect-square md:aspect-auto min-h-[300px]`}
                onClick={() => {
                  // Simulate browsing subcollection by showing details
                  setSelectedProduct({
                    id: bento.id,
                    title: bento.title,
                    subtitle: "Curated Themed Selection",
                    price: idx === 0 ? 11200 : idx === 1 ? 2450 : 8500,
                    image: bento.image,
                    details: bento.subtitle
                  });
                }}
              >
                <img
                  src={bento.image}
                  alt={bento.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.8s] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual shade gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity duration-500 group-hover:from-black/85" />
                
                {idx === 0 ? (
                  // Large bento text on bottom left
                  <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 text-white text-left max-w-sm space-y-3">
                    <h3 className="font-display text-2xl md:text-4xl font-medium tracking-tight">
                      {bento.title}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-white/85 leading-relaxed">
                      {bento.subtitle}
                    </p>
                    <button className="inline-block mt-2 px-6 py-2.5 border border-white text-white hover:bg-white hover:text-black font-sans text-[9px] font-bold uppercase tracking-widest transition-all">
                      {bento.btnText}
                    </button>
                  </div>
                ) : (
                  // Small bento center text
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                    <h3 className="font-display text-xl md:text-2xl font-medium leading-tight mb-3">
                      {bento.title}
                    </h3>
                    <button className="font-sans text-[9px] font-bold text-white uppercase border-b border-white pb-1 hover:opacity-80 tracking-widest transition-opacity">
                      {bento.btnText}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy / Quote Big Section */}
      <section id="philosophy-section" className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute -right-20 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none select-none">
          <span className="font-display text-[15rem] lg:text-[23rem] leading-none tracking-widest">
            IYRA
          </span>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          <span className="material-symbols-outlined text-4xl lg:text-5xl animate-pulse text-white/90">
            auto_awesome
          </span>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl italic font-light leading-snug tracking-tight text-white/95">
            "Jewelry is the punctuation mark of personality, a celestial echo of the self."
          </h2>
          <p className="font-sans text-[10px] sm:text-xs font-bold uppercase tracking-[0.35em] text-white/80">
            The Philosophy of Iyra
          </p>
        </div>
      </section>

      {/* Details Dialog Drawer modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.5, cubicBezier: [0.16, 1, 0.3, 1] }}
              className="relative max-w-4xl w-full bg-surface-bright rounded-sm overflow-hidden whisper-shadow grid grid-cols-1 md:grid-cols-2 z-10"
            >
              {/* Image side */}
              <div className="relative aspect-square md:aspect-auto md:h-full min-h-[300px]">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Text detail side */}
              <div className="p-8 md:p-12 flex flex-col justify-between text-left space-y-6">
                <div className="space-y-4">
                  {/* Close button */}
                  <div className="flex justify-end md:absolute md:top-6 md:right-6">
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="p-1 rounded-full text-outline-variant hover:text-black hover:bg-neutral-100 transition-colors"
                      aria-label="Close detail modal"
                    >
                      <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                  </div>

                  <span className="inline-block px-3 py-1 bg-surface-container font-sans text-[9px] font-bold uppercase tracking-wider text-primary">
                    Private Jewelry Vault
                  </span>
                  
                  <h3 className="font-display text-2xl md:text-3xl font-medium text-primary leading-tight">
                    {selectedProduct.title}
                  </h3>
                  
                  <p className="font-sans text-[10px] uppercase tracking-widest text-[#4d4635] font-medium border-b border-outline-variant/30 pb-3">
                    {selectedProduct.subtitle}
                  </p>
                  
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                    {selectedProduct.details || "Crafted with the highest level of precise hand-cut diamond calibrations, representing timeless high-fashion luxury curated under strict certified safety guides."}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex justify-between items-baseline border-t border-outline-variant/20 pt-4">
                    <span className="font-sans text-xs text-outline uppercase tracking-wider">Estimated Value</span>
                    <span className="font-display text-2xl text-primary font-medium">
                      ${selectedProduct.price.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                  <div className="flex gap-4">
                    <button
                      onClick={() => {
                        onAddToCart(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      className="flex-grow bg-primary text-white font-sans text-[10px] font-bold uppercase tracking-widest py-4 hover:bg-black transition-colors"
                    >
                      Add To Selection
                    </button>
                    <button
                      onClick={() => {
                        onToggleFavorite(selectedProduct);
                      }}
                      className="px-4 border border-outline text-primary hover:bg-surface-variant transition-colors flex items-center justify-center"
                      aria-label="Add to Wishlist"
                    >
                      <span
                        className="material-symbols-outlined text-lg"
                        style={{ fontVariationSettings: favorites.includes(selectedProduct.id) ? "'FILL' 1" : "'FILL' 0" }}
                      >
                        favorite
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
