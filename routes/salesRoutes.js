const express = require("express");
const router = express.Router();
const Sale = require("../models/Sale");

router.post("/", async (req, res) => {
  try {
    const sale = new Sale(req.body);
    const saved = await sale.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get("/", async (req, res) => {
  const sales = await Sale.find();
  res.json(sales);
});

module.exports = router;