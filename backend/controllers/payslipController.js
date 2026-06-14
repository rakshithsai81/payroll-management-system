const PDFDocument = require("pdfkit");
const db = require("../db");

const generatePayslip = (req, res) => {
  const { employee_id } = req.params;

  const sql = `
    SELECT employees.first_name, employees.last_name, payroll.*
    FROM payroll
    JOIN employees ON payroll.employee_id = employees.id
    WHERE payroll.employee_id = ?
    ORDER BY payroll.id DESC
    LIMIT 1
  `;

  db.query(sql, [employee_id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "Payroll record not found" });
    }

    const data = result[0];

    const doc = new PDFDocument();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=payslip.pdf");

    doc.pipe(res);

    doc.fontSize(20).text("Employee Payslip", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Employee Name: ${data.first_name} ${data.last_name}`);
    doc.text(`Payroll Month: ${data.payroll_month}`);
    doc.text(`Gross Salary: ${data.gross_salary}`);
    doc.text(`Total Deductions: ${data.total_deductions}`);
    doc.text(`Net Salary: ${data.net_salary}`);
    doc.text(`Status: ${data.status}`);

    doc.end();
  });
};

module.exports = {
  generatePayslip
};