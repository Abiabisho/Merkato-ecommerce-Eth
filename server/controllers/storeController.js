import { db, DELIVERY_ZONES } from "../db.js";

export function getStores(req, res) {
  try {
    const { districtTera } = req.query;
    let list = db.stores;
    if (districtTera && districtTera !== "All") {
      list = list.filter(s => s.districtTera.toLowerCase() === districtTera.toLowerCase());
    }
    res.json({ success: true, data: list });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function getStoreById(req, res) {
  try {
    const { id } = req.params;
    const store = db.stores.find(s => s.id === id);
    if (!store) {
      return res.status(404).json({ success: false, message: "Store not found" });
    }
    const products = db.getProducts({ storeId: id });
    const warehouses = db.warehouses.filter(w => w.storeId === id);
    res.json({
      success: true,
      data: {
        ...store,
        products,
        warehouses
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function getDeliveryZones(req, res) {
  res.json({ success: true, data: DELIVERY_ZONES });
}

export function getMarketplaceStats(req, res) {
  try {
    const totalOrders = db.orders.length;
    const totalGrossRevenue = db.orders.reduce((sum, o) => sum + o.totalAmount, 0);
    const totalVatCollected = db.orders.reduce((sum, o) => sum + o.vatAmount, 0);
    const totalProducts = db.products.length;
    const totalLowStockAlerts = db.products.filter(p => p.inventories.some(i => i.stockQty <= i.lowStockThreshold)).length;
    const pendingVendorApprovals = db.orders.filter(o => o.status === "SUBMITTED" || o.status === "VENDOR_VERIFICATION").length;

    res.json({
      success: true,
      data: {
        totalOrders,
        totalGrossRevenue,
        totalVatCollected,
        totalProducts,
        totalStores: db.stores.length,
        totalWarehouses: db.warehouses.length,
        totalLowStockAlerts,
        pendingVendorApprovals
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
