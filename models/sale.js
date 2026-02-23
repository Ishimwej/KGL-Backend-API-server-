const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema(
  {
    produceName: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true
    },
    unitPrice: {
      type: Number,
      required: true
    },
    totalAmount: {
      type: Number,
      required: true
    },
    branch: {
      type: String,
      enum: ["Maganjo", "Matugga"],
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Sale", saleSchema);