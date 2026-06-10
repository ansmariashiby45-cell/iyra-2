/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Product, CartItem, UserSession, ViewMode } from "./types";
import { PRODUCT_CATALOG } from "./data/products";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeView from "./components/HomeView";
import CheckoutView from "./components/CheckoutView";
import AuthView from "./components/AuthView";
import Toast from "./components/Toast";
import { motion, AnimatePresence } from "motion/react";

// Initial checkout selection items shown in the second mockup image
const CELESTIAL_PENDANT: Product = {
  id: "celestial-pendant",
  title: "Celestial Gold Pendant",
  subtitle: "18k Yellow Gold / 0.5ct Diamond",
  price: 2450,
  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCYPvXq-7CjcZKDIXIiYh8zugyWZMwzLxnzUKOrbUps1NVA6sjJzhmm50eGcxQE9FeHDOvxeQu87ACyv81bn7_gS_jXiUu5DluOhvj9b3sH3DsuEuO2Hly0AQuwk4ZDapm6SG9eAYVBCoc0xKVRJuKI7WbkXJPXT0Br6rp9IVE9oYNEZ_Cbai2TFVEF1ony5_n0v3jkm9drKu-o_AVdqLi_tH_E7XB7QAfPnMNQAhRKscSmriqIXhVx33lb590cOaiRUuiJeR75xQ",
  details: "A delicate fine jewelry piece highlighting a conflict-free central diamond calibrated on an 18k yellow gold chains stream.",
};

const ETHEREAL_EARRINGS: Product = {
  id: "ethereal-earrings",
  title: "Ethereal Stud Earrings",
  subtitle: "18k White Gold / 1.0ct TW",
  price: 3100,
  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDr_N40ycT1onDT4_6S0-yWrAzYS1f6qtIxwUmDvdaOCL9qD4Rqg9_-x1C3u-MBvKH9uApSo8ZIlTldCzsVOZK8l_Z6rHFXltjdfXmazEOzQnsvty7mF-gebcHFF2CKYnla7NsPmOFUlYbDjpRRQhlwjnfF1fYt4PGz2HKVZKtni1PoMcuPnhW4TKzb0NqQO7E8QtmEd3tpQ2o6QXcIs83h8GjHiUF4pv8AG0L5v8T1RtFdIroFiJUlCTEQGcumgcxygNjf3-FN9Q",
  details: "Capturing light at all angles, these high-clarity white gold stud earrings represent boutique certified grade brilliance.",
};

const DEFAULT_SELECTION_CART: CartItem[] = [
  { product: CELESTIAL_PENDANT, quantity: 1 },
  { product: ETHEREAL_EARRINGS, quantity: 1 },
];

