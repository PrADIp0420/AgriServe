const router = require('express').Router();
const Transport = require('../models/Transport');

router.get('/', async (req, res) => {
  try {
    const transports = await Transport.find({ available: true }).sort({ price: 1 });
    res.json(transports);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const t = await Transport.findById(req.params.id);
    if (!t) return res.status(404).json({ message: 'Not found' });
    res.json(t);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
