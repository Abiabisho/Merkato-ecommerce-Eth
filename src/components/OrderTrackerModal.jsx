import React, { useState, useEffect } from "react";
import {
  X,
  Package,
  CheckCircle2,
  Clock,
  Truck,
  ShieldCheck,
  Building,
  RefreshCw,
  Warehouse,
  FileText,
  AlertCircle
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../context/AuthContext.jsx";

export default function OrderTrackerModal({ isOpen, onClose, targetOrder = null }) {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(targetOrder);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/orders?buyerId=${currentUser?.id || "user-buyer-01"}`);
      const data = await res.json();
      if (data.success) {
        setOrders(data.data);
        if (!selectedOrder && data.data.length > 0) {
          setSelectedOrder(data.data[0]);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchOrders();
    }
  }, [isOpen, currentUser]);

  useEffect(() => {
    if (targetOrder) setSelectedOrder(targetOrder);
  }, [targetOrder]);

  if (!isOpen) return null;

  const STAGES = [
    { key: "SUBMITTED", label: "Submitted", desc: "Registered via Telebirr/CBE" },
    { key: "VENDOR_VERIFICATION", label: "Vendor Verified", desc: "Warehouse stock packed" },
    { key: "ADMIN_APPROVAL", label: "Admin Approved", desc: "Settlement confirmed" },
    { key: "DISPATCHED", label: "Dispatched", desc: "En route in Addis Ababa" },
    { key: "DELIVERED", label: "Delivered", desc: "Received by customer" }
  ];

  const getStageIndex = (status) => {
    const idx = STAGES.findIndex(s => s.key === status);
    return idx > -1 ? idx : 0;
  };

  const currentIdx = selectedOrder ? getStageIndex(selectedOrder.status) : 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-5 border-b border-stone-200 bg-stone-50 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-stone-900 font-serif">
                Merkato Order Lifecycle & Live Tracking
              </h2>
              <p className="text-xs text-stone-500">
                5-Stage fulfillment pipeline from Merkato stall to delivery
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchOrders}
              className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200 transition-colors"
              title="Refresh status"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* Order Selector Tabs if multiple */}
          {orders.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              <span className="text-xs font-bold text-stone-500">Select Order:</span>
              {orders.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setSelectedOrder(o)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold transition-all ${
                    selectedOrder?.id === o.id
                      ? "bg-amber-800 text-white shadow-xs"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  {o.orderNumber}
                </button>
              ))}
            </div>
          )}

          {!selectedOrder ? (
            <div className="p-8 text-center text-stone-400 text-xs">
              No orders found for this buyer account.
            </div>
          ) : (
            <div className="space-y-6">
              {/* Order Quick Details Card */}
              <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="font-mono font-bold text-base text-stone-900">
                    Order #{selectedOrder.orderNumber}
                  </div>
                  <div className="text-stone-500 mt-0.5">
                    Vendor: <strong className="text-stone-800">{selectedOrder.storeName}</strong>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="font-black text-amber-950 text-sm font-serif">
                      ETB {selectedOrder.totalAmount.toLocaleString()}
                    </div>
                    <div className="text-[10px] text-stone-500">
                      Paid via {selectedOrder.paymentMethod} (15% VAT Included)
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px] uppercase">
                    {selectedOrder.paymentStatus}
                  </span>
                </div>
              </div>

              {/* 5-Stage Animated Progress Stepper */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                  Order Status Pipeline
                </h3>

                <div className="relative pt-2 pb-6">
                  {/* Progress Line */}
                  <div className="absolute top-6 left-6 right-6 h-1 bg-stone-200 -z-0">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-500"
                      style={{ width: `${(currentIdx / (STAGES.length - 1)) * 100}%` }}
                    />
                  </div>

                  {/* Stepper Nodes */}
                  <div className="relative z-10 flex justify-between">
                    {STAGES.map((stg, index) => {
                      const isComplete = index <= currentIdx;
                      const isCurrent = index === currentIdx;

                      return (
                        <div key={stg.key} className="flex flex-col items-center text-center max-w-[80px]">
                          <div
                            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                              isComplete
                                ? "bg-emerald-600 text-white shadow-md"
                                : "bg-white border-2 border-stone-300 text-stone-400"
                            } ${isCurrent ? "ring-4 ring-emerald-100" : ""}`}
                          >
                            {isComplete ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              <span className="text-xs font-bold">{index + 1}</span>
                            )}
                          </div>
                          <div className="mt-2 text-[11px] font-bold text-stone-900 leading-tight">
                            {stg.label}
                          </div>
                          <div className="text-[9px] text-stone-500 mt-0.5 hidden sm:block">
                            {stg.desc}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Purchased Items List */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider">
                  Purchased Items & Warehouse Fulfillment
                </h3>

                <div className="space-y-2">
                  {selectedOrder.items.map((item, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl border border-stone-200 bg-white flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-stone-100 text-stone-700 font-bold flex items-center justify-center">
                          {item.quantity}x
                        </div>
                        <div>
                          <div className="font-bold text-stone-900">{item.title}</div>
                          <div className="text-[10px] text-stone-500 flex items-center gap-1">
                            <Warehouse className="w-3 h-3 text-amber-700" />
                            <span>{item.warehouseName || "Central Merkato Depot"}</span>
                          </div>
                        </div>
                      </div>

                      <div className="font-black text-stone-900">
                        ETB {item.subtotal?.toLocaleString() || (item.unitPrice * item.quantity).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Zone Details */}
              <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 text-xs space-y-1">
                <div className="font-bold text-stone-800 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-amber-700" />
                  Delivery Destination: {selectedOrder.deliveryZone}
                </div>
                {selectedOrder.customerNotes && (
                  <p className="text-stone-600 text-[11px] pl-5.5">
                    Landmark / Notes: {selectedOrder.customerNotes}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
