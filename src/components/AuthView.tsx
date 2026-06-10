/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import { UserSession } from "../types";

interface AuthViewProps {
  onLogin: (session: UserSession) => void;
  onTriggerToast: (msg: string, type: "success" | "error" | "info") => void;
}

export default function AuthView({ onLogin, onTriggerToast }: AuthViewProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  
  // Login input values
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");

  // Register input values
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!loginEmail) {
      onTriggerToast("Email Address is required", "error");
      return;
    }
    if (!loginPass) {
      onTriggerToast("Password is required", "error");
      return;
    }

    // Extract mock name from email address
    const nameMatch = loginEmail.split("@")[0];
    const formalName = nameMatch.charAt(0).toUpperCase() + nameMatch.slice(1);

    onLogin({
      loggedIn: true,
      email: loginEmail,
      fullName: formalName || "Member",
    });
    onTriggerToast(`Welcome back to your private secure vault, ${formalName}!`, "success");
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPass) {
      onTriggerToast("Please fill in all registration fields.", "error");
      return;
    }
    if (!agreedTerms) {
      onTriggerToast("You must accept the Terms and Privacy Policy to register.", "error");
      return;
    }

    onLogin({
      loggedIn: true,
      email: regEmail,
      fullName: regName,
    });
    onTriggerToast(`Welcome to the Iyra private circle, ${regName}!`, "success");
  };

  const handleSocialClick = (platform: "Google" | "Apple") => {
    onLogin({
      loggedIn: true,
      email: `${platform.toLowerCase()}User@ethereal.com`,
      fullName: `${platform} Member`,
    });
    onTriggerToast(`Connected securely via ${platform}!`, "success");
  };

  return (
    <div className="pt-32 pb-24 max-w-6xl mx-auto px-6 md:px-16 flex items-center justify-center relative">
      {/* Dynamic atmospheric ambient circles */}
      <div className="absolute top-0 right-10 w-96 h-96 bg-secondary-container/40 rounded-full blur-[100px] pointer-events-none opacity-40" />
      <div className="absolute bottom-0 left-10 w-[450px] h-[450px] bg-primary-fixed-dim/20 rounded-full blur-[100px] pointer-events-none opacity-40" />

      {/* Main split double-column box */}
      <div className="w-full relative z-10 grid grid-cols-1 md:grid-cols-2 bg-surface-container-lowest rounded-sm overflow-hidden whisper-shadow border border-outline-variant/10 animate-fade-in">
        
        {/* Left Side: Visual Luxury Backdrop Image */}
        <div className="hidden md:block relative h-full min-h-[580px] overflow-hidden">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2AbcAUFXXUEjcejRKGnWIAgtNj39spJD_fyI9y8wtSeASZA99TcSKHgclj2zLjvPw6YzgKHd_30btdPQtRw3VBgmEy-bOGVLHS8lezA9UV5w1AWz4QDpESVvs8IArW-nCJJo9jDpcZaeqofXi8a1AvA_F81V_Tw2wNw-m7VAi3d1otvPrSkO2BmO4zwotseG5mwOSVSawiTCXGzXypitpoucloq8NgoXBlRC0GU-jqu2JHjiO2vPc5fW_YPZEv8oG3xlAzR_lrQ"
            alt="Macro editorial luxury diamond necklace draping on cream and lavender purple silk sheets"
            className="absolute inset-0 w-full h-full object-cover transform duration-[3s] hover:scale-102"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/65 via-primary/10 to-transparent" />
          <div className="absolute bottom-12 left-12 right-12 text-white text-left space-y-3">
            <h1 className="font-display text-4xl tracking-[0.25em] uppercase font-medium">Iyra</h1>
            <p className="font-sans text-xs md:text-sm text-white/90 leading-relaxed max-w-sm">
              Step into a world of curated elegance and ethereal brilliance. Your private jewelry vault awaits.
            </p>
          </div>
        </div>

        {/* Right Side: Tab Forms panel */}
        <div className="p-8 md:p-14 flex flex-col justify-center bg-white text-left">
          {/* Header Tab Toggles */}
          <div className="flex gap-8 mb-10 border-b border-outline-variant/20">
            <button
              onClick={() => setActiveTab("login")}
              className={`pb-4 font-sans text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                activeTab === "login"
                  ? "text-primary border-b-2 border-primary"
                  : "text-on-surface-variant/50 hover:text-primary"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab("register")}
              className={`pb-4 font-sans text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                activeTab === "register"
                  ? "text-primary border-b-2 border-primary"
                  : "text-on-surface-variant/50 hover:text-primary"
              }`}
            >
              Register
            </button>
          </div>

          {/* Conditional Layout Rendering */}
          {activeTab === "login" ? (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="space-y-1">
                <h2 className="font-display text-2xl md:text-3xl font-medium text-primary">
                  Welcome Back
                </h2>
                <p className="text-on-surface-variant/80 font-sans text-xs">
                  Please enter your details to continue your journey.
                </p>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-6 pt-2">
                <div className="flex flex-col">
                  <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-outline mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="input-boutique py-2.5 font-sans text-sm text-on-surface"
                    required
                  />
                </div>

                <div className="flex flex-col">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-outline">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => onTriggerToast("Password reset stream sent to secure vault ledger.", "info")}
                      className="text-[9px] font-sans font-bold uppercase tracking-wider text-primary hover:opacity-75"
                    >
                      Forgot?
                    </button>
                  </div>
                  <input
                    type="password"
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="••••••••"
                    className="input-boutique py-2.5 font-sans text-sm text-on-surface"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white font-sans text-[10px] font-bold uppercase tracking-[0.2em] py-4 rounded-sm hover:bg-black transition-colors shadow-md"
                >
                  Sign In
                </button>
              </form>

              {/* Social authentication spacer line */}
              <div className="relative flex items-center py-2">
                <div className="flex-grow border-t border-outline-variant/30" />
                <span className="flex-shrink mx-4 text-[9px] font-sans font-semibold uppercase tracking-widest text-outline">
                  Or connect with
                </span>
                <div className="flex-grow border-t border-outline-variant/30" />
              </div>

              {/* Social connections */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleSocialClick("Google")}
                  className="flex items-center justify-center gap-3 py-3 border border-outline-variant/50 rounded-sm font-sans text-[10px] font-semibold uppercase tracking-wider hover:bg-neutral-55 hover:bg-surface-container-low transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Google
                </button>
                <button
                  onClick={() => handleSocialClick("Apple")}
                  className="flex items-center justify-center gap-2.5 py-3 border border-outline-variant/50 rounded-sm font-sans text-[10px] font-semibold uppercase tracking-wider hover:bg-surface-container-low transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">brand_awareness</span>
                  Apple
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="space-y-1">
                <h2 className="font-display text-2xl md:text-3xl font-medium text-primary">
                  Create Account
                </h2>
                <p className="text-on-surface-variant/80 font-sans text-xs">
                  Join the Iyra inner circle for private vault reservations.
                </p>
              </div>

              <form onSubmit={handleRegisterSubmit} className="space-y-5 pt-2">
                <div className="flex flex-col">
                  <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-outline mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Evelyn Rose"
                    className="input-boutique py-2 font-sans text-sm text-on-surface"
                    required
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-outline mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="input-boutique py-2 font-sans text-sm text-on-surface"
                    required
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-[9px] font-sans font-bold uppercase tracking-widest text-outline mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    value={regPass}
                    onChange={(e) => setRegPass(e.target.value)}
                    placeholder="Minimum 8 characters"
                    minLength={8}
                    className="input-boutique py-2 font-sans text-sm text-on-surface"
                    required
                  />
                </div>

                <div className="flex items-start gap-3 py-2 text-left">
                  <input
                    type="checkbox"
                    id="terms-check"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    className="mt-1 h-3.5 w-3.5 text-primary border-outline-variant focus:ring-primary rounded-sm"
                  />
                  <label htmlFor="terms-check" className="text-[10px] text-on-surface-variant font-sans leading-relaxed">
                    I agree to the{" "}
                    <a href="#" className="underline hover:text-primary">
                      Terms of Service
                    </a>{" "}
                    and{" "}
                    <a href="#" className="underline hover:text-primary">
                      Privacy Policy
                    </a>
                    .
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white font-sans text-[10px] font-bold uppercase tracking-[0.2em] py-4 rounded-sm hover:bg-black transition-colors shadow-md"
                >
                  Create Account
                </button>
              </form>
            </div>
          )}

          <hr className="border-outline-variant/10 mt-8 mb-4" />
          <p className="text-center text-[9px] font-sans uppercase tracking-[0.15em] text-outline">
            © 2026 Iyra Ethereal Luxury
          </p>
        </div>
      </div>
    </div>
  );
}
