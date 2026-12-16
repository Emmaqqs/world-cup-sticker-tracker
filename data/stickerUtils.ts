import stickersData from "@/data/stickers.json";
import { Sticker } from "@/types/sticker";

const stickers: Sticker[] = stickersData as Sticker[];

// Pre-built index for fast lookup
const stickersByCode = new Map<string, Sticker>();
for (const sticker of stickers) {
  stickersByCode.set(sticker.normalized_code, sticker);
}

export function getStickerByCode(normalizedCode: string): Sticker | undefined {
  return stickersByCode.get(normalizedCode.toLowerCase());
}

export function searchStickers(query: string, limit = 8): Sticker[] {
  if (!query) return [];
  const q = query.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!q) return [];

  const results: Sticker[] = [];
  for (const sticker of stickers) {
    if (sticker.normalized_code.startsWith(q)) {
      results.push(sticker);
      if (results.length >= limit) break;
    }
  }
  return results;
}

export function getStickersByCountry(): Record<string, Sticker[]> {
  const grouped: Record<string, Sticker[]> = {};
  for (const sticker of stickers) {
    if (!grouped[sticker.section]) {
      grouped[sticker.section] = [];
    }
    grouped[sticker.section].push(sticker);
  }
  return grouped;
}

export function getAllCountries(): string[] {
  return Object.keys(getStickersByCountry());
}

export { stickers };
