"use client";

import { useEffect, useRef, useState } from "react";

export function PremiumCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<"default" | "pointer" | "input">("default");
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia?.("(pointer: fine)")?.matches;
    if (!finePointer) return;
    setEnabled(true);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        if (target.closest("input, textarea, select")) {
          setVariant("input");
        } else if (target.closest("a, button, label, [role='button'], .cursor-pointer")) {
          setVariant("pointer");
        } else {
          setVariant("default");
        }
      }
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <style>{`
        @media (pointer: fine) {
          .premium-cursor-scope,
          .premium-cursor-scope * {
            cursor: none !important;
          }
        }
      `}</style>

      {/* Soft Futuristic Ambient Glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9997] w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.10)_0%,rgba(99,102,241,0.05)_45%,transparent_70%)] transition-opacity duration-300 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Spring-Lagging Outer Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9998] rounded-full transition-[width,height,border-color,background-color,opacity] duration-200 ease-out ${
          visible ? "opacity-100" : "opacity-0"
        } ${
          variant === "pointer"
            ? pressed
              ? "w-8 h-8 border-2 border-indigo-600 bg-blue-500/15"
              : "w-11 h-11 border-2 border-blue-600/80 bg-blue-500/10 backdrop-blur-[1px]"
            : variant === "input"
            ? "w-5 h-7 rounded-md border-2 border-indigo-500/80 bg-indigo-500/5"
            : pressed
            ? "w-6 h-6 border-2 border-blue-600 bg-blue-500/10"
            : "w-8 h-8 border-[1.5px] border-blue-600/50 bg-white/10"
        }`}
      />

      {/* Crisp Center Precision Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] rounded-full transition-[width,height,background-color,opacity] duration-150 ${
          visible ? "opacity-100" : "opacity-0"
        } ${
          variant === "pointer"
            ? "w-2 h-2 bg-indigo-600 shadow-[0_0_10px_rgba(79,70,229,0.8)]"
            : variant === "input"
            ? "w-0.5 h-4 rounded-full bg-indigo-600"
            : "w-2 h-2 bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.65)]"
        }`}
      />
    </>
  );
}

