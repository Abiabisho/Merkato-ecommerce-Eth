import { db } from "../db.js";

export function initiatePayment(req, res) {
  try {
    const { orderId, amount, provider, phone } = req.body;
    const order = db.orders.find(o => o.id === orderId || o.orderNumber === orderId);

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    let payload = {};
    const refCode = `ETH-${provider.slice(0, 3)}-${Math.floor(100000 + Math.random() * 900000)}`;

    if (provider === "TELEBIRR") {
      payload = {
        provider: "TELEBIRR",
        ussdPrompt: `*127*${Math.round(amount)}#`,
        qrPayload: `telebirr://pay?receiver=MERKATO_ET_MERCHANT&amount=${amount}&ref=${refCode}`,
        reference: refCode,
        instructions: "Open your Telebirr app or dial *127# to confirm transaction with your 6-digit Telebirr PIN."
      };
    } else if (provider === "CBE_BIRR") {
      payload = {
        provider: "CBE_BIRR",
        accountNumber: "1000 2938 48291 (Commercial Bank of Ethiopia - Merkato Branch)",
        accountName: "Merkato Central Marketplace Operations",
        reference: `CBE-${refCode}`,
        instructions: "Transfer to CBE Account 1000 2938 48291 and enter your 10-digit transaction ID or upload screenshot."
      };
    } else if (provider === "CHAPA") {
      payload = {
        provider: "CHAPA",
        checkoutUrl: `https://checkout.chapa.co/mock-pay/${refCode}`,
        reference: `CHP-${refCode}`,
        instructions: "Redirecting to secured Chapa payment gateway (Supports CBE, Awash, Dashen, Amole, Visa, Mastercard)."
      };
    } else {
      payload = {
        provider: "CASH_ON_DELIVERY",
        pickupCode: `STALL-PICKUP-${Math.floor(1000 + Math.random() * 9000)}`,
        reference: refCode,
        instructions: "Pay with Cash or Telebirr upon physical delivery or when collecting at the Merkato stall."
      };
    }

    res.json({
      success: true,
      message: `${provider} payment initialized`,
      data: payload
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export function verifyPayment(req, res) {
  try {
    const { orderId, transactionRef, status } = req.body;
    const order = db.orders.find(o => o.id === orderId || o.orderNumber === orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found" });
    }

    order.paymentStatus = status || "APPROVED";
    order.paymentProofRef = transactionRef || order.paymentProofRef;
    if (order.status === "SUBMITTED" && status === "APPROVED") {
      order.status = "VENDOR_VERIFICATION";
    }

    db.addNotification({
      userId: order.buyerId,
      role: "BUYER",
      title: `💰 Payment Verified: ETB ${order.totalAmount.toLocaleString()}`,
      message: `Your ${order.paymentMethod} payment for order #${order.orderNumber} is confirmed.`,
      type: "PAYMENT_VERIFIED"
    });

    res.json({
      success: true,
      message: "Payment successfully verified",
      data: order
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
