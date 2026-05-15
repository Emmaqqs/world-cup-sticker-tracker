"use client";

import { QuickInput } from "@/components/QuickInput";
import { StatsHeader } from "@/components/StatsHeader";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4 pt-8 gap-6">
      {/* Header */}
      <div className="text-center space-y-1">
        <div className="flex items-center justify-center gap-2 mb-2">
          <span className="text-3xl">⚽</span>
          <h1 className="text-2xl font-black tracking-tight bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">
            WC 2026 Stickers
          </h1>
          <span className="text-3xl">🏆</span>
        </div>
        <p className="text-white/40 text-sm">
          Registra tus estampas rápidamente
        </p>
      </div>

      {/* Stats */}
      <StatsHeader />

      {/* Input */}
      <div className="w-full max-w-lg mx-auto flex flex-col gap-4">
        <QuickInput autoFocus={true} />
      </div>

      {/* Quick actions */}
      <div className="flex gap-3 mt-2">
        <Link
          href="/scan"
          className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-emerald-500/20 transition-colors"
        >
          <span>📷</span> Modo Sobres
        </Link>
        <Link
          href="/album"
          className="flex items-center gap-2 bg-white/5 border border-white/10 text-white/60 rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-white/10 transition-colors"
        >
          <span>📖</span> Ver Álbum
        </Link>
      </div>
    </main>
  );
}
