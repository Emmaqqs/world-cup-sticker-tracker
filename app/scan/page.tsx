"use client";

import { QuickInput } from "@/components/QuickInput";
import Link from "next/link";

export default function ScanPage() {
  return (
    <main className="fixed inset-0 bg-zinc-950 flex flex-col items-center justify-center px-6 gap-8">
      {/* Minimal header */}
      <div className="text-center">
        <div className="text-5xl mb-3">⚽</div>
        <h1 className="text-white/60 text-lg font-semibold tracking-wide">
          Modo Sobres
        </h1>
        <p className="text-white/30 text-sm mt-1">
          Escribe código → Enter → siguiente
        </p>
      </div>

      {/* Giant input */}
      <div className="w-full max-w-sm">
        <QuickInput autoFocus={true} />
      </div>

      {/* Exit button */}
      <Link
        href="/"
        className="fixed top-4 right-4 bg-white/5 text-white/40 hover:text-white/70 hover:bg-white/10 rounded-full w-10 h-10 flex items-center justify-center transition-colors text-lg"
        aria-label="Salir del modo sobres"
      >
        ✕
      </Link>
    </main>
  );
}
