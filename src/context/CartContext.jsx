import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const DELIVERY_ZONES = [
  { id: "zone-stall", name: "Merkato In-Store Stall Pickup", fee: 0, time: "Ready in 30 mins" },
  { id: "zone-piassa", name: "Piassa / Arada / Churchill", fee: 100, time: "1 - 2 Hours" },
  { id: "zone-mexico", name: "Mexico / Lideta / Sarbet", fee: 120, time: "2 - 3 Hours" },
  { id: "zone-kazanchis", name: "Kazanchis / ECA Area", fee: 150, time: "2 - 3 Hours" },
  { id: "zone-bole", name: "Bole (Medhanialem, Atlas)", fee: 180, time: "2 - 4 Hours" },
  { id: "zone-cmc", name: "CMC / Summit / Ayat / Megenagna", fee: 250, time: "3 - 5 Hours" },
  { id: "zone-kality", name: "Kality / Lebu / Jemo / Akaki", fee: 280, time: "3 - 6 Hours" }
];

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem("merkato_cart_items");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState(DELIVERY_ZONES[4]); // Bole default
  const [cartAlert, setCartAlert] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem("merkato_cart_items", JSON.stringify(items));
    } catch (e) {
      console.error("Failed to save cart to localStorage", e);
    }
  }, [items]);

  const showCartWarning = (msg) => {
    setCartAlert(msg);
    setTimeout(() => setCartAlert(null), 4000);
  };

  const addToCart = (product, quantity = 1, warehouseId = null) => {
    // Check if product already in cart
    const existingIndex = items.findIndex(i => i.productId === product.id);
    const currentQtyInCart = existingIndex > -1 ? items[existingIndex].quantity : 0;
    const targetQty = currentQtyInCart + quantity;

    // Check Max order limit constraint (Module D)
    if (product.maxOrderLimit && targetQty > product.maxOrderLimit) {
      showCartWarning(`Limit exceeded: Maximum allowed for "${product.title}" is ${product.maxOrderLimit} units per customer.`);
      return false;
    }

    // Check Stock availability (Module C)
    const availableStock = product.totalAvailableStock !== undefined ? product.totalAvailableStock : 99;
    if (targetQty > availableStock) {
      showCartWarning(`Insufficient stock: Only ${availableStock} units available in Merkato warehouses.`);
      return false;
    }

    // Determine target warehouse
    const targetWarehouse = warehouseId || (product.inventories && product.inventories[0]?.warehouseId) || "wh-sb-01";

    const unitPrice = product.salePrice && product.isFlashDeal ? product.salePrice : product.basePrice;

    if (existingIndex > -1) {
      const newItems = [...items];
      newItems[existingIndex].quantity = targetQty;
      setItems(newItems);
    } else {
      // Check min order limit for wholesale items
      const initialQty = product.minOrderLimit && quantity < product.minOrderLimit ? product.minOrderLimit : quantity;
      setItems(prev => [
        ...prev,
        {
          productId: product.id,
          title: product.title,
          titleAmharic: product.titleAmharic,
          category: product.category,
          unitPrice,
          basePrice: product.basePrice,
          salePrice: product.salePrice,
          isFlashDeal: product.isFlashDeal,
          imageUrl: product.imageUrl,
          storeId: product.storeId,
          storeName: product.storeName || "Merkato Store",
          storeStall: product.storeStall || "Merkato",
          warehouseId: targetWarehouse,
          quantity: initialQty,
          maxOrderLimit: product.maxOrderLimit || 10,
          minOrderLimit: product.minOrderLimit || 1,
          totalAvailableStock: availableStock
        }
      ]);
    }

    setIsDrawerOpen(true);
    return true;
  };

  const updateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems(prev =>
      prev.map(item => {
        if (item.productId === productId) {
          // Check limits
          if (item.maxOrderLimit && newQty > item.maxOrderLimit) {
            showCartWarning(`Max limit for this item is ${item.maxOrderLimit} units.`);
            return item;
          }
          if (item.minOrderLimit && newQty < item.minOrderLimit) {
            showCartWarning(`Wholesale minimum requirement is ${item.minOrderLimit} units.`);
            return item;
          }
          if (item.totalAvailableStock && newQty > item.totalAvailableStock) {
            showCartWarning(`Only ${item.totalAvailableStock} items currently available in stock.`);
            return item;
          }
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId) => {
    setItems(prev => prev.filter(i => i.productId !== productId));
  };

  const clearCart = () => {
    setItems([]);
  };

  // Calculations
  const totalItemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + (i.unitPrice * i.quantity), 0);
  const vatAmount = Math.round(subtotal * 0.15 * 100) / 100; // 15% Ethiopian VAT
  const deliveryFee = selectedZone ? selectedZone.fee : 0;
  const grandTotal = Math.round((subtotal + vatAmount + deliveryFee) * 100) / 100;

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        setIsDrawerOpen,
        selectedZone,
        setSelectedZone,
        deliveryZones: DELIVERY_ZONES,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItemCount,
        subtotal,
        vatAmount,
        deliveryFee,
        grandTotal,
        cartAlert
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
