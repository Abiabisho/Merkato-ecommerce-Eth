import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const MOCK_USERS = [
  {
    id: "user-buyer-01",
    email: "dawit@merkato.et",
    name: "Dawit Yohannes",
    phone: "+251 94 567 8901",
    role: "BUYER",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    roleLabel: "Buyer / Customer",
    badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-300"
  },
  {
    id: "user-store-owner-01",
    email: "alemayehu@abyssiniacoffee.et",
    name: "Alemayehu Tadesse",
    phone: "+251 92 345 6789",
    role: "STORE_OWNER",
    storeId: "store-abyssinia-coffee",
    storeName: "Abyssinia Specialty Coffee & Clay Crafts",
    stall: "Sebategna (Stall #SB-402)",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    roleLabel: "Vendor (Sebategna Coffee)",
    badgeColor: "bg-amber-100 text-amber-800 border-amber-300"
  },
  {
    id: "user-store-owner-02",
    email: "selam@merkatospice.et",
    name: "Selamawit Haile",
    phone: "+251 93 456 7890",
    role: "STORE_OWNER",
    storeId: "store-merkato-spices",
    storeName: "Merkato Spice Heritage & Berbere Mill",
    stall: "Berbere Tera (Stall #BB-118)",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    roleLabel: "Vendor (Berbere Tera Spices)",
    badgeColor: "bg-orange-100 text-orange-800 border-orange-300"
  },
  {
    id: "user-super-admin-01",
    email: "admin@merkato.et",
    name: "Abebe Kebede",
    phone: "+251 91 123 4567",
    role: "SUPER_ADMIN",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    roleLabel: "Merkato Super Admin",
    badgeColor: "bg-purple-100 text-purple-800 border-purple-300"
  }
];

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("merkato_active_user");
    return saved ? JSON.parse(saved) : MOCK_USERS[0];
  });

  const [availableUsers] = useState(MOCK_USERS);

  useEffect(() => {
    localStorage.setItem("merkato_active_user", JSON.stringify(currentUser));
  }, [currentUser]);

  const switchRole = (roleOrUserId) => {
    const matched = MOCK_USERS.find(
      u => u.id === roleOrUserId || u.role === roleOrUserId
    );
    if (matched) {
      setCurrentUser(matched);
    }
  };

  const isSuperAdmin = currentUser?.role === "SUPER_ADMIN";
  const isStoreOwner = currentUser?.role === "STORE_OWNER";
  const isBuyer = currentUser?.role === "BUYER";

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        availableUsers,
        switchRole,
        isSuperAdmin,
        isStoreOwner,
        isBuyer
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
