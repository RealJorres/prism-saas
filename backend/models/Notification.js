const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  to: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  },
  title: String,
  message: String,
  payload: mongoose.Schema.Types.Mixed,
  readAt: Date
}, { timestamps: true });

module.exports = mongoose.model("Notification", notificationSchema);
