const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: true },
    email: { type: String, trim: true, required: true },
    phone: { type: String, trim: true, required: true },

    username: { type: String, trim: true, required: true },
    // This will store the HASHED password (bcrypt hash), not the raw password
    password: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Registration", registrationSchema);