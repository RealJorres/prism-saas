require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");
const Student = require("../models/Student");

(async () => {
  await connectDB();
  await User.deleteMany({});
  await Student.deleteMany({});

  const admin = await User.create({ email: "admin@prism.test", password: require("bcryptjs").hashSync("password", 10), role: "admin", profile: { firstName: "Admin", lastName: "User" }});
  const teacher = await User.create({ email: "teacher@prism.test", password: require("bcryptjs").hashSync("password", 10), role: "teacher", profile: { firstName: "Jane", lastName: "Doe" }});
  const student = await Student.create({ studentNumber: "STU001", name: { first: "Juan", last: "Dela Cruz" }, birthdate: new Date("2010-01-01") });

  console.log("Seed done:", { admin: admin.email, teacher: teacher.email, student: student.studentNumber });
  process.exit(0);
})();
