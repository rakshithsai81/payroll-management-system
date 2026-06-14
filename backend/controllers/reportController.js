const db = require("../db");

const getPayrollReport = (req, res) => {
  const sql = `
    SELECT 
      payroll.id,
      employees.first_name,
      employees.last_name,
      payroll.payroll_month,
      payroll.gross_salary,
      payroll.total_deductions,
      payroll.net_salary,
      payroll.status,
      payroll.created_at
    FROM payroll
    JOIN employees ON payroll.employee_id = employees.id
    ORDER BY payroll.id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

module.exports = {
  getPayrollReport
};