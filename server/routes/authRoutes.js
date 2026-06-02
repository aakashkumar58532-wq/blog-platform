const express = require("express");

const router = express.Router();

// Register
router.post("/register", (req, res) => {
  res.json({ message: "User registered successfully" });
});

// Login
router.post("/login", (req, res) => {
  res.json({
    message: "Login successful",
    token: "sample_token_123"
  });
});

module.exports = router;
