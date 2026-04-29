const express = require("express");
const router = express.Router();
const Request = require("../models/Request");


// 📝 SUBMIT REQUEST (HOD)
router.post("/submit", async (req, res) => {
  try {

    console.log("Received from HOD:", req.body); // DEBUG

    const newRequest = new Request({
      department: req.body.department,
      requestType: req.body.requestType,
      description: req.body.description,
      status: "Pending"
    });

    await newRequest.save();

    res.send("Saved");

  } catch (err) {
    console.log("Error saving:", err);
    res.status(500).send("Error");
  }
});


// 📊 GET ALL REQUESTS (ADMIN)
router.get("/requests", async (req, res) => {
  try {

    const data = await Request.find();

    console.log("Sending data to dashboard:", data); // DEBUG

    res.json(data);

  } catch (err) {
    console.log("Error fetching:", err);
    res.status(500).send("Error");
  }
});


// ✅ UPDATE STATUS (APPROVE / REJECT)
router.put("/update/:id", async (req, res) => {
  try {

    console.log("Updating:", req.params.id, req.body.status); // DEBUG

    await Request.findByIdAndUpdate(req.params.id, {
      status: req.body.status
    });

    res.send("Updated");

  } catch (err) {
    console.log("Update error:", err);
    res.status(500).send("Error updating");
  }
});


module.exports = router;