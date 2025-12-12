const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

// =====================
// Get all patients assigned to a doctor
// =====================
router.get('/:doctorName/patients', async (req, res) => {
  try {
    const doctorName = req.params.doctorName;
    const patients = await Patient.find({ assignedDoctor: doctorName });

    res.json({
      doctor: doctorName,
      totalPatients: patients.length,
      patients
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
// Get single patient details by username
// =====================
router.get('/:doctorName/patient/:username', async (req, res) => {
  try {
    const { doctorName, username } = req.params;
    const patient = await Patient.findOne({ username, assignedDoctor: doctorName });
    if (!patient) return res.status(404).json({ message: 'Patient not found' });

    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
