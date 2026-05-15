"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Captura", icon: "⚡" },
  { href: "/album", label: "Álbum", icon: "📖" },
  { href: "/stats", label: "Stats", icon: "📊" },
];

export function Navbar() {
  const pathname = usePathname();

  // Don't show navbar on scan mode
  if (pathname === "/scan") return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-xl border-t border-white/5 pb-safe">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {links.map(({ href, label, icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-1 py-3 px-6 transition-all duration-200",
                "min-w-[80px]",
                active ? "text-emerald-400" : "text-white/40 hover:text-white/60"
              )}
            >
              <span className={cn("text-2xl transition-transform duration-200", active && "scale-110")}>
                {icon}
              </span>
              <span className={cn("text-xs font-semibold tracking-wide", active && "font-bold")}>
                {label}
              </span>
              {active && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-emerald-400 rounded-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
