const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true }, // login username
  fullName: { type: String, required: true },
  dob: { type: Date, required: true },
  email: { type: String, required: true },
  condition: { type: String, required: true },
  appointment: { type: Date, required: true },
  assignedDoctor: { type: String, required: true }
}, { timestamps: true }); // adds createdAt and updatedAt

module.exports = mongoose.model('Patient', PatientSchema);
