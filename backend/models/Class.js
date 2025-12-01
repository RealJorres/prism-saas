const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  subject: String,
  teacher: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  },
  schedule: { 
    days: [String], 
    timeFrom: String, 
    timeTo: String 
  },
  students: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Student" 
  }]
}, { timestamps: true });

module.exports = mongoose.model("Class", classSchema);
