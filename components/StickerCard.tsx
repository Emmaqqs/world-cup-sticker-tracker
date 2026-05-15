"use client";

import { useEffect, useState } from "react";
import { useStickerStore } from "@/store/stickerStore";
import { getStickerStatus } from "@/types/sticker";
import { Sticker } from "@/types/sticker";
import { cn } from "@/lib/utils";

interface StickerCardProps {
  sticker: Sticker;
}

export function StickerCard({ sticker }: StickerCardProps) {
  const [mounted, setMounted] = useState(false);
  const { getQuantity, addSticker, removeSticker } = useStickerStore();

  useEffect(() => { setMounted(true); }, []);

  const quantity = mounted ? getQuantity(sticker.normalized_code) : 0;
  const status = getStickerStatus(quantity);

  return (
    <div
      className={cn(
        "relative rounded-xl p-3 transition-all duration-200 select-none",
        "border",
        status === "missing" && "bg-white/3 border-white/5 opacity-50",
        status === "owned" && "bg-emerald-500/10 border-emerald-500/30",
        status === "duplicate" && "bg-amber-500/10 border-amber-500/30"
      )}
    >
      {/* Status indicator */}
      <div className="flex items-start justify-between gap-1 mb-1">
        <span
          className={cn(
            "font-mono text-xs font-bold tracking-wider",
            status === "missing" && "text-white/30",
            status === "owned" && "text-emerald-400",
            status === "duplicate" && "text-amber-400"
          )}
        >
          {sticker.code}
        </span>
        <div className="flex items-center gap-1">
          {sticker.type === "foil" && (
            <span className="text-xs">✨</span>
          )}
          {status === "owned" && <span className="text-xs">✅</span>}
          {status === "duplicate" && (
            <span className="text-xs bg-amber-500/20 text-amber-400 rounded-full px-1.5 font-bold text-[10px]">
              x{quantity}
            </span>
          )}
          {status === "missing" && <span className="text-xs opacity-30">❌</span>}
        </div>
      </div>

      <p
        className={cn(
          "text-xs font-medium leading-tight truncate",
          status === "missing" ? "text-white/30" : "text-white/80"
        )}
      >
        {sticker.title}
      </p>

      {/* Tap to toggle */}
      <button
        onClick={() => {
          if (status === "missing") addSticker(sticker.normalized_code);
          else removeSticker(sticker.normalized_code);
          if ("vibrate" in navigator) navigator.vibrate(30);
        }}
        className="absolute inset-0 rounded-xl"
        aria-label={`Toggle ${sticker.code}`}
      />
    </div>
  );
}
