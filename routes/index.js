const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");
const bcrypt = require("bcrypt");

router.get("/", (req, res) => {
  res.render("index");
});

// Register page (your form)
router.get("/form", (req, res) => {
  res.render("form");
});

// Submit registration
router.post("/register", async (req, res) => {
  const errors = [];
  const { name, email, phone, username, password } = req.body;

  if (!name) errors.push({ msg: "Name is required." });
  if (!email) errors.push({ msg: "Email is required." });
  if (!phone) errors.push({ msg: "Phone is required." });
  if (!username) errors.push({ msg: "Username is required." });
  if (!password) errors.push({ msg: "Password is required." });

  if (errors.length > 0) {
    return res.render("form", { errors, data: req.body });
  }

  try {
    // hash password before storing
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    await Registration.create({
      name,
      email,
      phone,
      username,
      password: hashedPassword,
    });

    return res.redirect("/thankyou");
  } catch (err) {
    console.error(err);
    return res.status(500).send("Error saving registration.");
  }
});

router.get("/thankyou", (req, res) => {
  res.render("thankyou");
});

router.get("/registrants", async (req, res) => {
  try {
    const registrants = await Registration.find().sort({ createdAt: -1 });
    res.render("registrants", { registrants });
  } catch (err) {
    console.error(err);
    return res.status(500).send("Error loading registrants.");
  }
});

module.exports = router;