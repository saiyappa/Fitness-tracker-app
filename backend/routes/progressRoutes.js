const express = require("express");
const router = express.Router();
const Progress = require("../models/Progress");


// ➤ ADD PROGRESS
router.post("/", async (req, res) => {
  try {
    const { userId, weight } = req.body;

    if (!userId || !weight) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newProgress = new Progress({
      userId,
      weight
    });

    await newProgress.save();

    res.status(201).json({ message: "Progress added successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});


// ➤ GET PROGRESS DATA
router.get("/:userId", async (req, res) => {
  try {
    const data = await Progress.find({ userId: req.params.userId });

    res.status(200).json(data);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;