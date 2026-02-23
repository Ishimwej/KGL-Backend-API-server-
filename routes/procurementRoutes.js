const express = require("express");
const { body, validationResult } = require("express-validator");
const Procurement = require("/models/Procurement");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("Manager"),
  [
    body("produceName").isAlphanumeric(),
    body("produceType").isAlpha().isLength({ min: 2 }),
    body("tonnage").isNumeric().isLength({ min: 3 }),
    body("cost").isNumeric().isLength({ min: 5 }),
    body("dealerName").isLength({ min: 2 }),
    body("branch").isIn(["Maganjo", "Matugga"]),
    body("contact").matches(/^\+?\d{10,15}$/),
    body("sellingPrice").isNumeric()
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json(errors);

    const record = new Procurement(req.body);
    const saved = await record.save();
    res.status(201).json(saved);
  }
);

module.exports = router;


/**
 * @swagger
 * /procurement:
 *   post:
 *     summary: Record procurement (Manager only)
 *     tags: [Procurement]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *     responses:
 *       201:
 *         description: Procurement recorded
 *       400:
 *         description: Validation error
 */