const express = require('express');
const router = express.Router();
const Warranty = require('../models/Warranty');

router.post('/', async (req, res) => {
  try {
    const newWarranty = new Warranty(req.body);
    await newWarranty.save();
    res.status(201).json({ message: 'Warranty registered successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
