import React, { useState } from "react";
import {
  X,
  Star,
  Warehouse,
  MapPin,
  Flame,
  ShieldCheck,
  Truck,
  Plus,
  Minus,
  ShoppingCart,
  Check,
  Sparkles,
  AlertCircle,
  Coins,
  Heart,
  Zap,
  CreditCard
} from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onDirectBuy,
  isWishlisted = false,
  onToggleWishlist
}) {
  const { addToCart, setIsDrawerOpen } = useCart();
  const [quantity, setQuantity] = useState(product?.minOrderLimit || 1);
  const [added, setAdded] = useState(false);

  if (!isOpen || !product) return null;

  const currentPrice = Number(product.salePrice || product.basePrice);
  const isDiscounted = product.salePrice && product.basePrice > product.salePrice;
  const discountPercent = isDiscounted
    ? Math.round(((product.basePrice - product.salePrice) / product.basePrice) * 100)
    : 0;

  const handleAddToCart = () => {
    const success = addToCart(product, quantity);
    if (success) {
      setAdded(true);
      setTimeout(() => {
        setAdded(false);
      }, 1500);
    }
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    onClose();
    if (onDirectBuy) {
      onDirectBuy();
    } else {
      setIsDrawerOpen(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
      >
        {/* Product Image Panel */}
        <div className="md:w-1/2 relative bg-neutral-100 min-h-[300px] md:min-h-full flex items-center justify-center">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover max-h-[460px]"
          />

          {/* SuperDeal Badge */}
          {product.isFlashDeal && (
            <span className="absolute top-4 left-4 bg-[#ff1e46] text-white text-xs font-black px-3 py-1 rounded-md shadow-md flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 fill-white" />
              SuperDeal -{discountPercent}%
            </span>
          )}

          {/* Wishlist Button */}
          <button
            onClick={() => onToggleWishlist?.(product.id)}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-neutral-700 hover:text-red-600 shadow-md transition-all"
            title="Add to Wishlist"
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-600 text-red-600" : ""}`} />
          </button>

          {/* Origin district stall badge */}
          <span className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            {product.storeDistrict || "Addis Merkato"} • Stall #{product.storeStall || "SB-402"}
          </span>
        </div>

        {/* Product Details Panel */}
        <div className="md:w-1/2 p-5 sm:p-7 flex flex-col justify-between overflow-y-auto space-y-4">
          <div className="space-y-3.5">
            {/* Header & Close Button */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold tracking-wider uppercase text-neutral-400">
                  {product.category || "General Marketplace"}
                </span>
                <h2 className="text-base sm:text-lg font-bold text-neutral-950 leading-snug mt-0.5">
                  {product.title}
                </h2>
                {product.titleAmharic && (
                  <p className="text-xs text-neutral-500 font-medium mt-0.5">
                    {product.titleAmharic}
                  </p>
                )}
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-full text-neutral-400 hover:text-black hover:bg-neutral-100 transition-colors flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Ratings & Orders */}
            <div className="flex items-center gap-3 text-xs pb-2 border-b border-neutral-100">
              <div className="flex items-center gap-1 font-bold text-neutral-900">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span>5.0</span>
              </div>
              <span className="text-neutral-300">•</span>
              <span className="text-neutral-600 font-medium">
                {product.reviewCount || 490}+ Reviews
              </span>
              <span className="text-neutral-300">•</span>
              <span className="text-neutral-600 font-medium">1,200+ sold</span>
            </div>

            {/* Price section (AliExpress Style) */}
            <div className="space-y-1 bg-red-50/50 p-3 rounded-2xl border border-red-100">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-black tracking-tight">
                  ETB{currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                {isDiscounted && (
                  <span className="text-xs text-neutral-400 line-through">
                    ETB{Number(product.basePrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                )}
              </div>

              {/* Savings & Coin Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {product.savingsText && (
                  <span className="text-xs font-bold text-[#ff1e46] bg-red-100/80 px-2 py-0.5 rounded-md">
                    {product.savingsText}
                  </span>
                )}
                {product.coinDiscount && (
                  <span className="text-xs font-bold text-amber-700 bg-amber-100/80 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <Coins className="w-3 h-3" />
                    {product.coinDiscount}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-neutral-600 leading-relaxed">
              {product.description}
            </p>

            {/* Delivery & Protection Guarantees */}
            <div className="space-y-2 text-xs bg-neutral-50 p-3 rounded-xl border border-neutral-200/80">
              <div className="flex items-center gap-2 text-neutral-800 font-medium">
                <Truck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Express Delivery across Addis Ababa (1-3 Hours)</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-800 font-medium">
                <ShieldCheck className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>AliExpress Merkato Buyer Protection: Refund if item not received</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-800 font-medium">
                <CreditCard className="w-4 h-4 text-purple-600 flex-shrink-0" />
                <span>Instant Telebirr & CBE Birr Checkout Available</span>
              </div>
            </div>
          </div>

          {/* Bottom Action Section: Quantity, Buy Now, Add to Cart */}
          <div className="pt-3 border-t border-neutral-200 space-y-2.5">
            {/* Quantity Selector */}
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-neutral-800">Quantity:</span>
              <div className="flex items-center border border-neutral-300 rounded-full bg-neutral-50 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(product.minOrderLimit || 1, quantity - 1))}
                  className="p-1.5 px-3 text-neutral-600 hover:bg-neutral-200 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-xs font-bold text-neutral-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(product.maxOrderLimit || 10, quantity + 1))}
                  className="p-1.5 px-3 text-neutral-600 hover:bg-neutral-200 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Buttons: Buy Now + Add to Cart */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`py-3 px-3 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs ${
                  added
                    ? "bg-emerald-600 text-white"
                    : "bg-[#ffe8ec] hover:bg-[#ffd1d9] text-[#ff1e46] active:scale-95"
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="py-3 px-3 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 bg-[#ff1e46] hover:bg-[#e01438] text-white active:scale-95 shadow-md transition-all"
              >
                <span>Buy Now</span>
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
