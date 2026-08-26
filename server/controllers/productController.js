import { db } from "../db.js";

export function getProducts(req, res) {
  try {
    const { category, districtTera, storeId, search, isFlashDeal } = req.query;
    const products = db.getProducts({
      category: category || "All",
      districtTera: districtTera || "All",
      storeId,
      search,
      isFlashDeal: isFlashDeal === "true"
    });
    res.json({ success: true, data: products, total: products.length });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function getProductById(req, res) {
  try {
    const { id } = req.params;
    const product = db.getProductById(id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function getFlashDeals(req, res) {
  try {
    const products = db.getProducts({ isFlashDeal: true });
    res.json({
      success: true,
      data: products,
      expiresInSeconds: 3600 * 8, // 8 hours daily flash sale
      merkatotimezone: "Africa/Addis_Ababa"
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
