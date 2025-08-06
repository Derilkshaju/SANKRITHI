const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// ✅ GET all events, optionally filtered by category
router.get('/', async (req, res) => {
  const { category } = req.query; // category=cultural or technical etc.
  try {
    const query = category ? { category } : {};
    const events = await Event.find(query).sort({ date: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ POST new event
router.post('/', async (req, res) => {
  const { title, description, date, location, category } = req.body;

  const newEvent = new Event({
    title,
    description,
    date,
    location,
    category
  });

  try {
    const savedEvent = await newEvent.save();
    res.status(201).json(savedEvent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
