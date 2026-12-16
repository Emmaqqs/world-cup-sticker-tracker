"use client";

import { useEffect, useState } from "react";
import { useStickerStore } from "@/store/stickerStore";
import { Progress } from "@/components/ui/progress";

export function StatsHeader() {
  const [mounted, setMounted] = useState(false);
  const getStats = useStickerStore((s) => s.getStats);

  useEffect(() => {
    setMounted(true);
  }, []);

  const stats = mounted
    ? getStats()
    : { totalUnique: 0, totalOwned: 0, totalDuplicates: 0, percentComplete: 0 };

  return (
    <div className="grid grid-cols-3 gap-3 w-full max-w-lg mx-auto">
      <StatCard
        value={stats.totalUnique}
        label="Únicas"
        sub="/980"
        color="text-emerald-400"
        bg="bg-emerald-500/10"
      />
      <StatCard
        value={stats.totalDuplicates}
        label="Repetidas"
        color="text-amber-400"
        bg="bg-amber-500/10"
      />
      <StatCard
        value={`${stats.percentComplete}%`}
        label="Completo"
        color="text-sky-400"
        bg="bg-sky-500/10"
      />
      <div className="col-span-3 bg-white/5 rounded-2xl px-4 py-3">
        <div className="flex justify-between text-xs text-white/40 mb-2">
          <span>{stats.totalUnique} obtenidas</span>
          <span>{980 - stats.totalUnique} faltan</span>
        </div>
        <Progress
          value={stats.percentComplete}
          className="h-2 bg-white/10"
        />
      </div>
    </div>
  );
}

function StatCard({
  value,
  label,
  sub,
  color,
  bg,
}: {
  value: string | number;
  label: string;
  sub?: string;
  color: string;
  bg: string;
}) {
  return (
    <div className={`${bg} rounded-2xl px-3 py-3 text-center`}>
      <div className={`text-2xl font-black ${color} leading-none`}>
        {value}
        {sub && <span className="text-xs text-white/30 font-normal">{sub}</span>}
      </div>
      <div className="text-white/50 text-xs mt-1 font-medium">{label}</div>
    </div>
  );
}
