import React, { useState, useMemo } from "react";
import {
  ShoppingBag,
  Plus,
  Check,
  Star,
  MapPin,
  Warehouse,
  Flame,
  Filter,
  Layers,
  ArrowUpDown,
  Sparkles,
  Eye,
  AlertCircle,
  Heart,
  Zap,
  Coins
} from "lucide-react";
import { motion } from "motion/react";
import { useCart } from "../context/CartContext.jsx";
import FlashDealsBanner from "./FlashDealsBanner.jsx";

export default function ProductCatalog({
  products,
  loading,
  searchQuery,
  selectedTera,
  setSelectedTera,
  onOpenProductDetail,
  onOpenMap,
  wishlist = [],
  onToggleWishlist,
  onClaimCoupon
}) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [addedItemMap, setAddedItemMap] = useState({});

  const categories = [
    "All",
    "Apparel & Accessories",
    "Beauty & Health",
    "Electronics",
    "Shoes & Bags",
    "Jewelry & Watches",
    "Coffee & Spices"
  ];

  const handleQuickAdd = (product, e) => {
    e.stopPropagation();
    const success = addToCart(product, 1);
    if (success) {
      setAddedItemMap((prev) => ({ ...prev, [product.id]: true }));
      setTimeout(() => {
        setAddedItemMap((prev) => ({ ...prev, [product.id]: false }));
      }, 1500);
    }
  };

  // Filter & Sort Products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
        // Tera sub-market filter
        if (selectedTera !== "All" && p.storeDistrict?.toLowerCase() !== selectedTera?.toLowerCase()) {
          return false;
        }
        // Search query
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          const matchesTitle = p.title.toLowerCase().includes(q);
          const matchesAmharic = p.titleAmharic && p.titleAmharic.includes(q);
          const matchesDesc = p.description?.toLowerCase().includes(q);
          const matchesTera = p.storeDistrict?.toLowerCase().includes(q);
          const matchesCategory = p.category?.toLowerCase().includes(q);
          if (!matchesTitle && !matchesAmharic && !matchesDesc && !matchesTera && !matchesCategory) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") {
          const priceA = a.salePrice || a.basePrice;
          const priceB = b.salePrice || b.basePrice;
          return priceA - priceB;
        }
        if (sortBy === "price-high") {
          const priceA = a.salePrice || a.basePrice;
          const priceB = b.salePrice || b.basePrice;
          return priceB - priceA;
        }
        if (sortBy === "rating") {
          return (b.reviewCount || 0) - (a.reviewCount || 0);
        }
        if (sortBy === "stock") {
          return (b.totalAvailableStock || 0) - (a.totalAvailableStock || 0);
        }
        return 0; // featured
      });
  }, [products, selectedCategory, selectedTera, searchQuery, sortBy]);

  const flashDeals = useMemo(() => {
    return products.filter((p) => p.isFlashDeal);
  }, [products]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-4">
      {/* AliExpress Hero Banner ("Better choices, better prices") */}
      <FlashDealsBanner
        flashProducts={flashDeals}
        onSelectFlashDeal={(prod) => onOpenProductDetail(prod)}
        onClaimCoupon={onClaimCoupon}
      />

      {/* AliExpress Filter & Category Bar */}
      <div className="bg-white rounded-xl p-3 sm:p-4 border border-neutral-200 shadow-2xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-black text-white shadow-xs"
                    : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sorter */}
          <div className="flex items-center gap-2 self-end md:self-auto text-xs">
            <span className="text-neutral-500 font-medium flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" />
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-neutral-50 border border-neutral-200 rounded-lg px-2.5 py-1.5 font-semibold text-neutral-800 focus:outline-none focus:ring-1 focus:ring-black cursor-pointer"
            >
              <option value="featured">Best Match / Popular</option>
              <option value="rating">Top Rated & Orders</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="stock">Warehouse Stock</option>
            </select>
          </div>
        </div>

        {/* Selected Tera / Active Filters Info */}
        {(selectedTera !== "All" || searchQuery || selectedCategory !== "All") && (
          <div className="flex items-center gap-2 pt-2 border-t border-neutral-100 text-xs text-neutral-600">
            <span>Filtering by:</span>
            {selectedCategory !== "All" && (
              <span className="bg-neutral-100 px-2 py-0.5 rounded font-bold text-neutral-900">
                {selectedCategory}
              </span>
            )}
            {selectedTera !== "All" && (
              <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-bold">
                {selectedTera}
              </span>
            )}
            {searchQuery && (
              <span className="bg-blue-100 text-blue-900 px-2 py-0.5 rounded font-bold">
                "{searchQuery}"
              </span>
            )}
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSelectedTera("All");
              }}
              className="text-red-600 hover:underline font-bold text-[11px] ml-auto"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Loading Skeleton */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl p-3 border border-neutral-200 animate-pulse space-y-2">
              <div className="aspect-square bg-neutral-200 rounded-lg" />
              <div className="h-3 bg-neutral-200 rounded w-3/4" />
              <div className="h-3 bg-neutral-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-neutral-200 space-y-4">
          <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center mx-auto text-neutral-400">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900">No products found</h3>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto">
            Try adjusting your search keywords or switching category filters to explore more items.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSelectedTera("All");
            }}
            className="px-5 py-2 bg-black text-white rounded-full text-xs font-bold hover:bg-neutral-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        /* The Exact Signature AliExpress Product Grid from Screenshot */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            const isAdded = !!addedItemMap[product.id];
            const currentPrice = Number(product.salePrice || product.basePrice);

            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                key={product.id}
                onClick={() => onOpenProductDetail(product)}
                className="bg-white rounded-2xl p-2.5 sm:p-3 border border-neutral-200/90 hover:border-neutral-400 hover:shadow-lg transition-all duration-200 flex flex-col justify-between cursor-pointer group relative"
              >
                {/* Product Image Container */}
                <div className="relative aspect-square rounded-xl overflow-hidden bg-neutral-100 mb-2">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />

                  {/* Wishlist Heart Toggle (Top Right) */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onToggleWishlist) onToggleWishlist(product.id);
                    }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-neutral-600 hover:text-red-600 hover:bg-white shadow-xs transition-all"
                    title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <Heart
                      className={`w-4 h-4 ${isWishlisted ? "fill-red-600 text-red-600" : ""}`}
                    />
                  </button>

                  {/* Flash Deal / SuperDeal Red Ribbon */}
                  {product.isFlashDeal && (
                    <span className="absolute top-2 left-2 bg-[#ff1e46] text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded shadow-xs">
                      SuperDeal
                    </span>
                  )}

                  {/* Floating Circular Black Quick Add Button (+) on Bottom Right */}
                  <button
                    onClick={(e) => handleQuickAdd(product, e)}
                    className={`absolute bottom-2 right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shadow-md transition-all z-10 ${
                      isAdded
                        ? "bg-emerald-600 text-white scale-110"
                        : "bg-black hover:bg-neutral-800 text-white active:scale-90"
                    }`}
                    title="Quick add to cart"
                  >
                    {isAdded ? (
                      <Check className="w-4 h-4 stroke-[3]" />
                    ) : (
                      <Plus className="w-4 h-4 stroke-[2.5]" />
                    )}
                  </button>
                </div>

                {/* Product Details Section */}
                <div className="space-y-1 flex-1 flex flex-col justify-between">
                  {/* Title (2-Line Clamped) */}
                  <h3 className="text-xs font-medium text-neutral-900 group-hover:text-[#ff1e46] line-clamp-2 leading-snug transition-colors">
                    {product.title}
                  </h3>

                  {/* Star Rating & Reviews Count (e.g. ★★★★★ (491)) */}
                  <div className="flex items-center gap-1 text-[11px] text-neutral-500 pt-0.5">
                    <div className="flex items-center text-amber-500">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-2.5 h-2.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-medium text-neutral-500">
                      ({product.reviewCount || 100}+)
                    </span>
                  </div>

                  {/* Prominent ETB Price */}
                  <div className="pt-1">
                    <div className="flex items-baseline gap-1">
                      <span className="text-sm sm:text-base font-black text-black tracking-tight">
                        ETB{currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>

                    {/* Original Base Price if on sale */}
                    {product.salePrice && product.basePrice > product.salePrice && (
                      <span className="text-[10px] text-neutral-400 line-through">
                        ETB{Number(product.basePrice).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    )}
                  </div>

                  {/* Savings / Coin / Promo Tag Badges underneath (Exact from Screenshot) */}
                  <div className="pt-0.5 space-y-0.5 text-[10px]">
                    {product.savingsText && (
                      <div className="font-bold text-[#ff1e46] truncate">
                        {product.savingsText}
                      </div>
                    )}

                    {product.coinDiscount && (
                      <div className="text-amber-600 font-bold flex items-center gap-1 truncate">
                        <Coins className="w-2.5 h-2.5 flex-shrink-0" />
                        <span>{product.coinDiscount}</span>
                      </div>
                    )}

                    <div className="text-[9px] text-neutral-400 flex items-center justify-between pt-1">
                      <span>{product.storeDistrict || "Addis Merkato"}</span>
                      <span className="text-emerald-700 font-semibold">15% VAT Inc.</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
