import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
import * as db from '../services/dbService.js';
import { identifySneaker } from '../services/visionService.js';
import { fetchPrices } from '../services/priceService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const router = express.Router();

const storage = multer.diskStorage({
  destination: path.join(__dirname, '..', 'uploads'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image files are allowed'));
  },
});

// GET /api/sneakers
router.get('/', async (req, res) => {
  try {
    const sneakers = await db.getAll();
    res.json(sneakers);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/sneakers/upload
router.post('/upload', upload.single('photo'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  const id = uuidv4();
  const imageUrl = `/uploads/${req.file.filename}`;
  const absolutePath = req.file.path;

  const sneaker = await db.insert({
    id,
    imageUrl,
    uploadedAt: new Date().toISOString(),
    status: 'pending',
    identification: null,
    prices: null,
  });

  // Respond immediately; process async
  res.status(202).json(sneaker);

  setImmediate(async () => {
    try {
      const identification = await identifySneaker(absolutePath);
      const prices = await fetchPrices(identification);
      await db.updateById(id, { status: 'identified', identification, prices });
    } catch (err) {
      console.error(`[${id}] Identification failed:`, err.message);
      await db.updateById(id, { status: 'error', errorMessage: err.message });
    }
  });
});

// GET /api/sneakers/:id
router.get('/:id', async (req, res) => {
  const sneaker = await db.getById(req.params.id);
  if (!sneaker) return res.status(404).json({ error: 'Not found' });
  res.json(sneaker);
});

// DELETE /api/sneakers/:id
router.delete('/:id', async (req, res) => {
  const deleted = await db.deleteById(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Not found' });
  res.json({ success: true });
});

export default router;
