const db = require("../db");

const addEmployee = (req, res) => {
  const {
    employee_code,
    first_name,
    last_name,
    email,
    phone,
    department,
    designation,
    joining_date
  } = req.body;

  const sql = `
  INSERT INTO employees
  (employee_code, first_name, last_name, email, phone, department, designation, joining_date)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      employee_code,
      first_name,
      last_name,
      email,
      phone,
      department,
      designation,
      joining_date
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Employee Added Successfully"
      });
    }
  );
};

const getEmployees = (req, res) => {
  db.query(
    "SELECT * FROM employees",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};
const updateEmployee = (req, res) => {
  const { id } = req.params;

  const {
    employee_code,
    first_name,
    last_name,
    email,
    phone,
    department,
    designation,
    joining_date
  } = req.body;

  const sql = `
    UPDATE employees
    SET employee_code=?,
        first_name=?,
        last_name=?,
        email=?,
        phone=?,
        department=?,
        designation=?,
        joining_date=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      employee_code,
      first_name,
      last_name,
      email,
      phone,
      department,
      designation,
      joining_date,
      id
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Employee Updated Successfully"
      });
    }
  );
};

const deleteEmployee = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM employees WHERE id=?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json({
      message: "Employee Deleted Successfully"
    });
  });
};
module.exports = {
  addEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee
};