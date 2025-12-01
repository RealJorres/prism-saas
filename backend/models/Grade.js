const mongoose = require("mongoose");

const gradeSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Student", 
    required: true 
  },
  class: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Class", 
    required: true 
  },
  quarter: { 
    type: String, 
    enum: ["Q1","Q2","Q3","Q4"], 
    default: "Q1" 
  },
  scores: mongoose.Schema.Types.Mixed,
  finalScore: Number,
  createdBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User" 
  }
}, { timestamps: true });

module.exports = mongoose.model("Grade", gradeSchema);
