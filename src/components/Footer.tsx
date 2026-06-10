/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { ViewMode } from "../types";

interface FooterProps {
  setView: (view: ViewMode) => void;
  onSubscribeNewsletter: (email: string) => void;
}

export default function Footer({ setView, onSubscribeNewsletter }: FooterProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onSubscribeNewsletter(email);
      setEmail("");
    }
  };

  return (
    <footer className="w-full py-20 bg-surface-container-low border-t border-outline-variant/30 text-xs text-on-surface">
      <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand/Philosophy */}
        <div className="space-y-6">
          <button
            onClick={() => {
              setView("home");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-display text-4xl text-primary tracking-[0.2em] uppercase text-left focus:outline-none"
          >
            Iyra
          </button>
          <p className="text-on-surface-variant font-sans leading-relaxed text-sm pr-4">
            Redefining luxury through the lens of ethereal design, cosmic inspirations, and sustainable craftsmanship.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
              aria-label="Share Iyra"
            >
              <span className="material-symbols-outlined text-sm">share</span>
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-300"
              aria-label="Location"
            >
              <span className="material-symbols-outlined text-sm">public</span>
            </a>
          </div>
        </div>

        {/* Shop Category Links */}
        <div>
          <h4 className="font-sans font-bold text-primary mb-6 uppercase tracking-widest text-xs">
            Collections
          </h4>
          <ul className="space-y-3 font-sans text-on-surface-variant text-sm">
            <li>
              <button
                onClick={() => {
                  setView("home");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="hover:text-primary transition-all duration-300"
              >
                All Collections
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setView("home");
                  setTimeout(() => {
                    document.getElementById("collections-grid")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="hover:text-primary transition-all duration-300"
              >
                High Jewelry
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setView("home");
                  setTimeout(() => {
                    document.getElementById("eternal-union")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="hover:text-primary transition-all duration-300"
              >
                Bespoke Bridal
              </button>
            </li>
            <li>
              <button
                onClick={() => {
                  setView("home");
                  setTimeout(() => {
                    document.getElementById("new-arrivals")?.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                className="hover:text-primary transition-all duration-300"
              >
                New Arrivals
              </button>
            </li>
          </ul>
        </div>

        {/* Brand Experience */}
        <div>
          <h4 className="font-sans font-bold text-primary mb-6 uppercase tracking-widest text-xs">
            Experience
          </h4>
          <ul className="space-y-3 font-sans text-on-surface-variant text-sm">
            <li>
              <a href="#" className="hover:text-primary transition-all duration-300">
                Jewelry Care
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-all duration-300">
                Sustainability
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-all duration-300">
                Virtual Boutique
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-primary transition-all duration-300">
                The Iyra Story
              </a>
            </li>
          </ul>
        </div>

        {/* Contact info and Newsletter signup */}
        <div>
          <h4 className="font-sans font-bold text-primary mb-6 uppercase tracking-widest text-xs">
            Join the World of Iyra
          </h4>
          <p className="text-on-surface-variant font-sans leading-relaxed text-sm mb-4">
            Receive early access to collections and private event invitations.
          </p>
          <form onSubmit={handleSubmit} className="relative pb-2 mb-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full bg-transparent border-b border-outline-variant py-2 pr-10 text-on-surface placeholder:text-outline/70 focus:outline-none focus:border-primary transition-colors text-sm font-sans"
              required
            />
            <button
              type="submit"
              className="absolute right-0 bottom-2 text-primary hover:opacity-70 transition-opacity"
              aria-label="Subscribe"
            >
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </form>

          <h4 className="font-sans font-bold text-primary mb-2 uppercase tracking-widest text-[10px]">
            Private Concierge
          </h4>
          <div className="flex gap-4 pt-1 text-primary">
            <button className="hover:scale-115 transition-transform" title="Live Boutique Chat">
              <span className="material-symbols-outlined text-lg">chat_bubble</span>
            </button>
            <button className="hover:scale-115 transition-transform" title="Secure Email Request">
              <span className="material-symbols-outlined text-lg">mail</span>
            </button>
            <button className="hover:scale-115 transition-transform" title="Direct Phone Vault">
              <span className="material-symbols-outlined text-lg">call</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-16 mt-16 pt-8 border-t border-outline-variant/10 text-center md:text-left">
        <p className="text-on-surface-variant opacity-60 font-sans tracking-[0.2em] uppercase text-[10px]">
          © 2026 Iyra Ethereal Luxury. All Rights Reserved. GIA Certified Boutique.
        </p>
      </div>
    </footer>
  );
}
