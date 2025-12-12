const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true }, // login username
  fullName: { type: String, required: true },
  specialty: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Doctor', DoctorSchema);
