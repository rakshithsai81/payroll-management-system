const db = require("../db");

const processPayroll = (req, res) => {
  const { employee_id, salary_id, payroll_month } = req.body;

  const sql =
    "SELECT * FROM salary_structure WHERE id=? AND employee_id=?";

  db.query(sql, [salary_id, employee_id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: "Salary Structure Not Found"
      });
    }

    const salary = result[0];

    const gross_salary =
      Number(salary.basic_salary) +
      Number(salary.hra) +
      Number(salary.allowances);

    const total_deductions =
      Number(salary.pf) +
      Number(salary.esi) +
      Number(salary.professional_tax);

    const net_salary =
      gross_salary - total_deductions;

    const insertSql = `
      INSERT INTO payroll
      (
        employee_id,
        salary_id,
        payroll_month,
        gross_salary,
        total_deductions,
        net_salary
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
      insertSql,
      [
        employee_id,
        salary_id,
        payroll_month,
        gross_salary,
        total_deductions,
        net_salary
      ],
      (err, payrollResult) => {
        if (err) {
          return res.status(500).json(err);
        }

        res.json({
          message: "Payroll Processed Successfully",
          gross_salary,
          total_deductions,
          net_salary
        });
      }
    );
  });
};

const getPayrolls = (req, res) => {
  const sql = "SELECT * FROM payroll";

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

module.exports = {
  processPayroll,
  getPayrolls
};