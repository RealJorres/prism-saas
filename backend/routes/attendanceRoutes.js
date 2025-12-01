const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const ctrl = require("../controllers/attendanceController");

router.post("/mark", protect, ctrl.mark);
router.get("/", protect, ctrl.list);

module.exports = router;
