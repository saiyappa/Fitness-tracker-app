const express = require("express");
const router = express.Router();
const Workout = require("../models/Workout");


// ➤ ADD WORKOUT
router.post("/", async (req, res) => {
  try {
    const { userId, category, exerciseName, sets, reps, duration } = req.body;

    if (!userId || !category || !exerciseName || !sets || !reps || !duration) {
      return res.status(400).json({ message: "All fields required" });
    }

    // Simple calorie logic
    const caloriesBurned = duration * 5;

    const newWorkout = new Workout({
      userId,
      category,
      exerciseName,
      sets,
      reps,
      duration,
      caloriesBurned
    });

    await newWorkout.save();

    res.status(201).json({ message: "Workout added successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});


// ➤ GET ALL WORKOUTS (for a user)
router.get("/:userId", async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.params.userId });

    res.status(200).json(workouts);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;