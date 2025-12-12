// Import required packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import routes (we’ll create these later)
const authRoutes = require('./routes/auth');
const patientRoutes = require('./routes/patients');
const doctorRoutes = require('./routes/doctors');

// Initialize Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // allows parsing JSON body

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/doctors', doctorRoutes);

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/healthlink', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.log('MongoDB connection error:', err));

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
