const express = require("express");
const router = express.Router();

const {
  addSalary,
  getSalaries,
  updateSalary,
  deleteSalary
} = require("../controllers/salaryController");

router.post("/", addSalary);
router.get("/", getSalaries);
router.put("/:id", updateSalary);
router.delete("/:id", deleteSalary);

module.exports = router;