const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const allow = require("../middleware/roleMiddleware");
const ctrl = require("../controllers/studentController");

router.post("/", protect, allow("admin","teacher"), ctrl.create);
router.get("/", protect, ctrl.list);
router.get("/:id", protect, ctrl.get);
router.put("/:id", protect, allow("admin","teacher"), ctrl.update);
router.delete("/:id", protect, allow("admin"), ctrl.remove);

module.exports = router;
