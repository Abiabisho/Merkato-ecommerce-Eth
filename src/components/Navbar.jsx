import React, { useState } from "react";
import {
  ShoppingBag,
  ShoppingCart,
  Bell,
  MapPin,
  Store,
  ShieldCheck,
  UserCheck,
  Zap,
  Package,
  Layers,
  Sparkles,
  ChevronDown,
  Check,
  Search,
  Camera,
  Smartphone,
  Coins,
  Heart,
  Tag,
  CreditCard,
  MessageSquare,
  FileText,
  Settings,
  HelpCircle,
  AlertTriangle,
  QrCode,
  Globe,
  SlidersHorizontal,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";
import { useNotifications } from "../context/NotificationContext.jsx";

export default function Navbar({
  activeTab,
  setActiveTab,
  onOpenMap,
  searchQuery,
  setSearchQuery,
  selectedTera,
  setSelectedTera,
  onOpenTracker,
  onOpenCoinsModal,
  onOpenWishlistModal,
  wishlistCount = 0
}) {
  const { currentUser, switchRole, availableUsers, isSuperAdmin, isStoreOwner } = useAuth();
  const { totalItemCount, setIsDrawerOpen } = useCart();
  const {
    notifications,
    unreadCount,
    isDropdownOpen,
    setIsDropdownOpen,
    markAsRead,
    markAllRead,
    triggerFlashDealAlert
  } = useNotifications();

  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isAppQrOpen, setIsAppQrOpen] = useState(false);
  const [isCategoriesMenuOpen, setIsCategoriesMenuOpen] = useState(false);
  const [isCurrencyMenuOpen, setIsCurrencyMenuOpen] = useState(false);

  const teras = [
    { id: "All", label: "All Districts / Teras" },
    { id: "Sebategna", label: "Sebategna (Coffee & Pottery)" },
    { id: "Berbere Tera", label: "Berbere Tera (Spices & Mills)" },
    { id: "Dubai Tera", label: "Dubai Tera (Electronics & Solar)" },
    { id: "Shema Tera", label: "Shema Tera (Habesha Attire & Wigs)" },
    { id: "Military Tera", label: "Military Tera (Leather & Bags)" },
    { id: "Bomb Tera", label: "Bomb Tera (Tools & Hardware)" }
  ];

  const categories = [
    "All",
    "Apparel & Accessories",
    "Beauty & Health",
    "Electronics",
    "Shoes & Bags",
    "Jewelry & Watches",
    "Coffee & Spices"
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200 shadow-xs select-none">
      {/* Top Utility Banner */}
      <div className="bg-[#111] text-neutral-300 text-[11px] py-1 px-4 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-medium">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              AliExpress x Merkato Addis Ababa Official Direct Channel
            </span>
            <span className="hidden md:inline text-neutral-600">|</span>
            <span className="hidden md:inline text-neutral-400">
              Direct Ethiopian Telebirr, CBE Birr & Chapa Settlement • 15% VAT Compliant
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={triggerFlashDealAlert}
              className="flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold transition-colors"
              title="Trigger real-time deal notification"
            >
              <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span>Simulate Flash Drop</span>
            </button>
            <span className="text-neutral-600">|</span>
            <button
              onClick={() => onOpenWishlistModal?.()}
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <Heart className="w-3 h-3 text-red-500 fill-red-500" />
              <span>Wishlist ({wishlistCount})</span>
            </button>
            <span className="text-neutral-600">|</span>
            <button
              onClick={() => onOpenCoinsModal?.()}
              className="flex items-center gap-1 text-yellow-400 font-bold hover:text-yellow-300"
            >
              <Coins className="w-3.5 h-3.5" />
              <span>1,250 Coins</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main AliExpress Header Row */}
      <div className="max-w-7xl mx-auto px-4 py-2.5">
        <div className="flex items-center justify-between gap-3 lg:gap-6">
          {/* AliExpress Brand Logo */}
          <div
            className="flex items-center gap-2 cursor-pointer flex-shrink-0"
            onClick={() => {
              setActiveTab("catalog");
              setSelectedTera("All");
            }}
          >
            <div className="flex items-center tracking-tighter">
              <span className="font-extrabold text-2xl lg:text-3xl text-black font-sans tracking-tight">
                Ali<span className="text-[#ff1e46]">Express</span>
              </span>
              <span className="ml-1.5 px-1.5 py-0.5 text-[9px] font-black uppercase rounded bg-red-600 text-white tracking-widest self-center shadow-2xs">
                ET
              </span>
            </div>
          </div>

          {/* Iconic AliExpress Search Pill Bar */}
          <div className="flex-1 max-w-2xl relative">
            <div className="flex items-center bg-[#f2f2f2] hover:bg-[#eaeaea] focus-within:bg-white border-2 border-transparent focus-within:border-black rounded-full transition-all pl-4 pr-1 py-1 shadow-inner">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Mobile Phones, skull hat, beard oil, boots, solar..."
                className="w-full text-sm bg-transparent outline-none text-neutral-900 placeholder:text-neutral-500 font-normal pr-2"
              />

              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="p-1 text-neutral-400 hover:text-neutral-700 mr-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Camera Visual Search Icon */}
              <button
                type="button"
                className="p-1.5 text-neutral-500 hover:text-black mr-1 transition-colors"
                title="Search by image / product camera"
              >
                <Camera className="w-4 h-4" />
              </button>

              {/* Search Button (Black Pill with Magnifying Glass) */}
              <button
                type="button"
                className="bg-black hover:bg-neutral-800 text-white p-2.5 px-4 rounded-full flex items-center justify-center transition-all flex-shrink-0 shadow-xs"
              >
                <Search className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>

          {/* Right Header Navigation Items */}
          <div className="flex items-center gap-1 sm:gap-4 text-xs">
            {/* Download AliExpress App */}
            <div className="relative hidden xl:block">
              <button
                onMouseEnter={() => setIsAppQrOpen(true)}
                onMouseLeave={() => setIsAppQrOpen(false)}
                className="flex items-center gap-1.5 text-neutral-700 hover:text-black font-medium py-1 px-2 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                <Smartphone className="w-4 h-4 text-neutral-600" />
                <span className="leading-tight text-left">
                  <span className="block text-[10px] text-neutral-400">Download the</span>
                  <span className="font-semibold text-neutral-900">AliExpress app</span>
                </span>
              </button>

              {/* QR Code Hover Popup */}
              <AnimatePresence>
                {isAppQrOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    onMouseEnter={() => setIsAppQrOpen(true)}
                    onMouseLeave={() => setIsAppQrOpen(false)}
                    className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-xl border border-neutral-200 p-3 z-50 text-center"
                  >
                    <div className="bg-neutral-100 p-3 rounded-lg flex items-center justify-center mb-2">
                      <QrCode className="w-24 h-24 text-black" />
                    </div>
                    <p className="font-bold text-xs text-neutral-900">Scan to download</p>
                    <p className="text-[10px] text-neutral-500">Shop on iOS & Android</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Country / Currency Selector (Ethiopia / ETB) */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setIsCurrencyMenuOpen(!isCurrencyMenuOpen)}
                className="flex items-center gap-1 text-neutral-700 hover:text-black font-semibold py-1.5 px-2 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                <span className="text-base">🇪🇹</span>
                <span className="text-xs">EN/ <strong>ETB</strong></span>
                <ChevronDown className="w-3 h-3 text-neutral-500" />
              </button>

              {/* Currency Dropdown */}
              <AnimatePresence>
                {isCurrencyMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute right-0 top-full mt-2 w-52 bg-white rounded-xl shadow-xl border border-neutral-200 p-3 z-50 text-xs"
                  >
                    <div className="font-bold text-neutral-900 mb-2 pb-1 border-b border-neutral-100 flex items-center justify-between">
                      <span>Regional Settings</span>
                      <Globe className="w-3.5 h-3.5 text-neutral-400" />
                    </div>
                    <div className="space-y-2">
                      <div>
                        <span className="text-[10px] text-neutral-400 block font-medium">Ship to</span>
                        <div className="font-semibold text-neutral-800 flex items-center gap-1.5 mt-0.5">
                          <span>🇪🇹</span> Ethiopia (Addis Ababa)
                        </div>
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-400 block font-medium">Currency</span>
                        <div className="font-semibold text-neutral-800 mt-0.5">ETB (Ethiopian Birr - ብር)</div>
                      </div>
                      <div>
                        <span className="text-[10px] text-neutral-400 block font-medium">Language</span>
                        <div className="font-semibold text-neutral-800 mt-0.5">English / አማርኛ</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="p-2 text-neutral-700 hover:text-black rounded-full hover:bg-neutral-100 relative transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-red-600 text-white rounded-full text-[9px] font-bold flex items-center justify-center animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Dropdown */}
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-2xl border border-neutral-200 p-4 z-50"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-red-600" />
                        <span className="font-bold text-sm text-neutral-900">Notifications</span>
                        {unreadCount > 0 && (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-red-100 text-red-700">
                            {unreadCount} new
                          </span>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllRead}
                          className="text-[11px] text-red-600 hover:text-red-700 font-semibold"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>

                    <div className="max-h-72 overflow-y-auto divide-y divide-neutral-100 my-2">
                      {notifications.length === 0 ? (
                        <div className="py-6 text-center text-neutral-400 text-xs">
                          No notifications right now
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            onClick={() => markAsRead(notif.id)}
                            className={`p-2.5 rounded-lg transition-colors cursor-pointer text-xs ${
                              !notif.isRead ? "bg-red-50/60 font-medium" : "hover:bg-neutral-50"
                            }`}
                          >
                            <p className="font-semibold text-neutral-900">{notif.title}</p>
                            <p className="text-[11px] text-neutral-600 mt-0.5">{notif.message}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* User Account / Sign in / Dropdown Menu (Exact match to AliExpress Screenshot) */}
            <div className="relative">
              <button
                onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                className="flex items-center gap-1.5 text-neutral-800 hover:text-black py-1 px-2 rounded-lg hover:bg-neutral-100 transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-neutral-100 border border-neutral-300 flex items-center justify-center overflow-hidden">
                  {currentUser?.avatar ? (
                    <img src={currentUser.avatar} alt="User avatar" className="w-full h-full object-cover" />
                  ) : (
                    <UserCheck className="w-4 h-4 text-neutral-600" />
                  )}
                </div>
                <div className="text-left hidden md:block">
                  <span className="block text-[10px] text-neutral-400 leading-none">Welcome</span>
                  <span className="font-bold text-xs text-neutral-900 leading-tight flex items-center gap-0.5">
                    {currentUser?.name?.split(" ")[0] || "Sign in / Register"}
                    <ChevronDown className="w-3 h-3 text-neutral-400" />
                  </span>
                </div>
              </button>

              {/* Exact AliExpress Dropdown Menu */}
              <AnimatePresence>
                {isAccountMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-2xl border border-neutral-200 py-3 px-3 z-50 text-xs"
                  >
                    {/* Sign in Button & Register */}
                    <div className="pb-3 border-b border-neutral-100 text-center">
                      <button
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          setActiveTab("catalog");
                        }}
                        className="w-full py-2 px-4 rounded-full bg-[#ff1e46] hover:bg-[#e01438] text-white font-bold text-sm shadow-sm transition-all"
                      >
                        {currentUser ? `Logged in: ${currentUser.name}` : "Sign in"}
                      </button>
                      <div className="mt-2 text-center text-neutral-500 text-[11px]">
                        Role: <span className="font-bold text-neutral-900">{currentUser?.role || "BUYER"}</span>
                      </div>
                    </div>

                    {/* AliExpress Menu List Items */}
                    <div className="py-2 space-y-1">
                      <button
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          onOpenTracker();
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-neutral-100 text-neutral-800 font-medium transition-colors text-left"
                      >
                        <Package className="w-4 h-4 text-neutral-500" />
                        <span>My Orders</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          onOpenCoinsModal?.();
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-neutral-100 text-neutral-800 font-medium transition-colors text-left"
                      >
                        <Coins className="w-4 h-4 text-yellow-500" />
                        <div className="flex-1 flex items-center justify-between">
                          <span>My Coins</span>
                          <span className="text-[10px] font-bold bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded-full">
                            1,250 🪙
                          </span>
                        </div>
                      </button>

                      <button
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          setIsDropdownOpen(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-neutral-100 text-neutral-800 font-medium transition-colors text-left"
                      >
                        <MessageSquare className="w-4 h-4 text-neutral-500" />
                        <span>Message Center</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          setIsDrawerOpen(true);
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-neutral-100 text-neutral-800 font-medium transition-colors text-left"
                      >
                        <CreditCard className="w-4 h-4 text-neutral-500" />
                        <span>Payment & Wallets</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          onOpenWishlistModal?.();
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-neutral-100 text-neutral-800 font-medium transition-colors text-left"
                      >
                        <Heart className="w-4 h-4 text-red-500" />
                        <span>Wish List ({wishlistCount})</span>
                      </button>

                      <button
                        onClick={() => {
                          setIsAccountMenuOpen(false);
                          triggerFlashDealAlert();
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-neutral-100 text-neutral-800 font-medium transition-colors text-left"
                      >
                        <Tag className="w-4 h-4 text-neutral-500" />
                        <span>My Coupons</span>
                      </button>
                    </div>

                    <div className="border-t border-neutral-100 pt-2 pb-1 space-y-1">
                      {/* Vendor Switcher */}
                      <button
                        onClick={() => {
                          switchRole("STORE_OWNER");
                          setActiveTab("vendor");
                          setIsAccountMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-amber-50 text-amber-900 font-semibold transition-colors text-left"
                      >
                        <Store className="w-4 h-4 text-amber-600" />
                        <span>Seller / Vendor Log In</span>
                      </button>

                      {/* Super Admin Switcher */}
                      <button
                        onClick={() => {
                          switchRole("SUPER_ADMIN");
                          setActiveTab("admin");
                          setIsAccountMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-purple-50 text-purple-900 font-semibold transition-colors text-left"
                      >
                        <ShieldCheck className="w-4 h-4 text-purple-600" />
                        <span>Super Admin Portal</span>
                      </button>
                    </div>

                    <div className="border-t border-neutral-100 pt-2 space-y-1 text-neutral-500 text-[11px]">
                      <div className="px-2.5 py-1 hover:text-black cursor-pointer">Settings</div>
                      <div className="px-2.5 py-1 hover:text-black cursor-pointer">AliExpress Business</div>
                      <div className="px-2.5 py-1 hover:text-black cursor-pointer">Help Center & Disputes</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Shopping Cart Button */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-black font-bold transition-all relative"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 text-black" />
                {totalItemCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 bg-[#ff1e46] text-white rounded-full text-[10px] font-black flex items-center justify-center">
                    {totalItemCount}
                  </span>
                )}
              </div>
              <span className="font-bold text-xs hidden sm:inline">
                {totalItemCount} <span className="font-normal text-neutral-600">Cart</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* AliExpress Secondary Sub-Navigation Bar */}
      <div className="bg-white border-t border-neutral-100 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto no-scrollbar py-2 text-xs font-semibold text-neutral-700">
          <div className="flex items-center gap-4 sm:gap-6 whitespace-nowrap">
            {/* All Categories Trigger */}
            <div className="relative">
              <button
                onClick={() => setIsCategoriesMenuOpen(!isCategoriesMenuOpen)}
                className="flex items-center gap-1.5 py-1 px-2 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-bold transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>All Categories</span>
                <ChevronDown className="w-3 h-3 text-neutral-500" />
              </button>

              <AnimatePresence>
                {isCategoriesMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="absolute left-0 top-full mt-2 w-60 bg-white rounded-xl shadow-xl border border-neutral-200 p-2 z-50"
                  >
                    <div className="font-bold text-neutral-900 px-2 py-1 text-[11px] uppercase tracking-wider text-neutral-400">
                      Product Categories
                    </div>
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => {
                          setIsCategoriesMenuOpen(false);
                          setActiveTab("catalog");
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg hover:bg-neutral-100 text-xs font-medium text-neutral-800 transition-colors"
                      >
                        {cat}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Filter Navigation Tabs */}
            <button
              onClick={() => {
                setActiveTab("catalog");
                setSelectedTera("All");
              }}
              className={`hover:text-[#ff1e46] transition-colors ${
                activeTab === "catalog" && selectedTera === "All" ? "text-[#ff1e46] font-bold" : ""
              }`}
            >
              Featured Deals
            </button>

            <button
              onClick={() => {
                setActiveTab("catalog");
                setSelectedTera("All");
              }}
              className="text-[#ff1e46] font-bold flex items-center gap-1 hover:opacity-80 transition-opacity"
            >
              <Zap className="w-3.5 h-3.5 fill-[#ff1e46]" />
              SuperDeals
            </button>

            <button
              onClick={() => onOpenCoinsModal?.()}
              className="flex items-center gap-1 text-amber-600 hover:text-amber-700 font-bold"
            >
              <Coins className="w-3.5 h-3.5" />
              Coins & Extra 5% OFF
            </button>

            {/* District Teras Dropdown Selector */}
            <div className="flex items-center gap-1.5">
              <span className="text-neutral-400 text-[11px]">Tera:</span>
              <select
                value={selectedTera}
                onChange={(e) => {
                  setSelectedTera(e.target.value);
                  setActiveTab("catalog");
                }}
                className="bg-neutral-100 hover:bg-neutral-200 border-none rounded-md px-2 py-1 text-xs font-semibold text-neutral-800 focus:outline-none cursor-pointer"
              >
                {teras.map((tera) => (
                  <option key={tera.id} value={tera.id}>
                    {tera.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={onOpenMap}
              className="flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-semibold"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Merkato Stall Map</span>
            </button>
          </div>

          <div className="flex items-center gap-4 flex-shrink-0">
            <button
              onClick={onOpenTracker}
              className="hover:text-black transition-colors font-medium flex items-center gap-1 text-neutral-600"
            >
              <Package className="w-3.5 h-3.5" />
              <span>Track Orders</span>
            </button>
            <span className="text-neutral-300">|</span>
            <span className="text-[11px] text-neutral-500">
              Buyer Protection: <strong className="text-emerald-700">100% Guaranteed</strong>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
