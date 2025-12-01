const mongoose = require("mongoose");

const billItemSchema = new mongoose.Schema({
  description: String,
  amount: Number
}, { _id: false });

const billingSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Student", 
    required: true },
  items: [billItemSchema],
  totalAmount: Number,
  balance: Number,
  dueDate: Date,
  invoices: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Payment" }]
}, { timestamps: true });

module.exports = mongoose.model("Billing", billingSchema);
