const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Student", 
    required: true 
  },
  schoolYear: String,
  level: String,
  section: String,
  status: { 
    type: String, 
    enum: ["pending","enrolled","cancelled"], 
    default: "pending" 
  },
  requirementsCompleted: { 
    type: Boolean, 
    default: false 
  }
}, { timestamps: true });

module.exports = mongoose.model("Enrollment", enrollmentSchema);
