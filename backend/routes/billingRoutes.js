const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const ctrl = require("../controllers/billingController");

router.post("/", protect, ctrl.create);
router.get("/student/:studentId", protect, ctrl.getForStudent);
router.post("/apply-payment", protect, ctrl.applyPayment);

module.exports = router;
