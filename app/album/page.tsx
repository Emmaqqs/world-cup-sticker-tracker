"use client";

import { useState, useMemo } from "react";
import { getStickersByCountry } from "@/data/stickerUtils";
import { CountryGroup } from "@/components/CountryGroup";
import { useStickerStore } from "@/store/stickerStore";

export default function AlbumPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "owned" | "missing" | "duplicate">("all");
  const getQuantity = useStickerStore((s) => s.getQuantity);

  const grouped = useMemo(() => getStickersByCountry(), []);

  const filteredGrouped = useMemo(() => {
    const result: Record<string, ReturnType<typeof getStickersByCountry>[string]> = {};
    for (const [country, stickers] of Object.entries(grouped)) {
      const countryMatch = country.toLowerCase().includes(search.toLowerCase());
      let filtered = stickers;

      // Apply filter
      if (filter === "owned") {
        filtered = filtered.filter((s) => getQuantity(s.normalized_code) === 1);
      } else if (filter === "missing") {
        filtered = filtered.filter((s) => getQuantity(s.normalized_code) === 0);
      } else if (filter === "duplicate") {
        filtered = filtered.filter((s) => getQuantity(s.normalized_code) > 1);
      }

      // Apply search
      if (search && !countryMatch) {
        filtered = filtered.filter(
          (s) =>
            s.code.toLowerCase().includes(search.toLowerCase()) ||
            s.title.toLowerCase().includes(search.toLowerCase())
        );
      }

      if (filtered.length > 0) {
        result[country] = filtered;
      }
    }
    return result;
  }, [grouped, search, filter, getQuantity]);

  const totalShown = Object.values(filteredGrouped).flat().length;

  return (
    <main className="min-h-screen px-4 pt-6">
      <h1 className="text-xl font-black text-center mb-4 bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
        📖 Mi Álbum
      </h1>

      {/* Search */}
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar país o jugador..."
          className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-white/30 focus:outline-none focus:border-emerald-400/40 text-sm"
        />
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {[
          { key: "all", label: "Todas", emoji: "🗂️" },
          { key: "owned", label: "Obtenidas", emoji: "✅" },
          { key: "missing", label: "Faltantes", emoji: "❌" },
          { key: "duplicate", label: "Repetidas", emoji: "🔁" },
        ].map(({ key, label, emoji }) => (
          <button
            key={key}
            onClick={() => setFilter(key as typeof filter)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              filter === key
                ? "bg-emerald-500/20 border border-emerald-500/40 text-emerald-400"
                : "bg-white/5 border border-white/5 text-white/40 hover:text-white/60"
            }`}
          >
            <span>{emoji}</span> {label}
          </button>
        ))}
      </div>

      {/* Count */}
      <p className="text-white/30 text-xs mb-3 px-1">
        {totalShown} estampas mostradas
      </p>

      {/* Countries */}
      {Object.entries(filteredGrouped).map(([country, stickers]) => (
        <CountryGroup key={country} country={country} stickers={stickers} />
      ))}

      {totalShown === 0 && (
        <div className="text-center py-16 text-white/30">
          <div className="text-4xl mb-3">🔍</div>
          <p>No se encontraron estampas</p>
        </div>
      )}
    </main>
  );
}
