const express = require("express");
const router = express.Router();

const { generatePayslip } = require("../controllers/payslipController");

router.get("/:employee_id", generatePayslip);

module.exports = router;