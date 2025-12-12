const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

// Doctor assignment mapping
const doctorMapping = {
  Cancer: "Dr. Smith",
  Diabetes: "Dr. Adams",
  Cardiology: "Dr. Brown",
  General: "Dr. Green"
};

// =====================
// Create or update patient record
// =====================
router.post('/', async (req, res) => {
  try {
    const { username, fullName, dob, email, condition, appointment } = req.body;
    if (!username || !fullName || !dob || !email || !condition || !appointment) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Assign doctor based on condition
    const assignedDoctor = doctorMapping[condition] || doctorMapping["General"];

    // Update patient record or create new
    let patient = await Patient.findOne({ username });
    if (patient) {
      patient.fullName = fullName;
      patient.dob = dob;
      patient.email = email;
      patient.condition = condition;
      patient.appointment = appointment;
      patient.assignedDoctor = assignedDoctor;
      await patient.save();
    } else {
      patient = new Patient({ username, fullName, dob, email, condition, appointment, assignedDoctor });
      await patient.save();
    }

    res.status(201).json({ message: "Patient record saved", patient });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================
// Get all patients assigned to a doctor
// =====================
router.get('/doctor/:doctorName', async (req, res) => {
  try {
    const patients = await Patient.find({ assignedDoctor: req.params.doctorName });
    res.json(patients);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
