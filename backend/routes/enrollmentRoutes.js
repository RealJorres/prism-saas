const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const ctrl = require("../controllers/enrollmentController");

router.post("/", protect, ctrl.create);
router.get("/", protect, ctrl.list);
router.put("/:id/status", protect, ctrl.updateStatus);

module.exports = router;
