const express = require('express');
const router = express.Router();
const Users = require('../models/userModel');

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, role, studentId } = req.body;

        const existing = await Users.findByEmail(email);
        if (existing) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        const newUser = await Users.create({ name, email, password, role, studentId });
        res.json({ success: true, message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Users.findByEmail(email);

        if (!user || user.password !== password) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        res.json({
            success: true,
            user: {
                id: user.id,
                name: user.name,
                role: user.role,
                studentId: user.studentId
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
