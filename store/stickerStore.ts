"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CollectionMap } from "@/types/sticker";
import stickersData from "@/data/stickers.json";

interface Stats {
  totalUnique: number;
  totalOwned: number;
  totalDuplicates: number;
  percentComplete: number;
}

interface StickerStore {
  collection: CollectionMap;
  addSticker: (normalizedCode: string) => boolean;
  removeSticker: (normalizedCode: string) => void;
  getQuantity: (normalizedCode: string) => number;
  getStats: () => Stats;
  resetCollection: () => void;
  exportCollection: () => string;
  importCollection: (json: string) => boolean;
}

const TOTAL_STICKERS = stickersData.length;

export const useStickerStore = create<StickerStore>()(
  persist(
    (set, get) => ({
      collection: {},

      addSticker: (normalizedCode: string) => {
        // Validate the code exists in our dataset
        const exists = stickersData.some(
          (s) => s.normalized_code === normalizedCode.toLowerCase()
        );
        if (!exists) return false;

        set((state) => ({
          collection: {
            ...state.collection,
            [normalizedCode.toLowerCase()]:
              (state.collection[normalizedCode.toLowerCase()] || 0) + 1,
          },
        }));
        return true;
      },

      removeSticker: (normalizedCode: string) => {
        set((state) => {
          const current = state.collection[normalizedCode.toLowerCase()] || 0;
          if (current <= 0) return state;
          const newCollection = { ...state.collection };
          if (current === 1) {
            delete newCollection[normalizedCode.toLowerCase()];
          } else {
            newCollection[normalizedCode.toLowerCase()] = current - 1;
          }
          return { collection: newCollection };
        });
      },

      getQuantity: (normalizedCode: string) => {
        return get().collection[normalizedCode.toLowerCase()] || 0;
      },

      getStats: () => {
        const collection = get().collection;
        const totalOwned = Object.values(collection).reduce(
          (sum, q) => sum + q,
          0
        );
        const uniqueOwned = Object.values(collection).filter(
          (q) => q > 0
        ).length;
        const duplicates = Object.values(collection)
          .filter((q) => q > 1)
          .reduce((sum, q) => sum + (q - 1), 0);
        const percentComplete = Math.round(
          (uniqueOwned / TOTAL_STICKERS) * 100
        );
        return {
          totalUnique: uniqueOwned,
          totalOwned,
          totalDuplicates: duplicates,
          percentComplete,
        };
      },

      resetCollection: () => set({ collection: {} }),

      exportCollection: () => JSON.stringify(get().collection, null, 2),

      importCollection: (json: string) => {
        try {
          const parsed = JSON.parse(json);
          if (typeof parsed !== "object" || Array.isArray(parsed)) return false;
          set({ collection: parsed });
          return true;
        } catch {
          return false;
        }
      },
    }),
    {
      name: "wc2026-collection",
    }
  )
);
