import React from "react";
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  Truck,
  ShieldCheck,
  AlertTriangle,
  Warehouse,
  Sparkles
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useCart } from "../context/CartContext.jsx";

export default function CartDrawer({ onProceedToCheckout }) {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    selectedZone,
    setSelectedZone,
    deliveryZones,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItemCount,
    subtotal,
    vatAmount,
    deliveryFee,
    grandTotal,
    cartAlert
  } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
            className="absolute inset-0 bg-stone-950/60 backdrop-blur-xs transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-stone-200 bg-stone-50/70">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-base font-bold text-stone-900 font-serif">
                        Merkato Cart ({totalItemCount})
                      </h2>
                      <p className="text-[11px] text-stone-500">
                        Addis Ababa Express Dispatch
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {items.length > 0 && (
                      <button
                        onClick={clearCart}
                        className="text-xs text-stone-400 hover:text-red-600 transition-colors p-1.5 rounded-md hover:bg-red-50"
                        title="Clear cart"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => setIsDrawerOpen(false)}
                      className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Constraint / Limit Alert Banner */}
                {cartAlert && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 font-medium"
                  >
                    <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0" />
                    <span>{cartAlert}</span>
                  </motion.div>
                )}
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-6 text-stone-400">
                    <div className="w-16 h-16 rounded-2xl bg-stone-100 flex items-center justify-center text-stone-400 mb-3">
                      <ShoppingBag className="w-8 h-8 stroke-1" />
                    </div>
                    <h3 className="text-sm font-bold text-stone-700">
                      Your Merkato cart is empty
                    </h3>
                    <p className="text-xs text-stone-500 mt-1 max-w-xs">
                      Explore fresh specialty coffee, Berbere spices, traditional Habesha attire, or tools from Merkato vendors.
                    </p>
                  </div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      layout
                      key={item.productId}
                      className="p-3.5 rounded-2xl border border-stone-200 bg-white hover:border-amber-300 transition-colors shadow-2xs"
                    >
                      <div className="flex gap-3">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-18 h-18 rounded-xl object-cover ring-1 ring-stone-200 flex-shrink-0"
                        />

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-xs font-bold text-stone-900 line-clamp-2 leading-tight">
                              {item.title}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.productId)}
                              className="text-stone-300 hover:text-red-500 transition-colors p-1"
                              title="Remove item"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5 mt-1 text-[11px] text-stone-500">
                            <Warehouse className="w-3 h-3 text-amber-700" />
                            <span className="truncate">{item.storeStall}</span>
                          </div>

                          {/* Price & Constraints Info */}
                          <div className="flex items-center justify-between mt-2.5">
                            <div className="flex items-baseline gap-1.5">
                              <span className="text-sm font-black text-amber-900">
                                ETB {item.unitPrice.toLocaleString()}
                              </span>
                              {item.salePrice && item.isFlashDeal && (
                                <span className="text-[10px] text-stone-400 line-through">
                                  ETB {item.basePrice.toLocaleString()}
                                </span>
                              )}
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                              <button
                                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                className="w-6 h-6 flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-200 rounded-l-md transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold text-stone-800">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                className="w-6 h-6 flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-200 rounded-r-md transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          {/* Max order limit note */}
                          {item.maxOrderLimit && item.maxOrderLimit <= 3 && (
                            <div className="text-[10px] text-amber-700 mt-1 font-medium flex items-center gap-1">
                              <Sparkles className="w-2.5 h-2.5" />
                              High Demand: Max {item.maxOrderLimit} units/buyer
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Drawer Footer & Total Calculations */}
              {items.length > 0 && (
                <div className="p-5 border-t border-stone-200 bg-stone-50/90 space-y-3.5">
                  {/* Delivery Zone Selector (Addis Ababa) */}
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1 flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-amber-700" />
                      Addis Ababa Delivery Zone:
                    </label>
                    <select
                      value={selectedZone.id}
                      onChange={(e) => {
                        const matched = deliveryZones.find(z => z.id === e.target.value);
                        if (matched) setSelectedZone(matched);
                      }}
                      className="w-full text-xs bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 font-medium text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                    >
                      {deliveryZones.map((zone) => (
                        <option key={zone.id} value={zone.id}>
                          {zone.name} — {zone.fee === 0 ? "FREE" : `ETB ${zone.fee}`} ({zone.time})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Calculations breakdown */}
                  <div className="space-y-1.5 text-xs text-stone-600 pt-1">
                    <div className="flex justify-between">
                      <span>Subtotal ({totalItemCount} items)</span>
                      <span className="font-semibold text-stone-800">
                        ETB {subtotal.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Ethiopian VAT (15%)</span>
                      <span className="font-semibold text-stone-800">
                        ETB {vatAmount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee ({selectedZone.name.split(' ')[0]})</span>
                      <span className="font-semibold text-stone-800">
                        {deliveryFee === 0 ? "FREE" : `ETB ${deliveryFee.toLocaleString()}`}
                      </span>
                    </div>
                    <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline">
                      <span className="text-sm font-bold text-stone-900">Total (VAT & Delivery Incl.)</span>
                      <span className="text-base font-black text-amber-900 font-serif">
                        ETB {grandTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={() => {
                      setIsDrawerOpen(false);
                      onProceedToCheckout();
                    }}
                    className="w-full py-3 px-4 bg-amber-700 hover:bg-amber-800 active:bg-amber-900 text-white font-bold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <span>Proceed to Ethiopian Payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center justify-center gap-3 text-[11px] text-stone-500 font-medium">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Telebirr & CBE Birr
                    </span>
                    <span>•</span>
                    <span>Pay at Stall Available</span>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
