import React, { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { CartProvider, useCart } from "./context/CartContext.jsx";
import { NotificationProvider, useNotifications } from "./context/NotificationContext.jsx";

import Navbar from "./components/Navbar.jsx";
import ProductCatalog from "./components/ProductCatalog.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import CheckoutModal from "./components/CheckoutModal.jsx";
import VendorDashboard from "./components/VendorDashboard.jsx";
import AdminDashboard from "./components/AdminDashboard.jsx";
import MerkatoMapModal from "./components/MerkatoMapModal.jsx";
import OrderTrackerModal from "./components/OrderTrackerModal.jsx";
import ProductDetailModal from "./components/ProductDetailModal.jsx";
import NotificationToast from "./components/NotificationToast.jsx";

function MainApp() {
  const { currentUser, isStoreOwner, isSuperAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState("catalog"); // catalog | vendor | admin | tracker
  const [products, setProducts] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTera, setSelectedTera] = useState("All");

  // Modal States
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [selectedProductDetail, setSelectedProductDetail] = useState(null);
  const [lastPlacedOrder, setLastPlacedOrder] = useState(null);

  const fetchAppData = async () => {
    try {
      setLoading(true);
      const [prodRes, storeRes] = await Promise.all([
        fetch("/api/products"),
        fetch("/api/stores")
      ]);
      const [prodData, storeData] = await Promise.all([
        prodRes.json(),
        storeRes.json()
      ]);

      if (prodData.success) setProducts(prodData.data);
      if (storeData.success) setStores(storeData.data);
    } catch (e) {
      console.error("Failed to load initial marketplace data", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppData();
  }, []);

  const handleOrderPlaced = (order) => {
    setLastPlacedOrder(order);
    setIsTrackerOpen(true);
    fetchAppData();
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-between text-stone-900">
      <div>
        {/* Navigation Bar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenMap={() => setIsMapOpen(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedTera={selectedTera}
          setSelectedTera={setSelectedTera}
          onOpenTracker={() => setIsTrackerOpen(true)}
        />

        {/* Dynamic Route View */}
        <main className="pb-16">
          {activeTab === "catalog" && (
            <ProductCatalog
              products={products}
              loading={loading}
              searchQuery={searchQuery}
              selectedTera={selectedTera}
              setSelectedTera={setSelectedTera}
              onOpenProductDetail={(p) => setSelectedProductDetail(p)}
              onOpenMap={() => setIsMapOpen(true)}
            />
          )}

          {activeTab === "vendor" && isStoreOwner && (
            <VendorDashboard onRefreshData={fetchAppData} />
          )}

          {activeTab === "admin" && isSuperAdmin && (
            <AdminDashboard />
          )}

          {activeTab === "tracker" && (
            <div className="max-w-7xl mx-auto px-4 py-8">
              <OrderTrackerModal
                isOpen={true}
                onClose={() => setActiveTab("catalog")}
                targetOrder={lastPlacedOrder}
              />
            </div>
          )}
        </main>
      </div>

      {/* Slide-over Cart Drawer */}
      <CartDrawer onProceedToCheckout={() => setIsCheckoutOpen(true)} />

      {/* Checkout Modal (Telebirr & CBE Payment) */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Interactive Merkato Stall Map Modal */}
      <MerkatoMapModal
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
        stores={stores}
        onSelectStoreTera={(tera) => {
          setSelectedTera(tera);
          setActiveTab("catalog");
        }}
      />

      {/* Order Status Lifecycle Tracker Modal */}
      <OrderTrackerModal
        isOpen={isTrackerOpen && activeTab !== "tracker"}
        onClose={() => setIsTrackerOpen(false)}
        targetOrder={lastPlacedOrder}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProductDetail}
        isOpen={!!selectedProductDetail}
        onClose={() => setSelectedProductDetail(null)}
      />

      {/* Real-time floating Notification Toast */}
      <NotificationToast />

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-300 py-10 border-t border-stone-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center font-serif font-black">
                M
              </div>
              <span className="font-serif font-black text-lg text-white">MERKATO ADDIS</span>
            </div>
            <p className="text-stone-400 leading-relaxed text-[11px]">
              Ethiopia's premier digitized marketplace connecting traditional merchants across Sebategna, Dubai Tera, and Shema Tera with buyers across Addis Ababa and beyond.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Marketplace Sub-Districts (ተራዎች)
            </h4>
            <ul className="space-y-1 text-stone-400 text-[11px]">
              <li>Sebategna (Coffee & Pottery)</li>
              <li>Berbere Tera (Organic Spice Mills)</li>
              <li>Dubai Tera (Solar & Electronics)</li>
              <li>Shema Tera (Handwoven Habesha Attire)</li>
              <li>Military Tera (Highland Leathercraft)</li>
              <li>Bomb Tera (Machinery & Hardware)</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Ethiopian Payment Gateways
            </h4>
            <ul className="space-y-1 text-stone-400 text-[11px]">
              <li>Telebirr SuperApp & USSD (*127#)</li>
              <li>Commercial Bank of Ethiopia (CBE Birr)</li>
              <li>Chapa Multi-Bank API</li>
              <li>In-Stall Cash on Delivery</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase tracking-wider text-[11px]">
              Warehouse & Tax Compliance
            </h4>
            <p className="text-stone-400 text-[11px] leading-relaxed">
              Standard 15% Ethiopian VAT computed on all commercial transactions. Multi-warehouse stock tracking ensures zero overselling.
            </p>
            <div className="text-stone-500 text-[10px] pt-2">
              © {new Date().getFullYear()} Merkato Digital Marketplace Inc. Addis Ababa, Ethiopia.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <NotificationProvider>
          <MainApp />
        </NotificationProvider>
      </CartProvider>
    </AuthProvider>
  );
}
