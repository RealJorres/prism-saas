const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const ctrl = require("../controllers/gradeController");

router.post("/", protect, ctrl.create);
router.get("/student/:studentId", protect, ctrl.listByStudent);
router.put("/:id", protect, ctrl.update);

module.exports = router;
