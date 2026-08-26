import { db } from "../db.js";

export function getNotifications(req, res) {
  try {
    const { role, storeId, userId } = req.query;
    const notifications = db.getNotifications({ role, storeId, userId });
    const unreadCount = notifications.filter(n => !n.isRead).length;
    res.json({
      success: true,
      data: notifications,
      unreadCount
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function markAsRead(req, res) {
  try {
    const { id } = req.params;
    const updated = db.markNotificationRead(id);
    res.json({ success: true, data: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function markAllRead(req, res) {
  try {
    const { role, userId } = req.body;
    db.markAllNotificationsRead(role, userId);
    res.json({ success: true, message: "All notifications marked as read" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function triggerSimulatedDeal(req, res) {
  try {
    const notif = db.addNotification({
      role: "BUYER",
      title: "🔥 Special Merkato Flash Drop!",
      message: "Direct from Berbere Tera: 25% price drop on Gourmet Shiro & Mitmita sets for the next 2 hours.",
      type: "FLASH_DEAL"
    });
    res.json({ success: true, data: notif });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
