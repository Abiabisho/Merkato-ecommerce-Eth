import React, { useState } from "react";
import {
  X,
  ShieldCheck,
  QrCode,
  Smartphone,
  CreditCard,
  Building,
  Truck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  Sparkles,
  ArrowRight,
  Phone
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotifications } from "../context/NotificationContext.jsx";

export default function CheckoutModal({ isOpen, onClose, onOrderPlaced }) {
  const { items, subtotal, vatAmount, deliveryFee, grandTotal, selectedZone, clearCart } = useCart();
  const { currentUser } = useAuth();
  const { showToast } = useNotifications();

  const [paymentMethod, setPaymentMethod] = useState("TELEBIRR"); // TELEBIRR | CBE_BIRR | CHAPA | CASH_ON_DELIVERY
  const [buyerName, setBuyerName] = useState(currentUser?.name || "Dawit Yohannes");
  const [buyerPhone, setBuyerPhone] = useState(currentUser?.phone || "+251 94 567 8901");
  const [customerNotes, setCustomerNotes] = useState("");
  const [telebirrPinCode, setTelebirrPinCode] = useState("");
  const [cbeTxnRef, setCbeTxnRef] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  if (!isOpen) return null;

  const handleCopyAccount = (text) => {
    navigator.clipboard.writeText(text);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  const handleConfirmOrder = async (e) => {
    e.preventDefault();
    if (!items.length) return;

    try {
      setIsSubmitting(true);

      const orderPayload = {
        buyerId: currentUser?.id || "user-buyer-01",
        buyerName,
        buyerPhone,
        items: items.map(it => ({
          productId: it.productId,
          title: it.title,
          warehouseId: it.warehouseId,
          warehouseName: it.storeStall,
          quantity: it.quantity,
          unitPrice: it.unitPrice,
          subtotal: it.unitPrice * it.quantity
        })),
        paymentMethod,
        deliveryZone: selectedZone.name,
        deliveryFee,
        customerNotes,
        paymentProofRef:
          paymentMethod === "TELEBIRR"
            ? (telebirrPinCode ? `TB-PIN-${telebirrPinCode}` : `TB-${Date.now().toString().slice(-8)}`)
            : paymentMethod === "CBE_BIRR"
            ? (cbeTxnRef || `CBE-TXN-${Date.now().toString().slice(-7)}`)
            : paymentMethod === "CHAPA"
            ? `CHP-${Date.now().toString().slice(-8)}`
            : `COD-PICKUP-${Math.floor(1000 + Math.random() * 9000)}`
      };

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload)
      });

      const data = await res.json();
      if (data.success) {
        // Trigger celebratory confetti effect
        try {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (confettiErr) {
          console.warn(confettiErr);
        }

        showToast(
          "Order Submitted to Merkato Vendor",
          `Order #${data.data.orderNumber} successfully registered with ${paymentMethod} payment.`,
          "ORDER_STATUS"
        );

        clearCart();
        onClose();
        if (onOrderPlaced) onOrderPlaced(data.data);
      } else {
        alert(data.message || "Failed to place order");
      }
    } catch (err) {
      console.error(err);
      alert("Error placing order. Please check network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-stone-200 bg-stone-50/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-800 text-white flex items-center justify-center font-serif font-black text-lg">
              M
            </div>
            <div>
              <h2 className="text-lg font-bold text-stone-900 font-serif">
                Merkato Ethiopian Checkout
              </h2>
              <p className="text-xs text-stone-500">
                Direct Telebirr, CBE Birr & In-Store Stall Payment
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleConfirmOrder} className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {/* Section 1: Customer Contact & Delivery Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              1. Buyer Details & Delivery Destination
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Full Name:
                </label>
                <input
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full text-xs bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">
                  Ethiopian Phone Number:
                </label>
                <input
                  type="text"
                  required
                  placeholder="+251 9... or 09..."
                  value={buyerPhone}
                  onChange={(e) => setBuyerPhone(e.target.value)}
                  className="w-full text-xs bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1">
                Delivery Notes / Specific Landmark in {selectedZone.name}:
              </label>
              <input
                type="text"
                placeholder="e.g. Atlas Traffic Light, Behind Edna Mall, or Near St. George Church"
                value={customerNotes}
                onChange={(e) => setCustomerNotes(e.target.value)}
                className="w-full text-xs bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-stone-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
              />
            </div>
          </div>

          {/* Section 2: Ethiopian Payment Method Selection */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider">
              2. Select Ethiopian Payment Method
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {/* Telebirr */}
              <button
                type="button"
                onClick={() => setPaymentMethod("TELEBIRR")}
                className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  paymentMethod === "TELEBIRR"
                    ? "bg-amber-50/80 border-amber-600 ring-2 ring-amber-600/20 shadow-xs"
                    : "bg-white border-stone-200 hover:border-stone-300"
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-amber-500 text-stone-950 font-black text-xs flex items-center justify-center mb-2">
                  TB
                </div>
                <div>
                  <div className="text-xs font-black text-stone-900">Telebirr</div>
                  <div className="text-[10px] text-stone-500">QR & USSD *127#</div>
                </div>
              </button>

              {/* CBE Birr */}
              <button
                type="button"
                onClick={() => setPaymentMethod("CBE_BIRR")}
                className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  paymentMethod === "CBE_BIRR"
                    ? "bg-purple-50/80 border-purple-600 ring-2 ring-purple-600/20 shadow-xs"
                    : "bg-white border-stone-200 hover:border-stone-300"
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-purple-700 text-white font-bold text-xs flex items-center justify-center mb-2">
                  CBE
                </div>
                <div>
                  <div className="text-xs font-black text-stone-900">CBE Birr</div>
                  <div className="text-[10px] text-stone-500">Direct Transfer</div>
                </div>
              </button>

              {/* Chapa */}
              <button
                type="button"
                onClick={() => setPaymentMethod("CHAPA")}
                className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  paymentMethod === "CHAPA"
                    ? "bg-emerald-50/80 border-emerald-600 ring-2 ring-emerald-600/20 shadow-xs"
                    : "bg-white border-stone-200 hover:border-stone-300"
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center mb-2">
                  CH
                </div>
                <div>
                  <div className="text-xs font-black text-stone-900">Chapa Pay</div>
                  <div className="text-[10px] text-stone-500">Cards & Banks</div>
                </div>
              </button>

              {/* Cash on Delivery / Pay at Stall */}
              <button
                type="button"
                onClick={() => setPaymentMethod("CASH_ON_DELIVERY")}
                className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  paymentMethod === "CASH_ON_DELIVERY"
                    ? "bg-stone-100 border-stone-800 ring-2 ring-stone-800/20 shadow-xs"
                    : "bg-white border-stone-200 hover:border-stone-300"
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-stone-800 text-white font-bold text-xs flex items-center justify-center mb-2">
                  COD
                </div>
                <div>
                  <div className="text-xs font-black text-stone-900">Stall Pickup</div>
                  <div className="text-[10px] text-stone-500">Cash on delivery</div>
                </div>
              </button>
            </div>

            {/* Dynamic Payment Details & Instructions */}
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3">
              {paymentMethod === "TELEBIRR" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                      <QrCode className="w-4 h-4 text-amber-700" />
                      Telebirr Merchant Authorization
                    </span>
                    <span className="text-[10px] font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded-full">
                      Merchant ID: MERKATO-ETH-8821
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-3.5 rounded-xl border border-stone-200">
                    {/* Simulated QR Code */}
                    <div className="w-28 h-28 bg-stone-900 p-2 rounded-xl flex flex-col items-center justify-center text-white flex-shrink-0">
                      <div className="w-full h-full bg-white p-1 rounded-lg flex items-center justify-center">
                        <div className="grid grid-cols-4 gap-1 w-full h-full bg-stone-900 p-1">
                          <div className="bg-white rounded-xs" />
                          <div className="bg-white rounded-xs" />
                          <div className="bg-amber-400 rounded-xs" />
                          <div className="bg-white rounded-xs" />
                          <div className="bg-white rounded-xs" />
                          <div className="bg-stone-900 rounded-xs" />
                          <div className="bg-white rounded-xs" />
                          <div className="bg-white rounded-xs" />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-xs text-stone-600 flex-1">
                      <p className="font-semibold text-stone-900">
                        Option A: Scan QR in Telebirr SuperApp
                      </p>
                      <p className="text-[11px]">
                        Option B: Dial <strong className="text-amber-800">*127*{Math.round(grandTotal)}#</strong> on your Ethio Telecom line.
                      </p>
                      <div>
                        <label className="block text-[10px] font-bold text-stone-500 mb-1">
                          Enter 6-Digit Telebirr SMS Authorization Code (Optional):
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. 849201"
                          value={telebirrPinCode}
                          onChange={(e) => setTelebirrPinCode(e.target.value)}
                          className="w-full text-xs font-mono bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "CBE_BIRR" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                      <Building className="w-4 h-4 text-purple-700" />
                      Commercial Bank of Ethiopia Direct Deposit
                    </span>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-purple-200 text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-stone-500">CBE Account Number:</span>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-bold text-stone-900">1000 2938 48291</span>
                        <button
                          type="button"
                          onClick={() => handleCopyAccount("1000293848291")}
                          className="text-purple-700 hover:text-purple-900 text-xs p-1"
                        >
                          {copiedRef ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-between justify-between">
                      <span className="text-stone-500">Account Name:</span>
                      <span className="font-bold text-stone-900">Merkato Central Marketplace Ops</span>
                    </div>

                    <div className="pt-2 border-t border-stone-100">
                      <label className="block text-[10px] font-bold text-stone-500 mb-1">
                        Enter CBE 10-Digit Transaction Reference Number:
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. FT260849208"
                        value={cbeTxnRef}
                        onChange={(e) => setCbeTxnRef(e.target.value)}
                        className="w-full text-xs font-mono bg-stone-50 border border-stone-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === "CHAPA" && (
                <div className="p-3 bg-white rounded-xl border border-emerald-200 text-xs text-stone-600 flex items-center gap-3">
                  <CreditCard className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                  <div>
                    <strong className="text-stone-900">Secured Chapa Multi-Bank Gateway</strong>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      Accepts Awash Bank, Dashen Amole, Bank of Abyssinia, Visa, and Mastercard with instant OTP authorization.
                    </p>
                  </div>
                </div>
              )}

              {paymentMethod === "CASH_ON_DELIVERY" && (
                <div className="p-3 bg-white rounded-xl border border-stone-300 text-xs text-stone-600 flex items-center gap-3">
                  <Truck className="w-6 h-6 text-stone-800 flex-shrink-0" />
                  <div>
                    <strong className="text-stone-900">Cash on Delivery / Merkato In-Store Stall Pickup</strong>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      Pay physically upon receiving your parcel in Addis Ababa or when collecting directly from the vendor's stall.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Section 3: Summary of Order */}
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2 text-xs">
            <div className="flex justify-between text-stone-600">
              <span>Items Total ({items.length} products)</span>
              <span className="font-semibold text-stone-800">ETB {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>15% Ethiopian Value Added Tax (VAT)</span>
              <span className="font-semibold text-stone-800">ETB {vatAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Delivery Fee ({selectedZone.name})</span>
              <span className="font-semibold text-stone-800">
                {deliveryFee === 0 ? "FREE" : `ETB ${deliveryFee.toLocaleString()}`}
              </span>
            </div>
            <div className="pt-2 border-t border-amber-200 flex justify-between items-baseline">
              <span className="text-sm font-black text-stone-900">Total Payable Amount</span>
              <span className="text-lg font-black text-amber-950 font-serif">
                ETB {grandTotal.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 px-4 bg-amber-700 hover:bg-amber-800 active:bg-amber-900 text-white font-bold rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Authorizing with Ethiopian Gateway...</span>
            ) : (
              <>
                <span>Complete Purchase with {paymentMethod.replace(/_/g, " ")}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
