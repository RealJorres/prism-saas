require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");

const app = express();
connectDB();

app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json());
app.use(morgan("dev"));

const routes = [
  ["/api/auth", "./routes/authRoutes"],
  ["/api/users", "./routes/userRoutes"],
  ["/api/students", "./routes/studentRoutes"],
  ["/api/enrollments", "./routes/enrollmentRoutes"],
  ["/api/classes", "./routes/classRoutes"],
  ["/api/grades", "./routes/gradeRoutes"],
  ["/api/attendance", "./routes/attendanceRoutes"],
  ["/api/billing", "./routes/billingRoutes"],
  ["/api/payments", "./routes/paymentRoutes"],
  ["/api/docs", "./routes/docRoutes"],
  ["/api/notifications", "./routes/notificationRoutes"]
];

routes.forEach(([path, mod]) => app.use(path, require(mod)));

app.get("/", (req, res) => res.send("PRISM Backend is running"));

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => console.log(`Server started on port ${PORT}`));

module.exports = { app, server };
