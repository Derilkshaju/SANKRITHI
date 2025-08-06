const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000; // You can change this if needed

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection (replace with your own MongoDB URI if needed)
const MONGO_URI = 'mongodb+srv://derilkshaju:derilkshaju@cluster0.dvefkje.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected successfully!'))
  .catch(err => console.error('MongoDB connection error:', err));

// Routes
const eventRoutes = require('./routes/events');
app.use('/api/events', eventRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
