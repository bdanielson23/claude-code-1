import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, '..', 'db.json');
const adapter = new JSONFile(dbPath);
const db = new Low(adapter, { sneakers: [] });

export async function getAll() {
  await db.read();
  return db.data.sneakers;
}

export async function getById(id) {
  await db.read();
  return db.data.sneakers.find(s => s.id === id) ?? null;
}

export async function insert(sneaker) {
  await db.read();
  db.data.sneakers.push(sneaker);
  await db.write();
  return sneaker;
}

export async function updateById(id, patch) {
  await db.read();
  const idx = db.data.sneakers.findIndex(s => s.id === id);
  if (idx === -1) return null;
  db.data.sneakers[idx] = { ...db.data.sneakers[idx], ...patch };
  await db.write();
  return db.data.sneakers[idx];
}

export async function deleteById(id) {
  await db.read();
  const before = db.data.sneakers.length;
  db.data.sneakers = db.data.sneakers.filter(s => s.id !== id);
  await db.write();
  return db.data.sneakers.length < before;
}
