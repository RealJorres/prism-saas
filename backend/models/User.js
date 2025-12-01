const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: { 
    type: String, 
    required: true 
  },
  role: {
    type: String,
    enum: ["superadmin", "admin", "teacher", "student", "parent"],
    default: "student"
  },
  profile: {
    firstName: String,
    lastName: String,
    phone: String
  },
  linkedStudents: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  }]
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
