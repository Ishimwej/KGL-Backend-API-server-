const express = require("express");
const { body, validationResult } = require("express-validator");
const Procurement = require("../models/procurement");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();


// ============================
// CREATE PROCUREMENT
// ============================
router.post(
  "/",
  protect,
  authorize("Manager"),
  [
    body("produceName").trim().isLength({ min: 2 }),
    body("produceType").trim().isLength({ min: 2 }),
    body("tonnage").isFloat({ min: 1 }),
    body("cost").isFloat({ min: 1 }),
    body("dealerName").trim().isLength({ min: 2 }),
    body("branch").isIn(["Maganjo", "Matugga"]),
    body("contact").matches(/^\+?\d{10,15}$/),
    body("sellingPrice").isFloat({ min: 1 })
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ errors: errors.array() });

    try {
      const record = new Procurement(req.body);
      const saved = await record.save();
      res.status(201).json(saved);
    } catch (error) {
      res.status(500).json({ message: "Server Error" });
    }
  }
);


// ============================
// GET ALL PROCUREMENT
// ============================
router.get("/", protect, async (req, res) => {
  try {
    const records = await Procurement.find().sort({ createdAt: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;