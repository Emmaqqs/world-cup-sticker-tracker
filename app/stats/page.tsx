"use client";

import { useEffect, useState, useRef } from "react";
import { useStickerStore } from "@/store/stickerStore";
import { StatsHeader } from "@/components/StatsHeader";
import { stickers } from "@/data/stickerUtils";

export default function StatsPage() {
  const [mounted, setMounted] = useState(false);
  const { resetCollection, exportCollection, importCollection, collection } =
    useStickerStore();
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setMounted(true); }, []);

  const handleExport = () => {
    const json = exportCollection();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wc2026-collection-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const success = importCollection(text);
      if (!success) alert("Archivo inválido");
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm("¿Estás seguro? Se borrará toda tu colección.")) {
      resetCollection();
    }
  };

  // Top sections by completion — computed only after mount
  const sectionStats: Record<string, { owned: number; total: number }> = {};
  for (const s of stickers) {
    if (!sectionStats[s.section]) sectionStats[s.section] = { owned: 0, total: 0 };
    sectionStats[s.section].total++;
    if (mounted && (collection[s.normalized_code] || 0) > 0) sectionStats[s.section].owned++;
  }
  const sortedSections = Object.entries(sectionStats)
    .sort((a, b) => b[1].owned / b[1].total - a[1].owned / a[1].total)
    .slice(0, 10);


  return (
    <main className="min-h-screen px-4 pt-6 space-y-6">
      <h1 className="text-xl font-black text-center bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
        📊 Estadísticas
      </h1>

      <StatsHeader />

      {/* Top countries */}
      <div className="space-y-2">
        <h2 className="text-white/60 text-xs font-bold uppercase tracking-widest px-1">
          Progreso por sección
        </h2>
        {sortedSections.map(([section, { owned, total }]) => {
          const pct = Math.round((owned / total) * 100);
          return (
            <div key={section} className="bg-white/5 rounded-xl px-4 py-2.5">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-semibold text-white/80 truncate">{section}</span>
                <span className="text-white/40 shrink-0 ml-2 text-xs font-mono">
                  {owned}/{total}
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="space-y-2">
        <h2 className="text-white/60 text-xs font-bold uppercase tracking-widest px-1">
          Mi colección
        </h2>
        <button
          onClick={handleExport}
          className="w-full flex items-center gap-3 bg-sky-500/10 border border-sky-500/30 text-sky-400 rounded-xl px-4 py-3.5 font-semibold hover:bg-sky-500/20 transition-colors"
        >
          <span className="text-xl">📤</span>
          <div className="text-left">
            <div className="font-bold text-sm">Exportar colección</div>
            <div className="text-xs text-sky-400/60">Descarga tu progreso como JSON</div>
          </div>
        </button>

        <button
          onClick={() => fileRef.current?.click()}
          className="w-full flex items-center gap-3 bg-violet-500/10 border border-violet-500/30 text-violet-400 rounded-xl px-4 py-3.5 font-semibold hover:bg-violet-500/20 transition-colors"
        >
          <span className="text-xl">📥</span>
          <div className="text-left">
            <div className="font-bold text-sm">Importar colección</div>
            <div className="text-xs text-violet-400/60">Carga un backup JSON</div>
          </div>
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={handleImport}
        />

        <button
          onClick={handleReset}
          className="w-full flex items-center gap-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3.5 font-semibold hover:bg-red-500/20 transition-colors"
        >
          <span className="text-xl">🗑️</span>
          <div className="text-left">
            <div className="font-bold text-sm">Resetear colección</div>
            <div className="text-xs text-red-400/60">Borra todo el progreso</div>
          </div>
        </button>
      </div>
    </main>
  );
}
