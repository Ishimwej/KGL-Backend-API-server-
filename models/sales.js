const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  saleType: {
    type: String,
    enum: ["Cash", "Credit"],
    required: true
  },

  produceName: String,
  produceType: String,
  tonnage: Number,

  buyerName: { type: String, required: true },
  salesAgent: { type: String, required: true },

  amountPaid: Number,     // cash
  amountDue: Number,      // credit

  nationalId: String,
  location: String,
  contacts: String,
  dueDate: Date,

  date: Date
});

module.exports = mongoose.model("Sale", saleSchema);