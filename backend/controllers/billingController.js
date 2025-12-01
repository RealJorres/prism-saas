const Billing = require("../models/Billing");
const Payment = require("../models/Payment");

exports.create = async (req, res) => {
  const b = await Billing.create(req.body);
  b.totalAmount = b.items.reduce((s,i) => s + (i.amount||0), 0);
  b.balance = b.totalAmount;
  await b.save();
  res.json(b);
};

exports.getForStudent = async (req, res) => {
  const bills = await Billing.find({ student: req.params.studentId });
  res.json(bills);
};

exports.applyPayment = async (req, res) => {
  // create payment and reduce balance
  const { billingId, amount, method, txnRef } = req.body;
  const p = await Payment.create({ billing: billingId, amount, method, txnRef, status: "completed" });
  const bill = await Billing.findById(billingId);
  bill.balance = (bill.balance || bill.totalAmount) - amount;
  bill.invoices.push(p._id);
  await bill.save();
  res.json({ payment: p, billing: bill });
};
