import express from "express";
import path from "path";
import cookieParser from "cookie-parser";
import { createServer as createViteServer } from "vite";

import * as authCtrl from "./server/controllers/authController.js";
import * as productCtrl from "./server/controllers/productController.js";
import * as orderCtrl from "./server/controllers/orderController.js";
import * as warehouseCtrl from "./server/controllers/warehouseController.js";
import * as paymentCtrl from "./server/controllers/paymentController.js";
import * as notifCtrl from "./server/controllers/notificationController.js";
import * as storeCtrl from "./server/controllers/storeController.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());

  // API Routes
  // 1. Auth & Users
  app.get("/api/auth/me", authCtrl.getCurrentUser);
  app.post("/api/auth/login", authCtrl.login);
  app.post("/api/auth/logout", authCtrl.logout);
  app.get("/api/users", authCtrl.getAllUsers);

  // 2. Products & Flash Deals
  app.get("/api/products", productCtrl.getProducts);
  app.get("/api/products/flash-deals", productCtrl.getFlashDeals);
  app.get("/api/products/:id", productCtrl.getProductById);

  // 3. Stores, Stats & Delivery
  app.get("/api/stores", storeCtrl.getStores);
  app.get("/api/stores/:id", storeCtrl.getStoreById);
  app.get("/api/delivery-zones", storeCtrl.getDeliveryZones);
  app.get("/api/stats", storeCtrl.getMarketplaceStats);

  // 4. Warehouse & Stock (Module C)
  app.get("/api/warehouses", warehouseCtrl.getWarehouses);
  app.post("/api/inventory/update-stock", warehouseCtrl.updateStock);

  // 5. Orders (Module H & Limits Module D)
  app.get("/api/orders", orderCtrl.getOrders);
  app.get("/api/orders/:id", orderCtrl.getOrderById);
  app.post("/api/orders", orderCtrl.createOrder);
  app.patch("/api/orders/:id/status", orderCtrl.updateOrderStatus);

  // 6. Payments (Module G)
  app.post("/api/payments/initiate", paymentCtrl.initiatePayment);
  app.post("/api/payments/verify", paymentCtrl.verifyPayment);

  // 7. Notifications (Module B)
  app.get("/api/notifications", notifCtrl.getNotifications);
  app.patch("/api/notifications/:id/read", notifCtrl.markAsRead);
  app.post("/api/notifications/mark-all-read", notifCtrl.markAllRead);
  app.post("/api/notifications/simulate-deal", notifCtrl.triggerSimulatedDeal);

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      ecosystem: "Merkato Marketplace Addis Ababa",
      timestamp: new Date().toISOString()
    });
  });

  // Vite middleware in development vs static dist in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Merkato Marketplace Server active on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start Merkato server:", err);
});
