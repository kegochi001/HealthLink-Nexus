const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

// =====================
// Register Patient
// =====================
router.post('/register/patient', async (req, res) => {
  try {
    const { username, fullName, dob, email } = req.body;
    // Check if patient exists
    const existing = await Patient.findOne({ username });
    if (existing) return res.status(400).json({ message: 'Patient username already exists' });

    const patient = new Patient({
      username,
      fullName,
      dob,
      email,
      condition: '',
      appointment: null,
      assignedDoctor: ''
    });
    await patient.save();
    res.status(201).json({ message: 'Patient registered successfully', patient });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
// Register Doctor
// =====================
router.post('/register/doctor', async (req, res) => {
  try {
    const { username, fullName, specialty } = req.body;
    const existing = await Doctor.findOne({ username });
    if (existing) return res.status(400).json({ message: 'Doctor username already exists' });

    const doctor = new Doctor({ username, fullName, specialty });
    await doctor.save();
    res.status(201).json({ message: 'Doctor registered successfully', doctor });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
// Login (Patient or Doctor)
// =====================
router.post('/login', async (req, res) => {
  try {
    const { username, role } = req.body;
    if (!username || !role) return res.status(400).json({ message: 'Enter username and role' });

    if (role === 'patient') {
      const patient = await Patient.findOne({ username });
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
      return res.json({ message: 'Login successful', user: patient });
    } else if (role === 'doctor') {
      const doctor = await Doctor.findOne({ username });
      if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
      return res.json({ message: 'Login successful', user: doctor });
    } else {
      return res.status(400).json({ message: 'Invalid role' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
