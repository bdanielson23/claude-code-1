/**
 * Price service for sneaker market data.
 *
 * Currently uses a realistic mock implementation.
 * To swap in a real API (StockX, GOAT, etc.):
 *   1. Add API credentials to .env
 *   2. Replace the mock block with real HTTP calls
 *   3. Map external response to the return shape below
 */

const BRAND_BASE_PRICES = {
  jordan: { min: 150, range: 300 },
  nike: { min: 100, range: 250 },
  adidas: { min: 90, range: 220 },
  'new balance': { min: 80, range: 180 },
  asics: { min: 70, range: 160 },
  puma: { min: 60, range: 140 },
  reebok: { min: 60, range: 130 },
  converse: { min: 45, range: 100 },
  vans: { min: 40, range: 90 },
  default: { min: 50, range: 120 },
};

function seedRandom(seed) {
  // Simple seeded random to give consistent prices per sneaker name
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (Math.imul(31, h) + seed.charCodeAt(i)) | 0;
  }
  return Math.abs(h) / 2147483647;
}

export async function fetchPrices({ brand, model, colorway }) {
  const brandKey = (brand ?? '').toLowerCase();
  const config = Object.entries(BRAND_BASE_PRICES).find(([k]) =>
    brandKey.includes(k)
  )?.[1] ?? BRAND_BASE_PRICES.default;

  // Use a seeded value so the same sneaker always gets the same base price
  const seed = `${brand ?? ''}${model ?? ''}${colorway ?? ''}`;
  const rng = seedRandom(seed);

  const baseNew = Math.floor(config.min + rng * config.range);
  const spread = Math.floor(baseNew * (0.15 + rng * 0.2));

  const newLow = Math.max(baseNew - spread, config.min);
  const newHigh = baseNew + spread;
  const newAvg = Math.floor((newLow + newHigh) / 2);

  const usedLow = Math.floor(newLow * 0.5);
  const usedHigh = Math.floor(newHigh * 0.72);
  const usedAvg = Math.floor((usedLow + usedHigh) / 2);

  // Simulate a brief network delay for realism
  await new Promise(r => setTimeout(r, 300 + Math.floor(rng * 400)));

  return {
    fetchedAt: new Date().toISOString(),
    new: { low: newLow, high: newHigh, average: newAvg, currency: 'USD' },
    used: { low: usedLow, high: usedHigh, average: usedAvg, currency: 'USD' },
    source: 'mock',
  };

  /*
  // --- REAL API STUB (example with StockX) ---
  const query = [brand, model, colorway].filter(Boolean).join(' ');
  const res = await fetch(`https://api.stockx.com/v2/catalog/search?query=${encodeURIComponent(query)}`, {
    headers: { 'x-api-key': process.env.STOCKX_API_KEY }
  });
  const data = await res.json();
  const item = data.results?.[0];
  return {
    fetchedAt: new Date().toISOString(),
    new: { low: item.lowestAsk, high: item.highestBid, average: item.lastSale, currency: 'USD' },
    used: { low: item.usedLowest, high: item.usedHighest, average: item.usedAvg, currency: 'USD' },
    source: 'stockx',
  };
  */
}
