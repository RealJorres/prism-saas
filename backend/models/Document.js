const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Student" 
  },
  type: String,
  url: String,
  key: String,
  uploadedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  }
}, { timestamps: true });

module.exports = mongoose.model("Document", documentSchema);
