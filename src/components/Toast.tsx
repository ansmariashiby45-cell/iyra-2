/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";

interface ToastProps {
  message: string;
  type?: "success" | "info" | "error";
  onClose: () => void;
}

export default function Toast({ message, type = "success", onClose }: ToastProps) {
  const bgClass =
    type === "success"
      ? "bg-primary text-white"
      : type === "error"
      ? "bg-red-800 text-white"
      : "bg-secondary text-white";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.4, cubicBezier: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto flex items-center gap-3 px-5 py-4 rounded-lg shadow-xl ${bgClass} border border-outline-variant/20`}
      >
        <span className="material-symbols-outlined text-xl">
          {type === "success" ? "verified" : type === "error" ? "error" : "info"}
        </span>
        <span className="font-sans text-xs uppercase tracking-wider font-medium">
          {message}
        </span>
        <button
          onClick={onClose}
          className="ml-auto hover:opacity-70 transition-opacity p-0.5"
          aria-label="Close alert"
        >
          <span className="material-symbols-outlined text-sm">close</span>
        </button>
      </motion.div>
    </div>
  );
}
