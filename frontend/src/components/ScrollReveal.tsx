"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
}

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform =
    direction === "left"
      ? "-translate-x-8"
      : direction === "right"
        ? "translate-x-8"
        : direction === "scale"
          ? "scale-95 translate-y-4"
          : "translate-y-7";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? "translate-x-0 translate-y-0 scale-100 opacity-100" : `${hiddenTransform} opacity-0`
      } ${className}`}
    >
      {children}
    </div>
  );
}

const SECTIONS = [
  { id: "hero", label: "Overview" },
  { id: "compare", label: "Why Syncra" },
  { id: "modules", label: "Modules" },
  { id: "solutions", label: "Solutions" },
  { id: "pricing", label: "Pricing" },
  { id: "demo", label: "Book Demo" },
];

export function SectionRail() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      for (const sec of [...SECTIONS].reverse()) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActive(sec.id);
            break;
          }
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <aside
      aria-label="Page sections"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {SECTIONS.map((sec) => {
        const isCurrent = active === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(sec.id)?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex items-center gap-2"
          >
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition-all duration-200 ${
                isCurrent
                  ? "bg-slate-900 text-white opacity-100 shadow-sm"
                  : "bg-white/90 text-slate-600 opacity-0 shadow-sm ring-1 ring-slate-200 group-hover:opacity-100"
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isCurrent
                  ? "h-3 w-3 bg-blue-600 ring-4 ring-blue-600/20"
                  : "h-2 w-2 bg-slate-300 group-hover:bg-blue-400"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}

