const express = require('express');
const router = express.Router();
const Ticket  = require('../models/Ticket');


router.get('/', async (req, res) => {
  try {
    const tickets = await Ticket.find().sort({ createdAt: -1 })
    res.json(tickets)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router