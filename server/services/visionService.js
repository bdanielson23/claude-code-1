import Anthropic from '@anthropic-ai/sdk';
import fs from 'fs';
import path from 'path';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const MEDIA_TYPE_MAP = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

/**
 * Identifies a sneaker from an image file using Claude Vision.
 * Returns structured identification data.
 */
export async function identifySneaker(absoluteImagePath) {
  const ext = path.extname(absoluteImagePath).toLowerCase();
  const mediaType = MEDIA_TYPE_MAP[ext] ?? 'image/jpeg';

  const imageBuffer = fs.readFileSync(absoluteImagePath);
  const imageData = imageBuffer.toString('base64');

  const response = await client.messages.create({
    model: 'claude-opus-4-6',
    max_tokens: 1024,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: mediaType,
              data: imageData,
            },
          },
          {
            type: 'text',
            text: `You are a sneaker identification expert. Analyze this sneaker image and respond ONLY with a JSON object (no markdown, no extra text) in this exact shape:
{
  "brand": "brand name or null",
  "model": "model name or null",
  "colorway": "colorway name or null",
  "year": "release year or null",
  "confidence": "high" | "medium" | "low",
  "notes": "brief note about the sneaker"
}
If this is not a sneaker image, set brand/model/colorway/year to null and confidence to "low".`,
          },
        ],
      },
    ],
  });

  const textBlock = response.content.find(b => b.type === 'text');
  if (!textBlock) throw new Error('No text response from Claude Vision');

  // Strip accidental markdown fences
  const raw = textBlock.text
    .replace(/```json\n?/g, '')
    .replace(/```\n?/g, '')
    .trim();

  return JSON.parse(raw);
}
