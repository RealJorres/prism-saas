const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/paymentController");

router.post("/webhook", express.raw({ type: "*/*" }), ctrl.webhook); // raw to allow signature verification
router.get("/", ctrl.list);

module.exports = router;
