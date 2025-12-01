const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const ctrl = require("../controllers/docController");

router.post("/upload", protect, ctrl.uploadMiddleware, ctrl.upload);
router.get("/signed/:key", protect, ctrl.getSignedUrl);

module.exports = router;
