import express from 'express';
import * as db from '../services/dbService.js';
import { fetchPrices } from '../services/priceService.js';

const router = express.Router();

// POST /api/prices/refresh/:sneakerId
router.post('/refresh/:sneakerId', async (req, res) => {
  try {
    const sneaker = await db.getById(req.params.sneakerId);
    if (!sneaker) return res.status(404).json({ error: 'Sneaker not found' });
    if (!sneaker.identification) {
      return res.status(400).json({ error: 'Sneaker not yet identified' });
    }

    const prices = await fetchPrices(sneaker.identification);
    const updated = await db.updateById(sneaker.id, { prices });
    res.json(updated);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

export default router;
