const express = require('express');
const router = express.Router();
const QRCode = require('qrcode');
const Attendance = require('../models/attendanceModel');

// Generate QR Code (Admin)
router.post('/generate', async (req, res) => {
    try {
        const { classId } = req.body;
        if (!classId) return res.status(400).json({ success: false, message: 'Class ID required' });

        const payload = {
            classId,
            timestamp: Date.now(),
            validity: 60000
        };

        const dataUrl = await QRCode.toDataURL(JSON.stringify(payload));
        res.json({ success: true, qrCode: dataUrl, payload });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Mark Attendance (Student)
router.post('/mark', async (req, res) => {
    try {
        const { studentId, qrData } = req.body;
        const data = typeof qrData === 'string' ? JSON.parse(qrData) : qrData;

        const now = Date.now();
        const qrTime = data.timestamp;
        const timeDiff = now - qrTime;

        if (timeDiff > 10 * 60 * 1000) {
            return res.status(400).json({ success: false, message: 'QR Code expired' });
        }

        // Check exists
        const exists = await Attendance.findExisting(
            studentId,
            data.classId,
            new Date(qrTime - 1000 * 60 * 60).toISOString()
        );

        if (exists) {
            return res.status(400).json({ success: false, message: 'Attendance already marked' });
        }

        await Attendance.create({
            studentId,
            classId: data.classId,
            status: 'Present'
        });

        res.json({ success: true, message: 'Attendance marked successfully' });

    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Invalid QR Code or Server Error (Check Firebase Config)' });
    }
});

// Get Reports (Admin)
router.get('/reports', async (req, res) => {
    try {
        const reports = await Attendance.getAll();
        res.json({ success: true, reports });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// Get Student History
router.get('/history/:studentId', async (req, res) => {
    try {
        const history = await Attendance.getByStudent(req.params.studentId);
        res.json({ success: true, history });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
