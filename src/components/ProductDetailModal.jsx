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
  ShoppingBag,
  Check,
  Sparkles,
  AlertCircle
} from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetailModal({ product, isOpen, onClose }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(product?.minOrderLimit || 1);
  const [selectedWarehouseId, setSelectedWarehouseId] = useState(
    product?.inventories?.[0]?.warehouseId || null
  );
  const [added, setAdded] = useState(false);

  if (!isOpen || !product) return null;

  const isDiscounted = product.isFlashDeal && product.salePrice;
  const currentPrice = isDiscounted ? product.salePrice : product.basePrice;
  const discountPercent = isDiscounted
    ? Math.round(((product.basePrice - product.salePrice) / product.basePrice) * 100)
    : 0;

  const handleAddToCart = () => {
    const success = addToCart(product, quantity, selectedWarehouseId);
    if (success) {
      setAdded(true);
      setTimeout(() => {
        setAdded(false);
        onClose();
      }, 1200);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
      >
        {/* Product Image Panel */}
        <div className="md:w-1/2 relative bg-stone-100 min-h-[280px] md:min-h-full">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover"
          />

          {isDiscounted && (
            <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-black px-3 py-1 rounded-lg shadow-md flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" />
              Flash Deal: Save {discountPercent}%
            </span>
          )}

          <span className="absolute bottom-4 left-4 bg-stone-900/85 backdrop-blur-md text-amber-300 text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            {product.storeDistrict}
          </span>
        </div>

        {/* Product Details Panel */}
        <div className="md:w-1/2 p-6 sm:p-7 flex flex-col justify-between overflow-y-auto space-y-5">
          <div className="space-y-4">
            {/* Header & Close */}
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                  {product.category}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-stone-900 font-serif leading-snug mt-1">
                  {product.title}
                </h2>
                {product.titleAmharic && (
                  <p className="text-xs text-stone-400 font-medium font-serif mt-0.5">
                    {product.titleAmharic}
                  </p>
                )}
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Vendor & Rating Info */}
            <div className="flex items-center gap-3 text-xs pb-2 border-b border-stone-100">
              <div className="flex items-center gap-1 font-bold text-stone-800">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span>{product.storeRating}</span>
              </div>
              <span className="text-stone-300">•</span>
              <span className="text-stone-600 truncate">{product.storeStall}</span>
            </div>

            {/* Price section */}
            <div className="space-y-1">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-amber-950 font-serif">
                  ETB {currentPrice.toLocaleString()}
                </span>
                {isDiscounted && (
                  <span className="text-sm text-stone-400 line-through">
                    ETB {product.basePrice.toLocaleString()}
                  </span>
                )}
              </div>
              <span className="text-[11px] text-stone-400 font-medium block">
                +15% Ethiopian VAT computed at checkout
              </span>
            </div>

            {/* Description */}
            <p className="text-xs text-stone-600 leading-relaxed">
              {product.description}
            </p>

            {/* Multi-Warehouse Stock Breakdown (Module C) */}
            <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
              <span className="text-[11px] font-bold text-stone-700 flex items-center gap-1.5">
                <Warehouse className="w-3.5 h-3.5 text-amber-700" />
                Warehouse Stock Availability:
              </span>
              <div className="space-y-1 text-xs">
                {product.inventories.map((inv) => (
                  <div key={inv.warehouseId} className="flex justify-between items-center text-stone-600">
                    <span className="text-[11px]">Depot ({inv.warehouseId}):</span>
                    <span className="font-bold text-stone-900">
                      {inv.stockQty} Units available
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Purchase Limits Warning (Module D) */}
            {(product.maxOrderLimit <= 3 || product.minOrderLimit > 1) && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0" />
                <span>
                  {product.maxOrderLimit <= 3 && `Limited item: Max ${product.maxOrderLimit} units per customer. `}
                  {product.minOrderLimit > 1 && `Wholesale item: Minimum order is ${product.minOrderLimit} units.`}
                </span>
              </div>
            )}
          </div>

          {/* Action Row: Quantity + Add to Cart */}
          <div className="pt-4 border-t border-stone-200 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center border border-stone-300 rounded-xl bg-stone-50">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(product.minOrderLimit || 1, quantity - 1))}
                  className="px-3 py-2 text-stone-600 hover:bg-stone-200 rounded-l-xl transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-xs font-bold text-stone-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(Math.min(product.maxOrderLimit || 10, quantity + 1))}
                  className="px-3 py-2 text-stone-600 hover:bg-stone-200 rounded-r-xl transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.totalAvailableStock <= 0}
                className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer ${
                  added
                    ? "bg-emerald-700 text-white"
                    : "bg-amber-700 hover:bg-amber-800 text-white"
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Merkato Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart (ETB {(currentPrice * quantity).toLocaleString()})</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
