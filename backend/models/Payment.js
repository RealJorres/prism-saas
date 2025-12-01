const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Student" 
  },
  billing: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Billing" 
  },
  amount: Number,
  method: String,
  txnRef: String,
  provider: String,
  status: { 
    type: String, 
    enum: ["pending","completed","failed"], 
    default: "pending" 
  },
  metadata: mongoose.Schema.Types.Mixed
}, { timestamps: true });

module.exports = mongoose.model("Payment", paymentSchema);
