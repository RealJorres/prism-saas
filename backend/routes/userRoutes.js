const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const allowRoles = require("../middleware/roleMiddleware");
const { getAll, getMe, updateMe } = require("../controllers/userController");

router.get("/", protect, allowRoles("admin"), getAll);
router.get("/me", protect, getMe);
router.put("/me", protect, updateMe);

module.exports = router;
