// webhook + manual endpoints
const Payment = require("../models/Payment");
const Billing = require("../models/Billing");

exports.webhook = async (req, res) => {
  // Generic webhook handler — adapt to provider payload
  // Example payload { provider, txnRef, status, amount, billingId, studentId }
  const payload = req.body;
  // Simple mapping:
  try {
    const p = await Payment.findOneAndUpdate(
      { txnRef: payload.txnRef },
      { provider: payload.provider, amount: payload.amount, status: payload.status, metadata: payload },
      { upsert: true, new: true }
    );

    if (payload.status === "completed" && payload.billingId) {
      const bill = await Billing.findById(payload.billingId);
      if (bill) {
        bill.balance = (bill.balance || bill.totalAmount) - (payload.amount || 0);
        bill.invoices.push(p._id);
        await bill.save();
      }
    }

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.list = async (req, res) => {
  const payments = await Payment.find().populate("student");
  res.json(payments);
};
