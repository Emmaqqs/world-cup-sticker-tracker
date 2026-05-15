"use client";

import { useEffect, useState } from "react";

export function ServiceWorkerRegistrar() {
  const [showUpdate, setShowUpdate] = useState(false);
  const [waitingSW, setWaitingSW] = useState<ServiceWorker | null>(null);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    navigator.serviceWorker
      .register("/sw.js", { scope: "/" })
      .then((registration) => {
        // Detect if there's already a waiting worker (update available)
        if (registration.waiting) {
          setWaitingSW(registration.waiting);
          setShowUpdate(true);
        }

        // Listen for a new SW installing after this page loads
        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          if (!newWorker) return;

          newWorker.addEventListener("statechange", () => {
            if (
              newWorker.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              // A new SW is installed and waiting — there's an update ready
              setWaitingSW(newWorker);
              setShowUpdate(true);
            }
          });
        });
      })
      .catch(console.error);

    // When the controller changes (after skipWaiting), reload the page
    let refreshing = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
  }, []);

  const handleUpdate = () => {
    if (!waitingSW) return;
    waitingSW.postMessage({ type: "SKIP_WAITING" });
    setShowUpdate(false);
  };

  if (!showUpdate) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "1.25rem",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        background: "rgba(20,20,30,0.95)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: "0.75rem",
        padding: "0.75rem 1.25rem",
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        fontSize: "0.875rem",
        color: "#e4e4e7",
        whiteSpace: "nowrap",
      }}
    >
      <span>🔄 Nueva versión disponible</span>
      <button
        onClick={handleUpdate}
        style={{
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          color: "#fff",
          border: "none",
          borderRadius: "0.5rem",
          padding: "0.35rem 0.85rem",
          fontWeight: 600,
          cursor: "pointer",
          fontSize: "0.8rem",
        }}
      >
        Actualizar
      </button>
      <button
        onClick={() => setShowUpdate(false)}
        style={{
          background: "transparent",
          color: "#a1a1aa",
          border: "none",
          cursor: "pointer",
          fontSize: "1rem",
          lineHeight: 1,
          padding: "0.2rem",
        }}
        aria-label="Cerrar"
      >
        ✕
      </button>
    </div>
  );
}
