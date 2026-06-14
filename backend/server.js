const express = require("express");
const cors = require("cors");
require("dotenv").config();

const employeeRoutes = require("./routes/employeeRoutes");
const salaryRoutes = require("./routes/salaryRoutes");
const payrollRoutes = require("./routes/payrollRoutes");
const bonusRoutes = require("./routes/bonusRoutes");
const taxRoutes = require("./routes/taxRoutes");
const payslipRoutes = require("./routes/payslipRoutes");
const reportRoutes = require("./routes/reportRoutes");
const exportRoutes = require("./routes/exportRoutes");

const db = require("./db");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/employees", employeeRoutes);
app.use("/api/salary", salaryRoutes);
app.use("/api/payroll", payrollRoutes);
app.use("/api/bonus", bonusRoutes);
app.use("/api/tax", taxRoutes);
app.use("/api/payslip", payslipRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/export", exportRoutes);


app.get("/", (req, res) => {
  res.send("Payroll Backend Server is running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});