const express = require("express");
const router = express.Router();

const users = [
  { username: "admin", password: "123", role: "admin" },
  { username: "hod", password: "123", role: "hod" }
];

router.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) return res.json({ message: "Invalid" });

  req.session.user = user;

  res.json({ message: "Login success" });
});

router.get("/me", (req, res) => {
  res.json(req.session.user || { role: null });
});

module.exports = router;