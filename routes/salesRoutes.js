const express = require("express");
const { body, validationResult } = require("express-validator");
const Sale = require("../models/sale");

const router = express.Router();


// ============================
// CREATE SALE
// ============================
router.post(
  "/",
  [
    body("produceName").trim().isLength({ min: 2 }),
    body("quantity").isFloat({ min: 1 }),
    body("unitPrice").isFloat({ min: 1 }),
    body("branch").isIn(["Maganjo", "Matugga"])
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    try {
      const { produceName, quantity, unitPrice, branch } = req.body;

      const totalAmount = quantity * unitPrice;

      const sale = new Sale({
        produceName,
        quantity,
        unitPrice,
        totalAmount,
        branch
      });

      const saved = await sale.save();
      res.status(201).json(saved);

    } catch (error) {
      res.status(500).json({ message: "Server Error" });
    }
  }
);


// ============================
// GET ALL SALES
// ============================
router.get("/", async (req, res) => {
  try {
    const sales = await Sale.find().sort({ createdAt: -1 });
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});


module.exports = router;