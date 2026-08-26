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
import AliExpressFooter from "./components/AliExpressFooter.jsx";
import CoinsModal from "./components/CoinsModal.jsx";
import WishlistModal from "./components/WishlistModal.jsx";

function MainApp() {
  const { currentUser, isStoreOwner, isSuperAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState("catalog"); // catalog | vendor | admin | tracker
  const [products, setProducts] = useState([]);
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTera, setSelectedTera] = useState("All");

  // Wishlist state (persisted in localStorage)
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("aliexpress_wishlist");
      return saved ? JSON.parse(saved) : ["prod-ali-skull-hat", "prod-ali-diamond-watch-women"];
    } catch {
      return [];
    }
  });

  // Modal States
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isCoinsOpen, setIsCoinsOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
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

  const handleToggleWishlist = (productId) => {
    setWishlist((prev) => {
      let updated;
      if (prev.includes(productId)) {
        updated = prev.filter((id) => id !== productId);
      } else {
        updated = [...prev, productId];
      }
      try {
        localStorage.setItem("aliexpress_wishlist", JSON.stringify(updated));
      } catch (e) {
        console.error("Failed to save wishlist", e);
      }
      return updated;
    });
  };

  const handleOrderPlaced = (order) => {
    setLastPlacedOrder(order);
    setIsTrackerOpen(true);
    fetchAppData();
  };

  return (
    <div className="min-h-screen bg-[#f7f7f7] flex flex-col justify-between text-neutral-900 font-sans">
      <div>
        {/* AliExpress Navigation Bar */}
        <Navbar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenMap={() => setIsMapOpen(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedTera={selectedTera}
          setSelectedTera={setSelectedTera}
          onOpenTracker={() => setIsTrackerOpen(true)}
          onOpenCoinsModal={() => setIsCoinsOpen(true)}
          onOpenWishlistModal={() => setIsWishlistOpen(true)}
          wishlistCount={wishlist.length}
        />

        {/* Dynamic Route View */}
        <main className="pb-12">
          {activeTab === "catalog" && (
            <ProductCatalog
              products={products}
              loading={loading}
              searchQuery={searchQuery}
              selectedTera={selectedTera}
              setSelectedTera={setSelectedTera}
              onOpenProductDetail={(p) => setSelectedProductDetail(p)}
              onOpenMap={() => setIsMapOpen(true)}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              onClaimCoupon={() => setIsCoinsOpen(true)}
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
        onDirectBuy={() => setIsCheckoutOpen(true)}
        isWishlisted={selectedProductDetail ? wishlist.includes(selectedProductDetail.id) : false}
        onToggleWishlist={handleToggleWishlist}
      />

      {/* AliExpress Coins Modal */}
      <CoinsModal
        isOpen={isCoinsOpen}
        onClose={() => setIsCoinsOpen(false)}
      />

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProductIds={wishlist}
        allProducts={products}
        onRemoveFromWishlist={handleToggleWishlist}
        onOpenProductDetail={(p) => setSelectedProductDetail(p)}
      />

      {/* Real-time floating Notification Toast */}
      <NotificationToast />

      {/* Authentic AliExpress Footer */}
      <AliExpressFooter />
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
