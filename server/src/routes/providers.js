const router = require('express').Router();
const Provider = require('../models/Provider');
const auth = require('../middleware/auth');

// GET all providers with optional filter
router.get('/', async (req, res) => {
  try {
    const { category, search, limit = 20 } = req.query;
    const query = {};
    if (category && category !== 'all') query.category = category;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { tags: { $elemMatch: { $regex: search, $options: 'i' } } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }
    const providers = await Provider.find(query).limit(Number(limit)).sort({ rating: -1 });
    res.json(providers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single provider
router.get('/:id', async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id);
    if (!provider) return res.status(404).json({ message: 'Provider not found' });
    res.json(provider);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
