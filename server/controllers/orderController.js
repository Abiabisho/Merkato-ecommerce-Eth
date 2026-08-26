import { db } from "../db.js";

export function getOrders(req, res) {
  try {
    const { role, storeId, buyerId, status } = req.query;
    let list = [...db.orders];

    if (storeId) {
      list = list.filter(o => o.storeId === storeId);
    }
    if (buyerId && role === "BUYER") {
      list = list.filter(o => o.buyerId === buyerId);
    }
    if (status && status !== "ALL") {
      list = list.filter(o => o.status === status);
    }

    res.json({ success: true, data: list, count: list.length });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function getOrderById(req, res) {
  try {
    const { id } = req.params;
    const order = db.orders.find(o => o.id === id || o.orderNumber === id);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }
    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function createOrder(req, res) {
  try {
    const {
      buyerId,
      buyerName,
      buyerPhone,
      items,
      paymentMethod,
      deliveryZone,
      deliveryFee,
      customerNotes,
      paymentProofRef
    } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ success: false, message: "Order must include items" });
    }

    // Validate limits per item
    for (const it of items) {
      const prod = db.getProductById(it.productId);
      if (prod) {
        if (prod.maxOrderLimit && it.quantity > prod.maxOrderLimit) {
          return res.status(400).json({
            success: false,
            message: `Max order limit for '${prod.title}' is ${prod.maxOrderLimit} units.`
          });
        }
        if (prod.minOrderLimit && it.quantity < prod.minOrderLimit) {
          return res.status(400).json({
            success: false,
            message: `Wholesale minimum order limit for '${prod.title}' is ${prod.minOrderLimit} units.`
          });
        }
        if (prod.totalAvailableStock < it.quantity) {
          return res.status(400).json({
            success: false,
            message: `Insufficient stock for '${prod.title}'. Only ${prod.totalAvailableStock} remaining.`
          });
        }
      }
    }

    // Calculate subtotal, Ethiopian 15% VAT
    const subtotal = items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    const vatAmount = Math.round(subtotal * 0.15 * 100) / 100;
    const finalFee = typeof deliveryFee === "number" ? deliveryFee : 150;
    const totalAmount = Math.round((subtotal + vatAmount + finalFee) * 100) / 100;

    // First item's store
    const firstProd = db.getProductById(items[0].productId);
    const storeId = firstProd ? firstProd.storeId : "store-abyssinia-coffee";
    const store = db.stores.find(s => s.id === storeId);

    const newOrder = db.createOrder({
      buyerId: buyerId || "user-buyer-01",
      buyerName: buyerName || "Merkato Buyer",
      buyerPhone: buyerPhone || "+251 91 234 5678",
      storeId,
      storeName: store ? store.name : "Merkato Vendor",
      items,
      paymentMethod: paymentMethod || "TELEBIRR",
      paymentProofRef: paymentProofRef || (paymentMethod === "TELEBIRR" ? `TB-${Date.now().toString().slice(-8)}` : `CBE-${Date.now().toString().slice(-8)}`),
      subtotal,
      vatAmount,
      deliveryFee: finalFee,
      deliveryZone: deliveryZone || "Bole Medhanialem",
      totalAmount,
      customerNotes: customerNotes || ""
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully in Merkato system",
      data: newOrder
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function updateOrderStatus(req, res) {
  try {
    const { id } = req.params;
    const { status, role } = req.body;
    if (!status) {
      return res.status(400).json({ success: false, message: "Status is required" });
    }

    const updated = db.updateOrderStatus(id, status, role || "STORE_OWNER");
    res.json({
      success: true,
      message: `Order status updated to ${status}`,
      data: updated
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
