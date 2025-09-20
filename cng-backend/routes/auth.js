const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const { JWT_SECRET } = require("../config/jkey");

const router = express.Router();

router.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ name, email, password: hashedPassword });
        await newUser.save();

        res.status(201).json({ message: "User created successfully "})
    } catch (err) {
        res.status(500)
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials"});

        const token = jwt.sign({ id: user._id, name: user.name}, JWT_SECRET, { expiresIn: "15m" });

        res.json({ token, name: user.name })
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/dashboard", authMiddleware, (req, res) => {
    res.json({ message: `Hello, ${req.user.name}. Welcome to your dashboard!`})
})

module.exports = router;