export default function App() {
  const [view, setView] = useState<ViewMode>("home");
  const [cart, setCart] = useState<CartItem[]>(() => {
    // Populate with mockup's default items
    return DEFAULT_SELECTION_CART;
  });

  const [user, setUser] = useState<UserSession>({
    loggedIn: false,
  });

  // Track product IDs inside the wishlist/favorites list
  const [favorites, setFavorites] = useState<string[]>(["aurelia-pearl"]);
  
  const [showFavoritesModal, setShowFavoritesModal] = useState(false);

  // Notifications State
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error" | "info";
  } | null>(null);

  // Helper trigger for toasts
  const triggerToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Cart Handlers
  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === product.id);
      if (existing) {
        triggerToast(`Increased quantity of ${product.title} in your tray.`, "success");
        return prevCart.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      triggerToast(`Successfully added ${product.title} to your tray!`, "success");
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => {
      const filtered = prevCart.filter((item) => item.product.id !== productId);
      triggerToast("Item removed from your luxury selection.", "info");
      return filtered;
    });
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const initDefaultSelection = () => {
    setCart(DEFAULT_SELECTION_CART);
    triggerToast("Reset shopping tray to match default boutique items.", "info");
  };

  // Auth Handlers
  const handleLogin = (session: UserSession) => {
    setUser(session);
    setView("home"); // Return to landing following authorization
  };

  const handleLogout = () => {
    setUser({ loggedIn: false });
    triggerToast("Logged out from your secure private folder.", "info");
  };

  // Favorite Handlers
  const handleToggleFavorite = (product: Product) => {
    setFavorites((prev) => {
      if (prev.includes(product.id)) {
        triggerToast(`Removed ${product.title} from your wishlist.`, "info");
        return prev.filter((id) => id !== product.id);
      } else {
        triggerToast(`Added ${product.title} to your private wishlist.`, "success");
        return [...prev, product.id];
      }
    });
  };

  // Newsletter subscription simulation
  const handleSubscribeNewsletter = (email: string) => {
    triggerToast(`Exquisite tastes registered. Check your vault inbox at ${email}!`, "success");
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface font-sans selection:bg-primary-fixed selection:text-on-primary-fixed overflow-x-hidden">
      {/* Dynamic top menu navbar */}
      <Navbar
        currentView={view}
        setView={setView}
        cart={cart}
        user={user}
        onLogout={handleLogout}
        favoritesCount={favorites.length}
        onShowFavorites={() => setShowFavoritesModal(true)}
      />

      {/* Main router view */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5, cubicBezier: [0.16, 1, 0.3, 1] }}
          >
            {view === "home" && (
              <HomeView
                setView={setView}
                onAddToCart={handleAddToCart}
                onToggleFavorite={handleToggleFavorite}
                favorites={favorites}
              />
            )}
            {view === "checkout" && (
              <CheckoutView
                cart={cart}
                onRemoveItem={handleRemoveItem}
                onUpdateQuantity={handleUpdateQuantity}
                onClearCart={handleClearCart}
                onTriggerToast={triggerToast}
                onInitDefaultSelection={initDefaultSelection}
              />
            )}
            {view === "auth" && (
              <AuthView onLogin={handleLogin} onTriggerToast={triggerToast} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer layout */}
      <Footer setView={setView} onSubscribeNewsletter={handleSubscribeNewsletter} />

      {/* Dynamic active Toasts alerts system */}
      <AnimatePresence>
        {toast && (
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        )}
      </AnimatePresence>

      {/* Wishlist Favorites Interactive Sidebar Modal */}
      <AnimatePresence>
        {showFavoritesModal && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop translucent mask */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFavoritesModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs cursor-pointer"
            />

            {/* Slide-out Sidebar Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, cubicBezier: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-md bg-white h-full shadow-2xl p-8 flex flex-col justify-between text-left z-10 border-l border-outline-variant/20"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-outline-variant/30">
                  <h3 className="font-display text-2xl text-primary font-medium tracking-tight">
                    Your Wishlist
                  </h3>
                  <button
                    onClick={() => setShowFavoritesModal(false)}
                    className="p-1 text-on-surface-variant hover:text-black hover:bg-neutral-100 rounded-full"
                    aria-label="Close wishlist drawer"
                  >
                    <span className="material-symbols-outlined text-2xl">close</span>
                  </button>
                </div>

                {favorites.length === 0 ? (
                  <div className="py-20 text-center text-on-surface-variant/70 space-y-3">
                    <span className="material-symbols-outlined text-3xl">favorite_border</span>
                    <p className="font-sans text-xs">Your personal stellar wishlist is empty.</p>
                  </div>
                ) : (
                  <div className="space-y-6 overflow-y-auto max-h-[60vh] pr-2">
                    {/* Hardcoded mock items for list viewing */}
                    {favorites.map((favId) => {
                      const product = PRODUCT_CATALOG.find((p) => p.id === favId);
                      if (!product) return null;

                      return (
                        <div key={favId} className="flex gap-4 items-center">
                          <img
                            src={product.image}
                            alt={product.title}
                            className="w-16 h-16 object-cover rounded-sm border border-outline-variant/10"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-grow">
                            <h4 className="font-display text-sm text-on-surface font-medium capitalize">
                              {product.title}
                            </h4>
                            <p className="font-sans text-[11px] text-primary">
                              ${product.price.toLocaleString("en-US")}
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              handleAddToCart(product);
                              setShowFavoritesModal(false);
                            }}
                            className="px-3 py-1.5 bg-primary text-white text-[9px] uppercase font-bold tracking-wider hover:bg-black transition-colors"
                          >
                            Add
                          </button>
                          <button
                            onClick={() => {
                              setFavorites((prev) => prev.filter((id) => id !== favId));
                              triggerToast("Removed item from private wishlist", "info");
                            }}
                            className="text-on-surface-variant hover:text-red-700 text-sm font-bold pl-1"
                            title="Remove item"
                          >
                            ×
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="space-y-4 pt-1 border-t border-outline-variant/30">
                <button
                  onClick={() => {
                    // Let's add all items in wishlist to selection at once!
                    favorites.forEach((favId) => {
                      const product = PRODUCT_CATALOG.find((p) => p.id === favId);
                      if (!product) return;
                      setCart((prev) => {
                        const existing = prev.find((item) => item.product.id === favId);
                        if (!existing) {
                          return [...prev, { product, quantity: 1 }];
                        }
                        return prev;
                      });
                    });
                    setShowFavoritesModal(false);
                    triggerToast("Added all wishlist items to Selection Tray!", "success");
                  }}
                  disabled={favorites.length === 0}
                  className="w-full py-4 bg-primary text-white font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-black transition-colors disabled:opacity-40"
                >
                  Move All To Active Tray
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
