"use client";

import { useState } from "react";
import { Sticker } from "@/types/sticker";
import { StickerCard } from "./StickerCard";
import { useStickerStore } from "@/store/stickerStore";
import { cn } from "@/lib/utils";

interface CountryGroupProps {
  country: string;
  stickers: Sticker[];
}

export function CountryGroup({ country, stickers }: CountryGroupProps) {
  const [expanded, setExpanded] = useState(true);
  const getQuantity = useStickerStore((s) => s.getQuantity);

  const owned = stickers.filter((s) => getQuantity(s.normalized_code) > 0).length;
  const percent = Math.round((owned / stickers.length) * 100);
  const complete = owned === stickers.length;

  return (
    <div className="mb-4">
      {/* Country header */}
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center gap-3 py-2 px-4 rounded-xl bg-white/5 hover:bg-white/8 transition-colors mb-2"
      >
        <span className={cn(
          "font-bold text-sm flex-1 text-left",
          complete ? "text-emerald-400" : "text-white"
        )}>
          {country}
        </span>
        <span className="text-xs text-white/40 font-mono">{owned}/{stickers.length}</span>
        <div className="w-16 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              complete ? "bg-emerald-400" : "bg-emerald-500/60"
            )}
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className={cn(
          "text-white/30 transition-transform duration-200",
          expanded ? "rotate-90" : ""
        )}>
          ▶
        </span>
      </button>

      {/* Sticker grid */}
      {expanded && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 px-1">
          {stickers.map((sticker) => (
            <StickerCard key={sticker.code} sticker={sticker} />
          ))}
        </div>
      )}
    </div>
  );
}
