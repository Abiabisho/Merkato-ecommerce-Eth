import React, { useState, useEffect } from "react";
import { Zap, Clock, Sparkles, Flame, Gift, ArrowRight, Coins, Ticket } from "lucide-react";
import { motion } from "motion/react";

export default function FlashDealsBanner({ flashProducts, onSelectFlashDeal, onClaimCoupon }) {
  // Countdown timer for SuperDeals
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 15
  });
  const [couponClaimed, setCouponClaimed] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 8, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClaim = () => {
    setCouponClaimed(true);
    if (onClaimCoupon) onClaimCoupon();
  };

  return (
    <div className="relative rounded-2xl overflow-hidden shadow-lg my-4 bg-gradient-to-r from-[#ff1e46] via-[#ff2a55] to-[#ff4770] text-white">
      {/* Decorative background confetti & geometric shapes */}
      <div className="absolute top-0 right-0 bottom-0 left-0 opacity-15 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="relative z-10 p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Left Headline: "Better choices, better prices" (exact from photo) */}
        <div className="space-y-3 max-w-xl text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span>AliExpress SuperDeals & Welcome Offers</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white font-sans drop-shadow-sm">
            Better choices, better prices
          </h1>

          <p className="text-sm sm:text-base text-white/90 font-medium">
            Shop trending products with direct Ethiopian Birr (ETB) pricing, 15% VAT included, and fast express delivery.
          </p>

          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
            {/* SuperDeals Countdown */}
            <div className="flex items-center gap-2 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold">
              <Clock className="w-4 h-4 text-yellow-300 animate-spin" style={{ animationDuration: "12s" }} />
              <span>Ends in:</span>
              <span className="font-mono bg-white text-red-600 px-1.5 py-0.5 rounded font-black">
                {String(timeLeft.hours).padStart(2, "0")}
              </span>
              <span>:</span>
              <span className="font-mono bg-white text-red-600 px-1.5 py-0.5 rounded font-black">
                {String(timeLeft.minutes).padStart(2, "0")}
              </span>
              <span>:</span>
              <span className="font-mono bg-white text-red-600 px-1.5 py-0.5 rounded font-black">
                {String(timeLeft.seconds).padStart(2, "0")}
              </span>
            </div>

            {/* Coupon Claim Button */}
            <button
              onClick={handleClaim}
              disabled={couponClaimed}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold shadow-md transition-all ${
                couponClaimed
                  ? "bg-emerald-600 text-white cursor-default"
                  : "bg-yellow-400 hover:bg-yellow-300 text-neutral-900 active:scale-95"
              }`}
            >
              <Ticket className="w-3.5 h-3.5" />
              <span>{couponClaimed ? "✓ ETB 150 Coupon Claimed" : "Claim ETB 150 Welcome Coupon"}</span>
            </button>
          </div>
        </div>

        {/* Right Preview Flash Deals Carousel (from screenshot) */}
        {flashProducts && flashProducts.length > 0 && (
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar w-full lg:w-auto pb-2 lg:pb-0">
            {flashProducts.slice(0, 3).map((item) => (
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                key={item.id}
                onClick={() => onSelectFlashDeal && onSelectFlashDeal(item)}
                className="w-40 sm:w-44 bg-white rounded-xl p-2.5 text-neutral-900 shadow-md cursor-pointer flex-shrink-0 transition-all border border-white/40 group"
              >
                <div className="relative aspect-square rounded-lg overflow-hidden mb-2 bg-neutral-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-1.5 left-1.5 bg-[#ff1e46] text-white text-[10px] font-black px-1.5 py-0.5 rounded">
                    Save {Math.round(((item.basePrice - item.salePrice) / item.basePrice) * 100)}%
                  </span>
                </div>

                <p className="text-[11px] font-semibold line-clamp-1 text-neutral-800 group-hover:text-[#ff1e46] transition-colors">
                  {item.title}
                </p>

                <div className="mt-1 flex items-baseline gap-1">
                  <span className="text-xs font-black text-black">
                    ETB{Number(item.salePrice || item.basePrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>

                {item.savingsText && (
                  <p className="text-[10px] font-bold text-[#ff1e46] truncate mt-0.5">
                    {item.savingsText}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
