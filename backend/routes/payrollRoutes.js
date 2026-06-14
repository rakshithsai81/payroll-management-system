const express = require("express");
const router = express.Router();

const {
  processPayroll,
  getPayrolls
} = require("../controllers/payrollController");

router.post("/", processPayroll);
router.get("/", getPayrolls);

module.exports = router;