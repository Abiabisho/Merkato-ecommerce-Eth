import React from "react";
import {
  ShoppingBag,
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
  Search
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
  onOpenTracker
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

  const [isRoleMenuOpen, setIsRoleMenuOpen] = React.useState(false);

  const teras = [
    { id: "All", label: "All Teras (ሙሉ መርካቶ)" },
    { id: "Sebategna", label: "Sebategna (Coffee & Pottery)" },
    { id: "Berbere Tera", label: "Berbere Tera (Spices)" },
    { id: "Dubai Tera", label: "Dubai Tera (Electronics)" },
    { id: "Shema Tera", label: "Shema Tera (Textiles)" },
    { id: "Military Tera", label: "Military Tera (Leather)" },
    { id: "Bomb Tera", label: "Bomb Tera (Tools & Hardware)" }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs">
      {/* Top Utility Banner - Ethiopian Cultural Ribbon */}
      <div className="bg-gradient-to-r from-emerald-800 via-amber-600 to-red-700 text-white text-xs py-1 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between font-medium">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
              መርካቶ ኦንላይን (Merkato Addis Ababa) — Open 6 AM – 8 PM EAT
            </span>
            <span className="hidden md:inline text-amber-200">|</span>
            <span className="hidden md:inline text-stone-100">
              Live Multi-Warehouse Inventory & Direct Telebirr / CBE Checkout
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={triggerFlashDealAlert}
              className="flex items-center gap-1 hover:text-amber-200 transition-colors text-xs font-semibold underline underline-offset-2"
              title="Test simulated real-time flash deal alert"
            >
              <Zap className="w-3.5 h-3.5 text-amber-300" />
              Simulate Flash Drop
            </button>
            <span className="text-stone-300">|</span>
            <span className="text-amber-200 font-bold">15% VAT Included</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab("catalog")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-amber-800 text-white flex items-center justify-center shadow-md font-serif font-black text-xl tracking-wider">
              M
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-black text-xl text-stone-900 tracking-tight">
                  MERKATO
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-amber-100 text-amber-900 border border-amber-300">
                  ADDIS
                </span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium -mt-0.5">
                Africa's Largest Open-Air Market • Digital Hub
              </p>
            </div>
          </div>

          {/* Search Bar with Tera Selection */}
          <div className="hidden lg:flex flex-1 max-w-lg items-center relative">
            <div className="relative w-full">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search coffee, berbere, Habesha kemis, tools, solar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-24 py-2 text-sm bg-stone-100/80 hover:bg-stone-100 focus:bg-white border border-stone-200 rounded-full focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all placeholder:text-stone-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-stone-400 hover:text-stone-700 bg-stone-200 rounded-full w-4 h-4 flex items-center justify-center"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Action Tools & Tabs */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Interactive Map Button */}
            <button
              onClick={onOpenMap}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 transition-all shadow-2xs"
              title="Open Interactive Addis Merkato Stall Map"
            >
              <MapPin className="w-4 h-4 text-amber-700" />
              <span className="hidden sm:inline">Merkato Map</span>
            </button>

            {/* My Orders Button */}
            <button
              onClick={onOpenTracker}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all border ${
                activeTab === "tracker"
                  ? "bg-stone-900 text-white border-stone-900 shadow-sm"
                  : "bg-white text-stone-700 hover:bg-stone-100 border-stone-200"
              }`}
            >
              <Package className="w-4 h-4 text-stone-600" />
              <span className="hidden sm:inline">Track Orders</span>
            </button>

            {/* Vendor / Super Admin Dashboard Links */}
            {isStoreOwner && (
              <button
                onClick={() => setActiveTab("vendor")}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all border ${
                  activeTab === "vendor"
                    ? "bg-amber-700 text-white border-amber-700 shadow-sm"
                    : "bg-amber-50 text-amber-900 hover:bg-amber-100 border-amber-200"
                }`}
              >
                <Store className="w-4 h-4 text-amber-700" />
                <span className="hidden md:inline">Vendor Center</span>
              </button>
            )}

            {isSuperAdmin && (
              <button
                onClick={() => setActiveTab("admin")}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all border ${
                  activeTab === "admin"
                    ? "bg-purple-700 text-white border-purple-700 shadow-sm"
                    : "bg-purple-50 text-purple-900 hover:bg-purple-100 border-purple-200"
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-purple-700" />
                <span className="hidden md:inline">Admin Hub</span>
              </button>
            )}

            {/* Notification Center Trigger */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="relative p-2 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 border border-stone-200 transition-colors"
                title="Notifications"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-xs border-2 border-white"
                  >
                    {unreadCount}
                  </motion.span>
                )}
              </button>

              {/* Notification Popover Dropdown */}
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-stone-200 overflow-hidden z-50"
                  >
                    <div className="p-3.5 bg-stone-50 border-b border-stone-200 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Bell className="w-4 h-4 text-amber-700" />
                        <span className="font-bold text-sm text-stone-900">Merkato Live Alerts</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">
                          {unreadCount} New
                        </span>
                      </div>
                      {unreadCount > 0 && (
                        <button
                          onClick={markAllRead}
                          className="text-xs font-semibold text-amber-700 hover:text-amber-900 hover:underline"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>

                    <div className="max-h-80 overflow-y-auto divide-y divide-stone-100">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-stone-400 text-xs">
                          No recent alerts or order updates.
                        </div>
                      ) : (
                        notifications.map((notif) => (
                          <div
                            key={notif.id}
                            onClick={() => markAsRead(notif.id)}
                            className={`p-3.5 hover:bg-stone-50/80 transition-colors cursor-pointer flex gap-3 ${
                              !notif.isRead ? "bg-amber-50/40" : ""
                            }`}
                          >
                            <div className="mt-0.5">
                              {notif.type === "LOW_STOCK" ? (
                                <div className="w-7 h-7 rounded-lg bg-red-100 text-red-700 flex items-center justify-center">
                                  <Layers className="w-3.5 h-3.5" />
                                </div>
                              ) : notif.type === "FLASH_DEAL" ? (
                                <div className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                                  <Zap className="w-3.5 h-3.5" />
                                </div>
                              ) : (
                                <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                                  <Package className="w-3.5 h-3.5" />
                                </div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-1">
                                <h4 className="text-xs font-bold text-stone-900 truncate">
                                  {notif.title}
                                </h4>
                                {!notif.isRead && (
                                  <span className="w-2 h-2 rounded-full bg-amber-600 flex-shrink-0" />
                                )}
                              </div>
                              <p className="text-xs text-stone-600 mt-0.5 line-clamp-2">
                                {notif.message}
                              </p>
                              <span className="text-[10px] text-stone-400 mt-1 block">
                                {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Shopping Cart Drawer Button */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-900 text-white hover:bg-stone-800 transition-colors shadow-xs"
            >
              <ShoppingBag className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-bold hidden sm:inline">Cart</span>
              {totalItemCount > 0 && (
                <motion.span
                  key={totalItemCount}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="bg-amber-500 text-stone-950 font-black text-xs px-2 py-0.5 rounded-full"
                >
                  {totalItemCount}
                </motion.span>
              )}
            </button>

            {/* Quick RBAC Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
                className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-xl border border-stone-200 hover:bg-stone-100 transition-colors"
                title="Switch Active Persona / Role"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-stone-300"
                />
                <div className="text-left hidden lg:block">
                  <div className="text-xs font-bold text-stone-900 line-clamp-1">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-stone-500 font-medium">
                    {currentUser.role.replace(/_/g, " ")}
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
              </button>

              {/* Persona Dropdown Menu */}
              <AnimatePresence>
                {isRoleMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-stone-200 p-2 z-50"
                  >
                    <div className="px-3 py-2 text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                      Role-Based Access Control (RBAC)
                    </div>
                    <div className="space-y-1">
                      {availableUsers.map((user) => {
                        const isSelected = user.id === currentUser.id;
                        return (
                          <button
                            key={user.id}
                            onClick={() => {
                              switchRole(user.id);
                              setIsRoleMenuOpen(false);
                              if (user.role === "STORE_OWNER") setActiveTab("vendor");
                              else if (user.role === "SUPER_ADMIN") setActiveTab("admin");
                              else setActiveTab("catalog");
                            }}
                            className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors ${
                              isSelected
                                ? "bg-amber-50/80 border border-amber-200"
                                : "hover:bg-stone-100"
                            }`}
                          >
                            <div className="flex items-center gap-2.5">
                              <img
                                src={user.avatar}
                                alt={user.name}
                                className="w-8 h-8 rounded-lg object-cover"
                              />
                              <div>
                                <div className="text-xs font-bold text-stone-900">
                                  {user.name}
                                </div>
                                <div className="text-[10px] text-stone-500">
                                  {user.roleLabel}
                                </div>
                              </div>
                            </div>
                            {isSelected && (
                              <Check className="w-4 h-4 text-amber-700" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* District Tera Selector Bar */}
        <div className="mt-3 pt-2 border-t border-stone-100 flex items-center gap-2 overflow-x-auto no-scrollbar">
          <span className="text-xs font-bold text-stone-500 whitespace-nowrap flex items-center gap-1 pl-1">
            <Store className="w-3.5 h-3.5 text-amber-700" />
            Teras:
          </span>
          {teras.map((t) => {
            const isSelected = selectedTera === t.id;
            return (
              <button
                key={t.id}
                onClick={() => {
                  setSelectedTera(t.id);
                  if (activeTab !== "catalog") setActiveTab("catalog");
                }}
                className={`px-3 py-1 text-xs font-semibold rounded-full whitespace-nowrap transition-all ${
                  isSelected
                    ? "bg-amber-700 text-white shadow-xs"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
