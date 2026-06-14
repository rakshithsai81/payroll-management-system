const express = require("express");
const router = express.Router();

const {
    addBonus,
    getBonuses,
    deleteBonus
} = require("../controllers/bonusController");

router.post("/", addBonus);
router.get("/", getBonuses);
router.delete("/:id", deleteBonus);

module.exports = router;