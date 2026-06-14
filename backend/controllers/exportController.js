const db = require("../db");
const { Parser } = require("json2csv");

const exportBankFile = (req, res) => {
  const sql = `
    SELECT
      employee_id,
      payroll_month,
      net_salary
    FROM payroll
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    const parser = new Parser();
    const csv = parser.parse(result);

    res.header("Content-Type", "text/csv");
    res.attachment("bank_transfer.csv");
    return res.send(csv);
  });
};

module.exports = {
  exportBankFile
};