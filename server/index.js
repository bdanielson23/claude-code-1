import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import sneakerRoutes from './routes/sneakers.js';
import priceRoutes from './routes/prices.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:4173'] }));
app.use(express.json());

// Serve uploaded images statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/sneakers', sneakerRoutes);
app.use('/api/prices', priceRoutes);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
