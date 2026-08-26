import React, { useState, useEffect } from "react";
import { Zap, Clock, Sparkles, Flame, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function FlashDealsBanner({ flashProducts, onSelectFlashDeal }) {
  // 8-hour countdown timer
  const [timeLeft, setTimeLeft] = useState({
    hours: 7,
    minutes: 48,
    seconds: 20
  });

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

  if (!flashProducts || flashProducts.length === 0) return null;

  return (
    <div className="bg-gradient-to-r from-amber-900 via-stone-900 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden my-6 border border-amber-800/40">
      {/* Subtle Background Amharic Glyph Pattern */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-5 pointer-events-none flex items-center justify-center font-serif text-9xl font-black select-none">
        መርካቶ
      </div>

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/90 text-white text-xs font-black tracking-wider uppercase shadow-xs">
              <Flame className="w-3.5 h-3.5 animate-bounce" />
              Merkato Daily Flash Deals
            </span>
            <span className="text-amber-400 text-xs font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Direct from Artisans & Importers
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-amber-50">
            Specialty Ethiopian Yirgacheffe, Berbere & Habesha Attire
          </h2>

          <p className="text-xs sm:text-sm text-stone-300">
            Direct stall prices with guaranteed warehouse verification. Limited to 2–3 units per customer to ensure fair community distribution.
          </p>

          {/* Countdown Clock Units */}
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs text-amber-300 font-semibold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Deals Reset In:
            </span>
            <div className="flex items-center gap-1.5 font-mono font-bold text-sm">
              <div className="px-2.5 py-1 rounded-lg bg-black/50 border border-amber-500/30 text-amber-400">
                {String(timeLeft.hours).padStart(2, "0")}h
              </div>
              <span className="text-amber-500 font-bold">:</span>
              <div className="px-2.5 py-1 rounded-lg bg-black/50 border border-amber-500/30 text-amber-400">
                {String(timeLeft.minutes).padStart(2, "0")}m
              </div>
              <span className="text-amber-500 font-bold">:</span>
              <div className="px-2.5 py-1 rounded-lg bg-black/50 border border-amber-500/30 text-amber-400">
                {String(timeLeft.seconds).padStart(2, "0")}s
              </div>
            </div>
          </div>
        </div>

        {/* Featured Mini Carousel in Banner */}
        <div className="flex gap-3 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0 no-scrollbar">
          {flashProducts.slice(0, 3).map((item) => (
            <motion.div
              whileHover={{ y: -4, scale: 1.02 }}
              key={item.id}
              onClick={() => onSelectFlashDeal && onSelectFlashDeal(item)}
              className="w-48 sm:w-52 p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 hover:border-amber-400/60 cursor-pointer flex-shrink-0 transition-all"
            >
              <div className="relative rounded-xl overflow-hidden mb-2.5">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-28 object-cover"
                />
                <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs">
                  Save {Math.round(((item.basePrice - item.salePrice) / item.basePrice) * 100)}%
                </span>
                <span className="absolute bottom-2 right-2 bg-black/70 text-amber-300 text-[10px] font-bold px-1.5 py-0.5 rounded">
                  {item.storeDistrict}
                </span>
              </div>

              <h4 className="text-xs font-bold text-white line-clamp-1">
                {item.title}
              </h4>
              <div className="flex items-baseline justify-between mt-1.5">
                <span className="text-sm font-black text-amber-400">
                  ETB {item.salePrice.toLocaleString()}
                </span>
                <span className="text-[10px] text-stone-400 line-through">
                  ETB {item.basePrice.toLocaleString()}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
