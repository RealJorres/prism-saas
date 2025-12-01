const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const ctrl = require("../controllers/notificationController");

router.post("/send", protect, ctrl.send);
router.get("/", protect, ctrl.listForUser);

module.exports = router;
