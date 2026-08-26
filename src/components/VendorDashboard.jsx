import React, { useState, useEffect } from "react";
import {
  Store,
  Warehouse,
  Package,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  TrendingUp,
  RefreshCw,
  Plus,
  Minus,
  Save,
  Sliders,
  DollarSign,
  ShieldCheck,
  Truck,
  Check,
  ChevronRight
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotifications } from "../context/NotificationContext.jsx";

export default function VendorDashboard({ onRefreshData }) {
  const { currentUser } = useAuth();
  const { showToast } = useNotifications();

  const [activeSubTab, setActiveSubTab] = useState("orders"); // orders | inventory | limits | warehouses
  const [vendorOrders, setVendorOrders] = useState([]);
  const [vendorWarehouses, setVendorWarehouses] = useState([]);
  const [vendorProducts, setVendorProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingStockMap, setEditingStockMap] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  const fetchVendorData = async () => {
    try {
      setLoading(true);
      const storeId = currentUser?.storeId || "store-abyssinia-coffee";

      // 1. Fetch Orders for this vendor
      const ordersRes = await fetch(`/api/orders?storeId=${storeId}`);
      const ordersData = await ordersRes.json();
      if (ordersData.success) setVendorOrders(ordersData.data);

      // 2. Fetch Warehouses for this vendor
      const whRes = await fetch(`/api/warehouses?storeId=${storeId}`);
      const whData = await whRes.json();
      if (whData.success) setVendorWarehouses(whData.data);

      // 3. Fetch Products for this vendor
      const prodRes = await fetch(`/api/products?storeId=${storeId}`);
      const prodData = await prodRes.json();
      if (prodData.success) {
        setVendorProducts(prodData.data);
        // initialize edit map
        const map = {};
        prodData.data.forEach(p => {
          p.inventories.forEach(inv => {
            map[`${p.id}_${inv.warehouseId}`] = {
              stockQty: inv.stockQty,
              lowStockThreshold: inv.lowStockThreshold
            };
          });
        });
        setEditingStockMap(map);
      }
    } catch (err) {
      console.error("Failed to load vendor dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendorData();
  }, [currentUser]);

  // 1-Click Order Approval Workflow (Module H)
  const handleUpdateOrderStatus = async (orderId, nextStatus) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus, role: "STORE_OWNER" })
      });
      const data = await res.json();
      if (data.success) {
        showToast(
          `Order Status Updated`,
          `Order #${data.data.orderNumber} is now marked as ${nextStatus.replace(/_/g, " ")}.`,
          "ORDER_STATUS"
        );
        fetchVendorData();
        if (onRefreshData) onRefreshData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Update Warehouse Inventory Stock & Threshold (Module C)
  const handleSaveStock = async (productId, warehouseId) => {
    const key = `${productId}_${warehouseId}`;
    const values = editingStockMap[key];
    if (!values) return;

    try {
      setIsSaving(true);
      const res = await fetch("/api/inventory/update-stock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId,
          warehouseId,
          stockQty: Number(values.stockQty),
          lowStockThreshold: Number(values.lowStockThreshold)
        })
      });
      const data = await res.json();
      if (data.success) {
        showToast(
          "Warehouse Stock Synchronized",
          `Stock successfully updated to ${values.stockQty} (Threshold: ${values.lowStockThreshold}).`,
          "SYSTEM_ALERT"
        );
        fetchVendorData();
        if (onRefreshData) onRefreshData();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  const totalGrossSales = vendorOrders
    .filter(o => o.status !== "REJECTED")
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingApprovalsCount = vendorOrders.filter(
    o => o.status === "SUBMITTED" || o.status === "VENDOR_VERIFICATION"
  ).length;

  const lowStockCount = vendorProducts.filter(p => p.hasLowStock).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Vendor Header Banner */}
      <div className="bg-gradient-to-r from-amber-900 via-stone-900 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-800/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold flex items-center gap-1.5">
              <Store className="w-3.5 h-3.5 text-amber-400" />
              Verified Merkato Vendor Portal
            </span>
            <span className="text-stone-400 text-xs">•</span>
            <span className="text-amber-200 text-xs font-medium">
              {currentUser?.stall || "Sebategna Tera (Stall #SB-402)"}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-serif font-black tracking-tight text-amber-50">
            {currentUser?.storeName || "Abyssinia Specialty Coffee & Clay Crafts"}
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 max-w-xl">
            Manage multi-warehouse inventory allocation, approve incoming Telebirr & CBE customer orders, and configure maximum/wholesale purchase constraints.
          </p>
        </div>

        <button
          onClick={fetchVendorData}
          className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 flex items-center gap-2 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Gross Sales</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
              ETB
            </div>
          </div>
          <div className="mt-3 text-2xl font-black text-stone-900 font-serif">
            ETB {totalGrossSales.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>Across {vendorOrders.length} completed orders</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Awaiting Verification</span>
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black text-amber-900 font-serif">
            {pendingApprovalsCount} Orders
          </div>
          <div className="text-[11px] text-stone-500 font-medium mt-1">
            Requires 1-click vendor approval
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Low Stock Warnings</span>
            <div className="w-8 h-8 rounded-lg bg-red-100 text-red-800 flex items-center justify-center font-bold">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black text-red-700 font-serif">
            {lowStockCount} Products
          </div>
          <div className="text-[11px] text-red-600 font-medium mt-1">
            Below custom threshold
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Active Warehouses</span>
            <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-800 flex items-center justify-center font-bold">
              <Warehouse className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 text-2xl font-black text-stone-900 font-serif">
            {vendorWarehouses.length} Depots
          </div>
          <div className="text-[11px] text-stone-500 font-medium mt-1">
            Multi-depot inventory tracking
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveSubTab("orders")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
            activeSubTab === "orders"
              ? "bg-amber-800 text-white shadow-xs"
              : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Order Approvals ({vendorOrders.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab("inventory")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
            activeSubTab === "inventory"
              ? "bg-amber-800 text-white shadow-xs"
              : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
          }`}
        >
          <Warehouse className="w-4 h-4" />
          <span>Multi-Warehouse Inventory & Thresholds</span>
        </button>

        <button
          onClick={() => setActiveSubTab("limits")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-2 ${
            activeSubTab === "limits"
              ? "bg-amber-800 text-white shadow-xs"
              : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Order Limits & Constraints (Module D)</span>
        </button>
      </div>

      {/* SUB-TAB 1: ORDER APPROVALS TABLE (Module H) */}
      {activeSubTab === "orders" && (
        <div className="bg-white rounded-3xl border border-stone-200 shadow-2xs overflow-hidden">
          <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50/70">
            <div>
              <h3 className="text-base font-bold text-stone-900 font-serif">
                Merkato Order Management & Lifecycle
              </h3>
              <p className="text-xs text-stone-500">
                Single-click verification for Telebirr, CBE Birr, and Chapa transactions.
              </p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-bold">
              {vendorOrders.length} Total Orders
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-100 text-stone-600 uppercase font-bold text-[10px] tracking-wider border-b border-stone-200">
                <tr>
                  <th className="p-4">Order # & Date</th>
                  <th className="p-4">Buyer & Destination</th>
                  <th className="p-4">Items & Warehouse</th>
                  <th className="p-4">Payment Method & Ref</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {vendorOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-stone-400">
                      No customer orders currently awaiting vendor approval.
                    </td>
                  </tr>
                ) : (
                  vendorOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-stone-50/70 transition-colors">
                      <td className="p-4 font-mono font-bold text-stone-900">
                        <div>{order.orderNumber}</div>
                        <div className="text-[10px] font-normal text-stone-400 mt-0.5">
                          {new Date(order.createdAt).toLocaleDateString()} at{" "}
                          {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </div>
                      </td>

                      <td className="p-4">
                        <div className="font-bold text-stone-900">{order.buyerName}</div>
                        <div className="text-[11px] text-stone-500">{order.buyerPhone}</div>
                        <div className="text-[10px] text-amber-800 font-medium flex items-center gap-1 mt-0.5">
                          <Truck className="w-3 h-3 text-amber-600" />
                          {order.deliveryZone}
                        </div>
                      </td>

                      <td className="p-4">
                        <div className="space-y-1">
                          {order.items.map((item, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                              <span className="font-bold text-stone-800">{item.quantity}x</span>
                              <span className="text-stone-700 truncate max-w-xs">{item.title}</span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-100 text-stone-500 font-mono">
                                {item.warehouseName || "Central WH"}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="text-[11px] font-black text-amber-900 mt-1">
                          Total: ETB {order.totalAmount.toLocaleString()} (VAT Incl.)
                        </div>
                      </td>

                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded font-bold text-[10px] bg-amber-100 text-amber-900 border border-amber-300">
                          {order.paymentMethod}
                        </span>
                        <div className="text-[10px] font-mono text-stone-500 mt-1">
                          Ref: {order.paymentProofRef || "N/A"}
                        </div>
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                            order.status === "SUBMITTED"
                              ? "bg-blue-100 text-blue-800"
                              : order.status === "VENDOR_VERIFICATION"
                              ? "bg-amber-100 text-amber-800"
                              : order.status === "ADMIN_APPROVAL"
                              ? "bg-purple-100 text-purple-800"
                              : order.status === "DISPATCHED"
                              ? "bg-indigo-100 text-indigo-800"
                              : order.status === "DELIVERED"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {order.status.replace(/_/g, " ")}
                        </span>
                      </td>

                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* 1-Click Approve button */}
                          {order.status === "SUBMITTED" && (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, "VENDOR_VERIFICATION")}
                              className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-[11px] flex items-center gap-1 shadow-2xs"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Verify Order
                            </button>
                          )}

                          {order.status === "VENDOR_VERIFICATION" && (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, "ADMIN_APPROVAL")}
                              className="px-3 py-1.5 bg-amber-700 hover:bg-amber-800 text-white rounded-lg font-bold text-[11px] flex items-center gap-1 shadow-2xs"
                            >
                              <Check className="w-3.5 h-3.5" />
                              Pack & Forward
                            </button>
                          )}

                          {order.status === "ADMIN_APPROVAL" && (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, "DISPATCHED")}
                              className="px-3 py-1.5 bg-indigo-700 hover:bg-indigo-800 text-white rounded-lg font-bold text-[11px] flex items-center gap-1 shadow-2xs"
                            >
                              <Truck className="w-3.5 h-3.5" />
                              Dispatch
                            </button>
                          )}

                          {order.status === "DISPATCHED" && (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, "DELIVERED")}
                              className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-[11px] flex items-center gap-1 shadow-2xs"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Delivered
                            </button>
                          )}

                          {order.status !== "DELIVERED" && order.status !== "REJECTED" && (
                            <button
                              onClick={() => handleUpdateOrderStatus(order.id, "REJECTED")}
                              className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Reject Order"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: MULTI-WAREHOUSE INVENTORY & THRESHOLDS (Module C) */}
      {activeSubTab === "inventory" && (
        <div className="space-y-6">
          {/* Warehouse breakdown cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vendorWarehouses.map((wh) => (
              <div key={wh.id} className="bg-white p-5 rounded-3xl border border-stone-200 shadow-2xs space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <Warehouse className="w-4 h-4 text-amber-700" />
                      <h4 className="font-bold text-sm text-stone-900">{wh.name}</h4>
                    </div>
                    <p className="text-[11px] text-stone-500 mt-0.5">{wh.location}</p>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-stone-100 text-stone-700 font-bold">
                    {wh.code}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between text-stone-600">
                    <span>Capacity Utilization:</span>
                    <span className="font-bold text-stone-800">
                      {wh.currentLoad} / {wh.capacity} units ({Math.round((wh.currentLoad / wh.capacity) * 100)}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                    <div
                      className="h-full bg-amber-600 rounded-full"
                      style={{ width: `${Math.min(100, Math.round((wh.currentLoad / wh.capacity) * 100))}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Product Warehouse Stock Editor */}
          <div className="bg-white rounded-3xl border border-stone-200 shadow-2xs overflow-hidden">
            <div className="p-5 border-b border-stone-200 bg-stone-50/70 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-stone-900 font-serif">
                  Warehouse Stock & Threshold Configuration
                </h3>
                <p className="text-xs text-stone-500">
                  Update stock quantities and set custom low-stock notification triggers.
                </p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {vendorProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="p-4 rounded-2xl border border-stone-200 bg-stone-50/40 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.imageUrl}
                        alt={prod.title}
                        className="w-12 h-12 rounded-xl object-cover ring-1 ring-stone-200"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-stone-900">{prod.title}</h4>
                        <span className="text-[10px] text-stone-400 font-mono">SKU: {prod.sku}</span>
                      </div>
                    </div>

                    <div className="text-xs font-bold text-stone-800">
                      ETB {prod.basePrice.toLocaleString()}
                    </div>
                  </div>

                  {/* Inventories per warehouse */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    {prod.inventories.map((inv) => {
                      const key = `${prod.id}_${inv.warehouseId}`;
                      const values = editingStockMap[key] || {
                        stockQty: inv.stockQty,
                        lowStockThreshold: inv.lowStockThreshold
                      };
                      const wh = vendorWarehouses.find(w => w.id === inv.warehouseId);
                      const isLow = values.stockQty <= values.lowStockThreshold;

                      return (
                        <div
                          key={inv.warehouseId}
                          className={`p-3 rounded-xl border ${
                            isLow ? "bg-red-50/60 border-red-200" : "bg-white border-stone-200"
                          } space-y-3`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-stone-800">
                              {wh ? wh.name : "Warehouse"}
                            </span>
                            {isLow && (
                              <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 text-[10px] font-black flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3" />
                                Under Threshold
                              </span>
                            )}
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] font-bold text-stone-500 mb-1">
                                Available Stock (Units):
                              </label>
                              <div className="flex items-center border border-stone-300 rounded-lg bg-white">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingStockMap(prev => ({
                                      ...prev,
                                      [key]: { ...values, stockQty: Math.max(0, values.stockQty - 1) }
                                    }));
                                  }}
                                  className="px-2 py-1 text-stone-600 hover:bg-stone-100 rounded-l-md"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <input
                                  type="number"
                                  value={values.stockQty}
                                  onChange={(e) => {
                                    setEditingStockMap(prev => ({
                                      ...prev,
                                      [key]: { ...values, stockQty: Number(e.target.value) }
                                    }));
                                  }}
                                  className="w-full text-center text-xs font-bold py-1 focus:outline-none"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingStockMap(prev => ({
                                      ...prev,
                                      [key]: { ...values, stockQty: values.stockQty + 1 }
                                    }));
                                  }}
                                  className="px-2 py-1 text-stone-600 hover:bg-stone-100 rounded-r-md"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] font-bold text-stone-500 mb-1">
                                Low Stock Alert At:
                              </label>
                              <input
                                type="number"
                                value={values.lowStockThreshold}
                                onChange={(e) => {
                                  setEditingStockMap(prev => ({
                                    ...prev,
                                    [key]: { ...values, lowStockThreshold: Number(e.target.value) }
                                  }));
                                }}
                                className="w-full text-center text-xs font-bold py-1 bg-white border border-stone-300 rounded-lg focus:outline-none"
                              />
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleSaveStock(prod.id, inv.warehouseId)}
                            className="w-full py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>Save Warehouse Stock</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: ORDER LIMITS & CONSTRAINTS (Module D) */}
      {activeSubTab === "limits" && (
        <div className="bg-white rounded-3xl border border-stone-200 shadow-2xs p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-stone-900 font-serif">
              Order Limits & Purchase Constraints
            </h3>
            <p className="text-xs text-stone-500">
              Set maximum quantities for flash sales and minimum limits for wholesale buyers.
            </p>
          </div>

          <div className="space-y-4">
            {vendorProducts.map((prod) => (
              <div
                key={prod.id}
                className="p-4 rounded-2xl border border-stone-200 bg-stone-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={prod.imageUrl}
                    alt={prod.title}
                    className="w-12 h-12 rounded-xl object-cover ring-1 ring-stone-200"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-stone-900">{prod.title}</h4>
                    <span className="text-[10px] text-amber-800 font-semibold">{prod.category}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs">
                  <div>
                    <span className="text-[10px] text-stone-500 block">Max Limit/Buyer:</span>
                    <span className="font-bold text-stone-800">{prod.maxOrderLimit || 10} Units</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-stone-500 block">Wholesale Min:</span>
                    <span className="font-bold text-stone-800">{prod.minOrderLimit || 1} Units</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    Enforced in Cart
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
