const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const ctrl = require("../controllers/classController");

router.post("/", protect, ctrl.create);
router.get("/", protect, ctrl.list);
router.get("/:id", protect, ctrl.get);
router.put("/:id", protect, ctrl.update);

module.exports = router;
