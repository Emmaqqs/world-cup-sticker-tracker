"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useStickerStore } from "@/store/stickerStore";
import { searchStickers, getStickerByCode } from "@/data/stickerUtils";
import { Sticker } from "@/types/sticker";
import { cn } from "@/lib/utils";

interface FeedbackState {
  show: boolean;
  success: boolean;
  sticker: Sticker | null;
  quantity: number;
}

export function QuickInput({ autoFocus = true }: { autoFocus?: boolean }) {
  const [value, setValue] = useState("");
  const [suggestions, setSuggestions] = useState<Sticker[]>([]);
  const [feedback, setFeedback] = useState<FeedbackState>({
    show: false,
    success: false,
    sticker: null,
    quantity: 0,
  });
  const inputRef = useRef<HTMLInputElement>(null);
  const feedbackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { addSticker, getQuantity } = useStickerStore();

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  const handleChange = useCallback((val: string) => {
    setValue(val);
    const normalized = val.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (normalized.length >= 2) {
      setSuggestions(searchStickers(normalized, 6));
    } else {
      setSuggestions([]);
    }
  }, []);

  const submitCode = useCallback(
    (code: string) => {
      const normalized = code.toLowerCase().replace(/[^a-z0-9]/g, "");
      const sticker = getStickerByCode(normalized);
      const success = addSticker(normalized);

      if (feedbackTimer.current) clearTimeout(feedbackTimer.current);

      setFeedback({
        show: true,
        success,
        sticker: sticker || null,
        quantity: success ? getQuantity(normalized) : 0,
      });

      feedbackTimer.current = setTimeout(() => {
        setFeedback((f) => ({ ...f, show: false }));
      }, 1800);

      setValue("");
      setSuggestions([]);

      if (success && "vibrate" in navigator) {
        navigator.vibrate(50);
      }

      // Re-focus
      setTimeout(() => inputRef.current?.focus(), 50);
    },
    [addSticker, getQuantity]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && value.trim()) {
      submitCode(value.trim());
    }
    if (e.key === "Escape") {
      setValue("");
      setSuggestions([]);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col gap-3">
      {/* Feedback banner */}
      <div
        className={cn(
          "transition-all duration-300 overflow-hidden rounded-2xl",
          feedback.show ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        {feedback.success && feedback.sticker ? (
          <div className="bg-emerald-500/20 border border-emerald-500/40 rounded-2xl px-5 py-3 flex items-center gap-3">
            <span className="text-2xl">✅</span>
            <div>
              <p className="font-bold text-emerald-400 text-sm uppercase tracking-wider">
                {feedback.sticker.code}
              </p>
              <p className="text-white font-semibold">{feedback.sticker.title}</p>
              <p className="text-emerald-300 text-xs">
                {feedback.sticker.section} · Cantidad: {feedback.quantity}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-red-500/20 border border-red-500/40 rounded-2xl px-5 py-3 flex items-center gap-3">
            <span className="text-2xl">❌</span>
            <p className="text-red-400 font-semibold">Código no encontrado</p>
          </div>
        )}
      </div>

      {/* Main input */}
      <div className="relative">
        <input
          ref={inputRef}
          id="quick-input"
          type="text"
          inputMode="text"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="mex1, arg10, fwc3..."
          className={cn(
            "w-full rounded-2xl text-center text-3xl font-bold tracking-widest",
            "bg-white/5 border-2 border-white/10 text-white placeholder:text-white/20",
            "focus:outline-none focus:border-emerald-400/60 focus:bg-white/8",
            "transition-all duration-200 py-6 px-6",
            "caret-emerald-400"
          )}
        />
        {value && (
          <button
            onClick={() => { setValue(""); setSuggestions([]); inputRef.current?.focus(); }}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 text-2xl transition-colors"
          >
            ×
          </button>
        )}
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="bg-zinc-900/90 backdrop-blur border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          {suggestions.map((s, i) => (
            <button
              key={s.normalized_code}
              onClick={() => submitCode(s.normalized_code)}
              className={cn(
                "w-full flex items-center gap-3 px-5 py-3 text-left transition-colors",
                "hover:bg-white/5 active:bg-white/10",
                i > 0 && "border-t border-white/5"
              )}
            >
              <span className="font-mono font-bold text-emerald-400 text-sm w-16 shrink-0">
                {s.code}
              </span>
              <span className="text-white font-medium truncate">{s.title}</span>
              <span className="ml-auto text-white/30 text-xs shrink-0">{s.section}</span>
              {s.type === "foil" && (
                <span className="text-amber-400 text-xs ml-1">✨</span>
              )}
            </button>
          ))}
        </div>
      )}

      <p className="text-center text-white/30 text-xs mt-1">
        Escribe el código y presiona <kbd className="bg-white/10 rounded px-1 py-0.5 font-mono">Enter</kbd>
      </p>
    </div>
  );
}
