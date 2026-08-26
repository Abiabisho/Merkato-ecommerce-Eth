import React, { useState } from "react";
import { X, Coins, Sparkles, CheckCircle2, Gift, Zap, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function CoinsModal({ isOpen, onClose }) {
  const [coinsBalance, setCoinsBalance] = useState(1250);
  const [hasCheckedIn, setHasCheckedIn] = useState(false);

  if (!isOpen) return null;

  const handleCheckIn = () => {
    if (!hasCheckedIn) {
      setCoinsBalance((prev) => prev + 70);
      setHasCheckedIn(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 p-6 text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-black/20 text-white hover:bg-black/30 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2 backdrop-blur-md shadow-inner">
            <Coins className="w-8 h-8 text-yellow-100" />
          </div>

          <h3 className="text-xl font-black">AliExpress Coins Center</h3>
          <p className="text-xs text-yellow-100 mt-0.5">
            Use coins at checkout for extra 2% to 5% off!
          </p>

          <div className="mt-4 inline-block bg-white text-neutral-900 px-4 py-2 rounded-2xl font-black text-2xl shadow-md">
            {coinsBalance.toLocaleString()} <span className="text-sm font-bold text-amber-600">Coins</span>
          </div>
        </div>

        {/* Daily Check-in */}
        <div className="p-6 space-y-4 text-xs">
          <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200/80 flex items-center justify-between">
            <div>
              <div className="font-bold text-sm text-neutral-900 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Daily Check-in Bonus</span>
              </div>
              <p className="text-neutral-600 text-[11px] mt-0.5">
                Claim +70 coins today! (Streak: 4 Days)
              </p>
            </div>

            <button
              onClick={handleCheckIn}
              disabled={hasCheckedIn}
              className={`px-4 py-2 rounded-full font-bold text-xs shadow-xs transition-all ${
                hasCheckedIn
                  ? "bg-emerald-600 text-white cursor-default"
                  : "bg-[#ff1e46] hover:bg-[#e01438] text-white active:scale-95"
              }`}
            >
              {hasCheckedIn ? "✓ Collected" : "Collect +70"}
            </button>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-neutral-900 text-xs">Coin Privileges</h4>
            <div className="divide-y divide-neutral-100 border border-neutral-100 rounded-xl overflow-hidden">
              <div className="p-3 flex items-center justify-between bg-neutral-50/50">
                <span className="text-neutral-700">100 Coins Value</span>
                <span className="font-bold text-neutral-900">ETB 10.00 Discount</span>
              </div>
              <div className="p-3 flex items-center justify-between bg-neutral-50/50">
                <span className="text-neutral-700">Max Discount per Order</span>
                <span className="font-bold text-neutral-900">Up to 5% Total Bill</span>
              </div>
              <div className="p-3 flex items-center justify-between bg-neutral-50/50">
                <span className="text-neutral-700">Exchange for Vouchers</span>
                <span className="font-bold text-amber-600">ETB 150 Off Coupon (500 Coins)</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full py-2.5 bg-black text-white rounded-full font-bold hover:bg-neutral-800 transition-colors"
          >
            Start Shopping & Redeem
          </button>
        </div>
      </motion.div>
    </div>
  );
}
