const express = require("express");
const router = express.Router();

const { exportBankFile } = require("../controllers/exportController");

router.get("/", exportBankFile);

module.exports = router;
