const express = require("express");
const router = express.Router();

router.post("/generate", (req, res) => {
  const { department, type, description } = req.body;

  const letter = `
Respected Sir/Madam,

I request ${description} in ${department} department.

Kindly approve.

Thank you.
`;

  res.json({ letter });
});

module.exports = router;