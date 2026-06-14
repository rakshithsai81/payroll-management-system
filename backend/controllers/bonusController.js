const db = require("../db");

// Add Bonus
const addBonus = (req, res) => {
  const {
    employee_id,
    bonus_type,
    bonus_amount,
    description,
    bonus_date
  } = req.body;

  const sql = `
    INSERT INTO bonus_incentives
    (employee_id, bonus_type, bonus_amount, description, bonus_date)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      employee_id,
      bonus_type,
      bonus_amount,
      description,
      bonus_date
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Bonus Added Successfully"
      });
    }
  );
};

// Get Bonuses
const getBonuses = (req, res) => {
  db.query(
    "SELECT * FROM bonus_incentives",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};
const deleteBonus = (req, res) => {
    const { id } = req.params;

    db.query(
        "DELETE FROM bonus_incentives WHERE id=?",
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "Bonus Deleted Successfully"
            });
        }
    );
};

module.exports = {
    addBonus,
    getBonuses,
    deleteBonus
};