import React from "react";
import { X, Heart, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext.jsx";

export default function WishlistModal({
  isOpen,
  onClose,
  wishlistProductIds = [],
  allProducts = [],
  onRemoveFromWishlist,
  onOpenProductDetail
}) {
  const { addToCart } = useCart();

  if (!isOpen) return null;

  const wishlistedItems = allProducts.filter((p) => wishlistProductIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white w-full max-w-lg rounded-3xl shadow-2xl border border-neutral-200 overflow-hidden max-h-[85vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-600 fill-red-600" />
            <h3 className="font-bold text-base text-neutral-900">
              My Wish List ({wishlistedItems.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-black transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto flex-1 space-y-3">
          {wishlistedItems.length === 0 ? (
            <div className="py-12 text-center text-neutral-400 space-y-3">
              <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto">
                <Heart className="w-6 h-6" />
              </div>
              <p className="text-sm font-semibold text-neutral-700">Your wishlist is empty</p>
              <p className="text-xs text-neutral-400">
                Click the heart icon on any product to save items for later!
              </p>
            </div>
          ) : (
            wishlistedItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-2.5 rounded-2xl border border-neutral-100 hover:border-neutral-300 transition-all bg-neutral-50/50"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-16 h-16 rounded-xl object-cover bg-white flex-shrink-0 cursor-pointer"
                  onClick={() => {
                    onClose();
                    onOpenProductDetail(item);
                  }}
                />

                <div className="flex-1 min-w-0">
                  <h4
                    onClick={() => {
                      onClose();
                      onOpenProductDetail(item);
                    }}
                    className="text-xs font-semibold text-neutral-900 truncate hover:text-[#ff1e46] cursor-pointer"
                  >
                    {item.title}
                  </h4>
                  <div className="text-xs font-black text-black mt-1">
                    ETB{Number(item.salePrice || item.basePrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() => addToCart(item, 1)}
                    className="p-2 rounded-full bg-black text-white hover:bg-neutral-800 transition-colors shadow-xs"
                    title="Add to Cart"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onRemoveFromWishlist(item.id)}
                    className="p-2 rounded-full bg-neutral-200 text-neutral-600 hover:text-red-600 hover:bg-neutral-300 transition-colors"
                    title="Remove"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-100">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 font-bold text-xs text-neutral-800 transition-colors"
          >
            Continue Browsing
          </button>
        </div>
      </motion.div>
    </div>
  );
}
