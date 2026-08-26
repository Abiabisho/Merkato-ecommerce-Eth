import { db } from "../db.js";

export function getWarehouses(req, res) {
  try {
    const { storeId } = req.query;
    let list = db.warehouses;
    if (storeId) {
      list = list.filter(w => w.storeId === storeId);
    }
    
    // Enrich with detailed inventory items in this warehouse
    const enriched = list.map(wh => {
      const warehouseProducts = [];
      db.products.forEach(p => {
        const inv = p.inventories.find(i => i.warehouseId === wh.id);
        if (inv) {
          warehouseProducts.push({
            productId: p.id,
            productTitle: p.title,
            sku: p.sku,
            category: p.category,
            basePrice: p.basePrice,
            stockQty: inv.stockQty,
            lowStockThreshold: inv.lowStockThreshold,
            allocatedQty: inv.allocatedQty || 0,
            isLowStock: inv.stockQty <= inv.lowStockThreshold
          });
        }
      });
      return {
        ...wh,
        itemsCount: warehouseProducts.length,
        items: warehouseProducts,
        lowStockItemsCount: warehouseProducts.filter(i => i.isLowStock).length
      };
    });

    res.json({ success: true, data: enriched });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function updateStock(req, res) {
  try {
    const { productId, warehouseId, stockQty, lowStockThreshold } = req.body;
    if (!productId || !warehouseId) {
      return res.status(400).json({ success: false, message: "productId and warehouseId required" });
    }

    const updatedProduct = db.updateInventoryStock(
      productId,
      warehouseId,
      typeof stockQty === "number" ? stockQty : undefined,
      typeof lowStockThreshold === "number" ? lowStockThreshold : undefined
    );

    res.json({
      success: true,
      message: "Warehouse stock updated successfully",
      data: updatedProduct
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
