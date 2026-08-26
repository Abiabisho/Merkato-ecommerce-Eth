import React, { useState, useEffect } from "react";
import {
  ShieldCheck,
  TrendingUp,
  DollarSign,
  Store,
  Warehouse,
  Package,
  Layers,
  CheckCircle2,
  FileText,
  AlertCircle,
  Truck,
  RefreshCw
} from "lucide-react";
import { motion } from "motion/react";
import { useNotifications } from "../context/NotificationContext.jsx";

export default function AdminDashboard() {
  const { showToast } = useNotifications();
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, ordersRes, storesRes] = await Promise.all([
        fetch("/api/stats"),
        fetch("/api/orders"),
        fetch("/api/stores")
      ]);
      const [statsData, ordersData, storesData] = await Promise.all([
        statsRes.json(),
        ordersRes.json(),
        storesRes.json()
      ]);

      if (statsData.success) setStats(statsData.data);
      if (ordersData.success) setOrders(ordersData.data);
      if (storesData.success) setStores(storesData.data);
    } catch (e) {
      console.error("Failed to load admin stats:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleAdminDispatch = async (orderId) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "DISPATCHED", role: "SUPER_ADMIN" })
      });
      const data = await res.json();
      if (data.success) {
        showToast("Super Admin Dispatch", `Order #${data.data.orderNumber} is now dispatched via Addis Logistics.`, "ORDER_STATUS");
        fetchAdminData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-stone-900 to-purple-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-purple-800/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              Super Admin Authority
            </span>
            <span className="text-stone-400 text-xs">•</span>
            <span className="text-purple-200 text-xs font-medium">
              Merkato Central Administration & Settlement
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-purple-50">
            Marketplace Ecosystem Overview
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
            Audit Ethiopian payment settlements (Telebirr & CBE Birr), monitor 15% VAT tax compliance, supervise cross-tera warehouses, and manage merchant licenses.
          </p>
        </div>

        <button
          onClick={fetchAdminData}
          className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 flex items-center gap-2 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          <span>Sync Real-Time Metrics</span>
        </button>
      </div>

      {/* Admin Stats Grid */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">Gross Transaction Volume</div>
            <div className="mt-2 text-2xl font-black text-purple-950 font-serif">
              ETB {stats.totalGrossRevenue.toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-1">
              Telebirr, CBE & Chapa Combined
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">15% VAT Tax Collected</div>
            <div className="mt-2 text-2xl font-black text-emerald-900 font-serif">
              ETB {stats.totalVatCollected.toLocaleString()}
            </div>
            <div className="text-[11px] text-stone-500 font-medium mt-1">
              Ethiopian Ministry of Revenues audit-ready
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">Active Merkato Vendors</div>
            <div className="mt-2 text-2xl font-black text-stone-900 font-serif">
              {stats.totalStores} Stores
            </div>
            <div className="text-[11px] text-stone-500 font-medium mt-1">
              Across 6 Merkato Teras
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider">Total Warehouses</div>
            <div className="mt-2 text-2xl font-black text-stone-900 font-serif">
              {stats.totalWarehouses} Depots
            </div>
            <div className="text-[11px] text-stone-500 font-medium mt-1">
              Live stock synced
            </div>
          </div>
        </div>
      )}

      {/* Stores Directory Overview */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-stone-200 bg-stone-50/70 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-stone-900 font-serif">
              Registered Merkato Stalls & Merchant Licenses
            </h3>
            <p className="text-xs text-stone-500">
              Verified merchants across Dubai Tera, Sebategna, Bomb Tera, Shema Tera, and Berbere Tera.
            </p>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 font-bold">
            {stores.length} Licensed Stores
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-100 text-stone-600 uppercase font-bold text-[10px] tracking-wider border-b border-stone-200">
              <tr>
                <th className="p-4">Store Name & Amharic</th>
                <th className="p-4">Tera Sub-District</th>
                <th className="p-4">Stall Number</th>
                <th className="p-4">Contact Phone</th>
                <th className="p-4">Merchant Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {stores.map((store) => (
                <tr key={store.id} className="hover:bg-stone-50 transition-colors">
                  <td className="p-4">
                    <div className="font-bold text-stone-900">{store.name}</div>
                    {store.nameAmharic && (
                      <div className="text-[11px] text-stone-400 font-serif">{store.nameAmharic}</div>
                    )}
                  </td>
                  <td className="p-4 font-semibold text-amber-900">{store.districtTera}</td>
                  <td className="p-4 font-mono font-bold text-stone-700">#{store.stallNumber}</td>
                  <td className="p-4 text-stone-600">{store.phone}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase">
                      Active & Verified
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Global Orders Audit */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-2xs overflow-hidden">
        <div className="p-5 border-b border-stone-200 bg-stone-50/70 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-stone-900 font-serif">
              Global Transaction Audit & Logistics Pipeline
            </h3>
            <p className="text-xs text-stone-500">
              Super Admin override actions for delivery dispatches.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-100 text-stone-600 uppercase font-bold text-[10px] tracking-wider border-b border-stone-200">
              <tr>
                <th className="p-4">Order #</th>
                <th className="p-4">Store</th>
                <th className="p-4">Buyer</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Total (ETB)</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Admin Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-stone-50 transition-colors">
                  <td className="p-4 font-mono font-bold">{o.orderNumber}</td>
                  <td className="p-4 text-stone-800 font-medium">{o.storeName}</td>
                  <td className="p-4 text-stone-600">{o.buyerName}</td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[10px] font-bold">
                      {o.paymentMethod}
                    </span>
                  </td>
                  <td className="p-4 font-black text-amber-950">
                    ETB {o.totalAmount.toLocaleString()}
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-stone-100 text-stone-800">
                      {o.status.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    {o.status === "ADMIN_APPROVAL" ? (
                      <button
                        onClick={() => handleAdminDispatch(o.id)}
                        className="px-3 py-1.5 bg-purple-700 hover:bg-purple-800 text-white rounded-lg text-[11px] font-bold flex items-center gap-1 ml-auto shadow-2xs"
                      >
                        <Truck className="w-3.5 h-3.5" />
                        Admin Dispatch
                      </button>
                    ) : (
                      <span className="text-[11px] text-stone-400 font-medium">In Pipeline</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
