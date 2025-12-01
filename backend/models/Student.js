const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  schoolId: { 
    type: String 
  },
  studentNumber: { 
    type: String, 
    index: true 
  },
  name: {
    first: String, 
    middle: String, 
    last: String
  },
  birthdate: Date,
  guardian: { 
    name: String, 
    phone: String, 
    email: String },
  enrollments: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Enrollment" }],
  status: { 
    type: String, 
    enum: ["active","inactive","graduated"], 
    default: "active" },
  docs: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Document" }]
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
