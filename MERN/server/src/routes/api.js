import { Router } from 'express';
import { ensureAuth } from '../middleware/auth.js';
import Search from '../models/Search.js';
import { searchUnsplash } from '../utils/unsplash.js';

const router = Router();

router.get('/top-searches', async (req, res) => {
  try {
    const data = await Search.aggregate([
      { $group: { _id: '$term', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
    res.json({ top: data.map(d => ({ term: d._id, count: d.count })) });
  } catch (e) {
    res.status(500).json({ error: 'Failed to load top searches' });
  }
});

router.post('/search', ensureAuth, async (req, res) => {
  try {
    const term = (req.body?.term || '').toString().trim();
    if (!term) return res.status(400).json({ error: 'Missing term' });
    await Search.create({ user: req.user._id, term });
    const images = await searchUnsplash(term);
    res.json({ term, count: images.length, images });
  } catch (e) {
    res.status(500).json({ error: 'Search failed' });
  }
});

router.get('/history', ensureAuth, async (req, res) => {
  try {
    const history = await Search.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
    res.json({ history });
  } catch (e) {
    res.status(500).json({ error: 'Failed to load history' });
  }
});

export default router;
