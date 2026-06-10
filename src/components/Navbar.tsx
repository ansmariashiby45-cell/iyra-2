/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ViewMode, UserSession, CartItem } from "../types";
import { useEffect, useState } from "react";

interface NavbarProps {
  currentView: ViewMode;
  setView: (view: ViewMode) => void;
  cart: CartItem[];
  user: UserSession;
  onLogout: () => void;
  favoritesCount: number;
  onShowFavorites: () => void;
}

export default function Navbar({
  currentView,
  setView,
  cart,
  user,
  onLogout,
  favoritesCount,
  onShowFavorites,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-surface-bright/90 backdrop-blur-md py-3 shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
          : "bg-surface-bright/40 backdrop-blur-sm py-5"
      } border-b border-outline-variant/10`}
    >
      <div className="flex justify-between items-center px-4 md:px-16 max-w-7xl mx-auto h-16">
        {/* Brand Logo */}
        <button
          onClick={() => setView("home")}
          className="font-display text-3xl md:text-4xl text-primary tracking-[0.25em] uppercase cursor-pointer hover:opacity-80 transition-opacity focus:outline-none"
        >
          Iyra
        </button>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 font-sans text-xs uppercase tracking-[0.15em] font-medium">
          <button
            onClick={() => {
              setView("home");
              setTimeout(() => {
                const element = document.getElementById("new-arrivals");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className={`transition-colors duration-300 pb-1 border-b ${
              currentView === "home"
                ? "text-primary border-primary"
                : "text-on-surface-variant hover:text-primary border-transparent"
            }`}
          >
            Collections
          </button>
          <button
            onClick={() => {
              setView("home");
              setTimeout(() => {
                const element = document.getElementById("collections-grid");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            High Jewelry
          </button>
          <button
            onClick={() => {
              setView("home");
              setTimeout(() => {
                const element = document.getElementById("eternal-union");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            Engagement
          </button>
          <button
            onClick={() => {
              setView("home");
              setTimeout(() => {
                const element = document.getElementById("golden-hour");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            Gifts
          </button>
          <button
            onClick={() => {
              setView("home");
              setTimeout(() => {
                const element = document.getElementById("philosophy-section");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="text-on-surface-variant hover:text-primary transition-colors duration-300"
          >
            About Us
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4 md:gap-6 text-primary">
          {/* Wishlist Icon */}
          <button
            onClick={onShowFavorites}
            className="hover:opacity-75 transition-opacity relative p-1 focus:outline-none"
            aria-label="Wishlist"
          >
            <span className="material-symbols-outlined text-2xl">favorite</span>
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold font-sans">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Shopping Bag Icon with Active Counter Grid */}
          <button
            onClick={() => setView("checkout")}
            className="hover:opacity-75 transition-opacity relative p-1 focus:outline-none"
            aria-label="Checkout cart"
          >
            <span className="material-symbols-outlined text-2xl">shopping_bag</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold font-sans">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Profile Vault Profile Icon */}
          {user.loggedIn ? (
            <div className="flex items-center gap-2">
              <span className="hidden lg:inline font-sans text-[10px] uppercase tracking-wider text-outline">
                {user.fullName || "Member"}
              </span>
              <button
                onClick={onLogout}
                className="hover:opacity-75 transition-opacity py-1 px-2 border border-outline-variant rounded-sm text-xs font-sans uppercase tracking-wider"
                title="Log Out of Vault"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => setView("auth")}
              className={`hover:opacity-75 transition-opacity p-1 focus:outline-none ${
                currentView === "auth" ? "border-b border-primary" : ""
              }`}
              aria-label="Account details"
            >
              <span className="material-symbols-outlined text-2xl">person</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
