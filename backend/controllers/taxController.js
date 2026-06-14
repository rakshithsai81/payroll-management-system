const db = require("../db");

const calculateTax = (req, res) => {
    const { annual_income } = req.body;

    const sql = `
        SELECT * FROM tax_slabs
        WHERE ? BETWEEN min_income AND max_income
    `;

    db.query(sql, [annual_income], (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Tax Slab Not Found"
            });
        }

        const taxPercentage = result[0].tax_percentage;
        const taxAmount = (annual_income * taxPercentage) / 100;

        res.json({
            annual_income,
            tax_percentage: taxPercentage,
            tax_amount: taxAmount
        });
    });
};

module.exports = {
    calculateTax
};