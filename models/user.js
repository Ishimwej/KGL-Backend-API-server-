const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"]
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false   // 🔐 prevents password from being returned
    },
    role: {
      type: String,
      enum: ["Manager", "SalesAgent"],
      default: "SalesAgent"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);