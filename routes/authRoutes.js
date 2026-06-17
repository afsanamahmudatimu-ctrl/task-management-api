const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fs = require("fs");

const router = express.Router();

router.post("/login", async (req, res) => {

  const { email, password } = req.body;

  const users = JSON.parse(
    fs.readFileSync("./data/users.json")
  );

  const user = users.find(
    (u) => u.email === email
  );

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  if (user.password !== password) {
  return res.status(401).json({
    message: "Wrong password"
  });
}

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({
    token,
    role: user.role
  });
});

module.exports = router;