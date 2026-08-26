import React from "react";
import { Bell, Zap, Layers, Package, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNotifications } from "../context/NotificationContext.jsx";

export default function NotificationToast() {
  const { activeToast, setActiveToast } = useNotifications();

  return (
    <div className="fixed bottom-5 right-5 z-50 pointer-events-none max-w-sm w-full">
      <AnimatePresence>
        {activeToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="pointer-events-auto bg-stone-900 text-white rounded-2xl p-4 shadow-2xl border border-stone-700 flex gap-3 items-start"
          >
            <div className="mt-0.5">
              {activeToast.type === "LOW_STOCK" ? (
                <div className="w-8 h-8 rounded-xl bg-red-500/20 text-red-400 border border-red-500/40 flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
              ) : activeToast.type === "FLASH_DEAL" ? (
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center">
                  <Package className="w-4 h-4" />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-white leading-snug">
                {activeToast.title}
              </h4>
              <p className="text-xs text-stone-300 mt-0.5 leading-relaxed">
                {activeToast.message}
              </p>
            </div>

            <button
              onClick={() => setActiveToast(null)}
              className="text-stone-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
