"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

type Shot = { src: string; alt: string };

const LightboxContext = createContext<(shot: Shot) => void>(() => {});

/** Makes its children clickable to open `src` full-screen. */
export function LightboxTrigger({ src, alt, className, children }: Shot & { className?: string; children: React.ReactNode }) {
  const open = useContext(LightboxContext);
  return (
    <button type="button" className={className} onClick={() => open({ src, alt })} aria-label={`Enlarge: ${alt}`}>
      {children}
    </button>
  );
}

/** Full-screen image viewer. Closes on Esc, the close button, or a click outside the image. */
export default function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [shot, setShot] = useState<Shot | null>(null);
  const close = useCallback(() => setShot(null), []);

  useEffect(() => {
    if (!shot) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [shot, close]);

  return (
    <LightboxContext.Provider value={setShot}>
      {children}
      {shot && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={shot.alt}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <div className="w-full flex items-center justify-between pb-3 text-textSecondary text-xs uppercase tracking-wider">
              <span className="font-medium text-textPrimary truncate pr-4">{shot.alt}</span>
              <button
                type="button"
                onClick={close}
                autoFocus
                className="text-textSecondary hover:text-white p-2 rounded-lg bg-darkCard/60 border border-lightBorder transition-colors normal-case"
              >
                ✕ Close (Esc)
              </button>
            </div>
            <div className="wireframe-box w-full max-h-[80vh] rounded-2xl overflow-hidden flex items-center justify-center bg-darkCard">
              {/* Plain img: the viewer shows the full-size original at its own aspect ratio. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shot.src} alt={shot.alt} className="max-w-full max-h-[75vh] object-contain" />
            </div>
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
