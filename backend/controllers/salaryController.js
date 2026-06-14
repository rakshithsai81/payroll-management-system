const db = require("../db");

// Add Salary
const addSalary = (req, res) => {
  const {
    employee_id,
    basic_salary,
    hra,
    allowances,
    pf,
    esi,
    professional_tax
  } = req.body;

  const sql = `
    INSERT INTO salary_structure
    (employee_id, basic_salary, hra, allowances, pf, esi, professional_tax)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      employee_id,
      basic_salary,
      hra,
      allowances,
      pf,
      esi,
      professional_tax
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Salary Added Successfully"
      });
    }
  );
};

// Get Salaries
const getSalaries = (req, res) => {
  db.query(
    "SELECT * FROM salary_structure",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};
const updateSalary = (req, res) => {
  const { id } = req.params;

  const {
    employee_id,
    basic_salary,
    hra,
    allowances,
    pf,
    esi,
    professional_tax
  } = req.body;

  const sql = `
    UPDATE salary_structure
    SET employee_id=?,
        basic_salary=?,
        hra=?,
        allowances=?,
        pf=?,
        esi=?,
        professional_tax=?
    WHERE id=?
  `;

  db.query(
    sql,
    [employee_id, basic_salary, hra, allowances, pf, esi, professional_tax, id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({ message: "Salary Updated Successfully" });
    }
  );
};

const deleteSalary = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM salary_structure WHERE id=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({ message: "Salary Deleted Successfully" });
  });
};

module.exports = {
  addSalary,
  getSalaries,
  updateSalary,
  deleteSalary
};