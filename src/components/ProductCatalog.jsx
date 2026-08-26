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
  AlertCircle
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
  onOpenMap
}) {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [addedItemMap, setAddedItemMap] = useState({});

  const categories = [
    "All",
    "Coffee & Spices",
    "Traditional Textiles",
    "Electronics",
    "Leather & Crafts",
    "Hardware"
  ];

  const handleQuickAdd = (product, e) => {
    e.stopPropagation();
    const success = addToCart(product, 1);
    if (success) {
      setAddedItemMap(prev => ({ ...prev, [product.id]: true }));
      setTimeout(() => {
        setAddedItemMap(prev => ({ ...prev, [product.id]: false }));
      }, 1800);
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
          const matchesDesc = p.description.toLowerCase().includes(q);
          const matchesTera = p.storeDistrict?.toLowerCase().includes(q);
          if (!matchesTitle && !matchesAmharic && !matchesDesc && !matchesTera) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === "price-low") {
          const priceA = a.salePrice && a.isFlashDeal ? a.salePrice : a.basePrice;
          const priceB = b.salePrice && b.isFlashDeal ? b.salePrice : b.basePrice;
          return priceA - priceB;
        }
        if (sortBy === "price-high") {
          const priceA = a.salePrice && a.isFlashDeal ? a.salePrice : a.basePrice;
          const priceB = b.salePrice && b.isFlashDeal ? b.salePrice : b.basePrice;
          return priceB - priceA;
        }
        if (sortBy === "stock") {
          return b.totalAvailableStock - a.totalAvailableStock;
        }
        return 0; // featured default
      });
  }, [products, selectedCategory, selectedTera, searchQuery, sortBy]);

  const flashDeals = useMemo(() => {
    return products.filter((p) => p.isFlashDeal);
  }, [products]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Limited-Time Flash Deals Banner (Module E) */}
      <FlashDealsBanner
        flashProducts={flashDeals}
        onSelectFlashDeal={(prod) => onOpenProductDetail(prod)}
      />

      {/* Filter and Control Bar */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-amber-800 text-white shadow-xs"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 self-end md:self-auto">
            <span className="text-xs text-stone-500 font-medium flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" />
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-1.5 font-medium text-stone-700 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500"
            >
              <option value="featured">Featured / Best Sellers</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="stock">Warehouse Stock Level</option>
            </select>
          </div>
        </div>

        {/* Active Filter Indicators */}
        {(selectedCategory !== "All" || selectedTera !== "All" || searchQuery) && (
          <div className="flex items-center gap-2 pt-2 border-t border-stone-100 text-xs text-stone-500 flex-wrap">
            <span>Active filters:</span>
            {selectedCategory !== "All" && (
              <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-medium flex items-center gap-1">
                {selectedCategory}
                <button onClick={() => setSelectedCategory("All")} className="hover:text-red-700">×</button>
              </span>
            )}
            {selectedTera !== "All" && (
              <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-medium flex items-center gap-1">
                {selectedTera}
                <button onClick={() => setSelectedTera("All")} className="hover:text-red-700">×</button>
              </span>
            )}
            {searchQuery && (
              <span className="px-2 py-0.5 rounded-md bg-stone-200 text-stone-800 font-medium">
                "{searchQuery}"
              </span>
            )}
            <span className="text-stone-400 text-xs ml-auto font-semibold">
              Showing {filteredProducts.length} Items
            </span>
          </div>
        )}
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div
              key={n}
              className="bg-white rounded-3xl p-4 border border-stone-200 animate-pulse space-y-3"
            >
              <div className="w-full h-48 bg-stone-200 rounded-2xl" />
              <div className="h-4 bg-stone-200 rounded-md w-3/4" />
              <div className="h-3 bg-stone-200 rounded-md w-1/2" />
              <div className="h-8 bg-stone-200 rounded-xl" />
            </div>
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 max-w-md mx-auto space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center mx-auto">
            <Filter className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-stone-900 font-serif">
            No products found
          </h3>
          <p className="text-xs text-stone-500">
            Try adjusting your search query or selecting "All Teras" to view the complete catalog.
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSelectedTera("All");
            }}
            className="px-4 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isAdded = addedItemMap[product.id];
            const isDiscounted = product.isFlashDeal && product.salePrice;
            const currentPrice = isDiscounted ? product.salePrice : product.basePrice;
            const discountPercent = isDiscounted
              ? Math.round(((product.basePrice - product.salePrice) / product.basePrice) * 100)
              : 0;

            return (
              <motion.div
                layout
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                key={product.id}
                onClick={() => onOpenProductDetail(product)}
                className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden hover:shadow-xl hover:border-amber-400 transition-all flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />

                    {/* Flash Deal Badge */}
                    {isDiscounted && (
                      <span className="absolute top-3 left-3 bg-red-600 text-white text-[11px] font-black px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1">
                        <Flame className="w-3 h-3" />
                        Save {discountPercent}%
                      </span>
                    )}

                    {/* Tera Sub-Market Pin Badge */}
                    <span className="absolute bottom-3 left-3 bg-stone-900/85 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-md flex items-center gap-1 shadow-sm">
                      <MapPin className="w-3 h-3 text-amber-400" />
                      {product.storeDistrict}
                    </span>

                    {/* Stock Alert Warning Badge */}
                    {product.hasLowStock && (
                      <span className="absolute top-3 right-3 bg-amber-500/95 text-stone-950 text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs">
                        Low Stock
                      </span>
                    )}

                    {/* Quick View Overlay on Hover */}
                    <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                      <span className="px-3 py-1.5 rounded-full bg-white/90 text-stone-900 text-xs font-bold shadow-md flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        Inspect Details
                      </span>
                    </div>
                  </div>

                  {/* Content Container */}
                  <div className="p-4 space-y-2">
                    {/* Category & Rating */}
                    <div className="flex items-center justify-between text-[11px] text-stone-500">
                      <span className="font-semibold text-amber-800">
                        {product.category}
                      </span>
                      <div className="flex items-center gap-1 text-stone-700 font-bold">
                        <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                        <span>{product.storeRating}</span>
                      </div>
                    </div>

                    {/* Title (English + Amharic subtitle) */}
                    <div>
                      <h3 className="text-sm font-bold text-stone-900 line-clamp-2 leading-snug group-hover:text-amber-900 transition-colors">
                        {product.title}
                      </h3>
                      {product.titleAmharic && (
                        <p className="text-[11px] text-stone-400 font-medium line-clamp-1 mt-0.5 font-serif">
                          {product.titleAmharic}
                        </p>
                      )}
                    </div>

                    {/* Stall & Warehouse Location */}
                    <div className="flex items-center gap-1 text-[11px] text-stone-500 pt-1">
                      <Warehouse className="w-3 h-3 text-stone-400 flex-shrink-0" />
                      <span className="truncate">{product.storeStall}</span>
                    </div>

                    {/* Order Limits Badge (Module D) */}
                    <div className="flex items-center gap-2 pt-1">
                      {product.maxOrderLimit && product.maxOrderLimit <= 3 && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200 font-semibold">
                          Max {product.maxOrderLimit} / customer
                        </span>
                      )}
                      {product.minOrderLimit && product.minOrderLimit > 1 && (
                        <span className="text-[10px] px-2 py-0.5 rounded bg-purple-50 text-purple-900 border border-purple-200 font-semibold">
                          Wholesale (Min {product.minOrderLimit})
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Footer: Price & Add to Cart */}
                <div className="p-4 pt-0">
                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-black text-stone-950 font-serif">
                          ETB {currentPrice.toLocaleString()}
                        </span>
                        {isDiscounted && (
                          <span className="text-xs text-stone-400 line-through">
                            ETB {product.basePrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-stone-400 font-medium block">
                        +15% VAT at checkout
                      </span>
                    </div>

                    {/* Quick Add Button */}
                    <motion.button
                      whileTap={{ scale: 0.92 }}
                      onClick={(e) => handleQuickAdd(product, e)}
                      disabled={product.totalAvailableStock <= 0}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                        product.totalAvailableStock <= 0
                          ? "bg-stone-200 text-stone-400 cursor-not-allowed"
                          : isAdded
                          ? "bg-emerald-700 text-white"
                          : "bg-amber-700 text-white hover:bg-amber-800 active:bg-amber-900"
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : product.totalAvailableStock <= 0 ? (
                        <span>Out of Stock</span>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </>
                      )}
                    </motion.button>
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
