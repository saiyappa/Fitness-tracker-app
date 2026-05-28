const express = require("express");
const router = express.Router();   // ✅ IMPORTANT
const User = require("../models/User");
const upload = require("../middleware/upload");

// REGISTER
router.post("/register", upload.single("profileImage"), async (req, res) => {
  try {
    console.log(req.body);
    console.log(req.file);

    // Check image
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const { name, email, password, height, weight, goal } = req.body;

    // Check required fields
    if (!name || !email || !password || !height || !weight || !goal) {
      return res.status(400).json({ message: "All fields required" });
    }

    // Check duplicate email
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Create user
    const newUser = new User({
      name,
      email,
      password,
      height,
      weight,
      goal,
      profileImage: req.file.filename
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check fields
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // Check password
    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.status(200).json({
      message: "Login successful",
      userId: user._id
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;   // ✅ IMPORTANT