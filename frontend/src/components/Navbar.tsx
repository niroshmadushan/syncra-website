"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  CalendarCheck2,
  CalendarClock,
  ChevronDown,
  CreditCard,
  Layers,
  LogIn,
  Menu,
  Package,
  Receipt,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  UserCheck,
  UserCircle2,
  Wallet,
  Wrench,
  X,
} from "lucide-react";

interface NavbarProps {
  customerPortalUrl: string;
  bmsPortalUrl: string;
}

const NAV_LINKS = [
  { id: "compare", label: "Why Syncra", icon: ShieldCheck },
  { id: "modules", label: "Modules", icon: Layers, hasDropdown: true },
  { id: "solutions", label: "Solutions", icon: Briefcase },
  { id: "pricing", label: "Pricing", icon: CreditCard },
  { id: "demo", label: "Book Demo", icon: CalendarCheck2 },
];

const QUICK_MODULES = [
  { icon: ShoppingBag, name: "Point of Sale", desc: "Fast retail & shifts", color: "text-blue-600 bg-blue-50" },
  { icon: Package, name: "Inventory", desc: "Batches, POs & stock", color: "text-indigo-600 bg-indigo-50" },
  { icon: CalendarClock, name: "Installments", desc: "EMI & guarantors", color: "text-amber-600 bg-amber-50" },
  { icon: Store, name: "Online Store", desc: "PayHere, Koko & chat", color: "text-emerald-600 bg-emerald-50" },
  { icon: Receipt, name: "Invoicing", desc: "Quotes & tax bills", color: "text-cyan-600 bg-cyan-50" },
  { icon: Wrench, name: "Warranty & RMA", desc: "QR claims & repairs", color: "text-rose-600 bg-rose-50" },
  { icon: Wallet, name: "Finance & IOU", desc: "Ledgers & petty cash", color: "text-violet-600 bg-violet-50" },
  { icon: UserCheck, name: "HR & Payroll", desc: "EPF/ETF & staff portal", color: "text-teal-600 bg-teal-50" },
];

export function Navbar({ customerPortalUrl, bmsPortalUrl }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("modules");
  const [modulesOpen, setModulesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);

      for (const item of [...NAV_LINKS].reverse()) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  const scrollToSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setModulesOpen(false);
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? "px-2.5 pt-2.5 sm:px-5" : "px-0 pt-0"
      }`}
    >
      <div
        className={`relative mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "max-w-[1360px] rounded-2xl border border-slate-200/85 bg-white/90 px-3.5 py-2.5 shadow-[0_14px_40px_-12px_rgba(15,23,42,0.16)] backdrop-blur-2xl sm:px-5"
            : "max-w-full border-b border-slate-200/60 bg-white/80 px-3.5 py-3 backdrop-blur-xl sm:px-6 lg:px-8"
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3">
          {/* Brand */}
          <a href="/" onClick={scrollToTop} className="group flex shrink-0 items-center gap-2.5">
            <div className="relative shrink-0">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-blue-600/25 to-indigo-500/25 opacity-0 blur transition duration-300 group-hover:opacity-100" />
              <img
                src="/syncra-icon.png"
                alt="SYNCRA"
                className="relative h-9 w-9 rounded-xl shadow-sm ring-1 ring-slate-200/80 transition duration-300 group-hover:scale-105 sm:h-10 sm:w-10"
              />
            </div>
            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-[16px] font-black tracking-[-0.03em] text-slate-900 sm:text-[18px]">
                  SYNCRA
                </span>
                <span className="rounded-full bg-gradient-to-r from-blue-600/10 to-indigo-600/10 px-2 py-0.5 text-[9.5px] font-extrabold tracking-wide text-blue-700 ring-1 ring-blue-200/80 sm:text-[10px]">
                  BMS
                </span>
              </div>
              <div className="truncate whitespace-nowrap text-[9.5px] font-bold tracking-[-0.015em] text-blue-600/90 sm:text-[10.5px]">
                Sri Lanka&apos;s #1 Business Management Solution
              </div>
            </div>
          </a>

          {/* Desktop Navigation (Single-line with icons) */}
          <nav className="hidden shrink-0 items-center gap-0.5 rounded-full border border-slate-200/70 bg-slate-100/75 p-1 xl:flex">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.id}
                    className="relative"
                    onMouseEnter={() => setModulesOpen(true)}
                    onMouseLeave={() => setModulesOpen(false)}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => scrollToSection(e, link.id)}
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-semibold tracking-[-0.01em] transition-all duration-200 ${
                        isActive
                          ? "bg-white text-blue-600 shadow-sm ring-1 ring-slate-200/60"
                          : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-3 w-3 shrink-0 transition-transform duration-200 ${
                          modulesOpen ? "rotate-180 text-blue-600" : ""
                        }`}
                      />
                    </a>

                    {modulesOpen && (
                      <div className="animate-nav-dropdown absolute top-full left-0 z-50 mt-2.5 w-[520px] rounded-3xl border border-slate-200/90 bg-white/95 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur-2xl">
                        <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                          <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-tight text-slate-900">
                            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                            All-in-One BMS Modules
                          </div>
                          <span className="text-[11px] font-semibold text-slate-400">
                            Synced in Real-Time
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {QUICK_MODULES.map((m) => {
                            const ModIcon = m.icon;
                            return (
                              <a
                                key={m.name}
                                href="#modules"
                                onClick={(e) => scrollToSection(e, "modules")}
                                className="group/item flex items-center gap-3 rounded-2xl p-2.5 transition hover:bg-slate-50"
                              >
                                <div
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition group-hover/item:scale-105 ${m.color}`}
                                >
                                  <ModIcon className="h-4 w-4" />
                                </div>
                                <div>
                                  <div className="text-xs font-bold text-slate-900 group-hover/item:text-blue-600">
                                    {m.name}
                                  </div>
                                  <div className="text-[11px] text-slate-500">{m.desc}</div>
                                </div>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-semibold tracking-[-0.01em] transition-all duration-200 ${
                    isActive
                      ? "bg-white text-blue-600 shadow-sm ring-1 ring-slate-200/60"
                      : "text-slate-600 hover:bg-white/70 hover:text-slate-900"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Action Buttons (Single-line with icons) */}
          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <a
              href={`${customerPortalUrl}/login`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-[12.5px] font-bold tracking-[-0.01em] text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              <UserCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-600" />
              <span>Customer Portal</span>
            </a>
            <a
              href={`${bmsPortalUrl}/saas/login`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-transparent px-3 py-2 text-[12.5px] font-bold tracking-[-0.01em] text-slate-700 transition hover:border-slate-200 hover:bg-slate-100 hover:text-slate-900"
            >
              <LogIn className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <span>BMS Login</span>
            </a>
            <a
              href={`${customerPortalUrl}/register`}
              className="group relative inline-flex items-center gap-1.5 overflow-hidden whitespace-nowrap rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 px-4 py-2 text-[12.5px] font-bold tracking-[-0.01em] text-white shadow-md shadow-blue-600/25 transition hover:shadow-lg hover:shadow-blue-600/30"
            >
              <span className="animate-nav-shimmer pointer-events-none absolute inset-y-0 left-0 w-10 bg-white/25 blur-[1px]" />
              <Rocket className="relative h-3.5 w-3.5 shrink-0" />
              <span className="relative">Start Free Trial</span>
              <ArrowRight className="relative h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-700 shadow-sm transition hover:bg-slate-50 xl:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Scroll Progress Hairline */}
        <div className="pointer-events-none absolute right-4 bottom-0 left-4 h-[2px] overflow-hidden rounded-full bg-transparent">
          <div
            className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="animate-nav-dropdown mx-2.5 mt-2 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-2xl sm:mx-5 xl:hidden">
          <div className="mb-3 flex items-center gap-2 border-b border-slate-100 pb-2.5 sm:hidden">
            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
            <span className="text-[11px] font-semibold text-slate-600">
              Sri Lanka&apos;s #1 Business Management Solution
            </span>
          </div>
          <div className="grid gap-1.5 text-sm font-bold text-slate-700 sm:grid-cols-2">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 transition ${
                    activeSection === link.id ? "bg-blue-50 text-blue-600" : "hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="whitespace-nowrap">{link.label}</span>
                </a>
              );
            })}
          </div>
          <div className="mt-3 grid grid-cols-1 gap-2 border-t border-slate-100 pt-3 sm:grid-cols-3">
            <a
              href={`${customerPortalUrl}/login`}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700"
            >
              <UserCircle2 className="h-4 w-4 text-blue-600" />
              Customer Portal
            </a>
            <a
              href={`${bmsPortalUrl}/saas/login`}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-700"
            >
              <LogIn className="h-4 w-4 text-slate-500" />
              BMS Login
            </a>
            <a
              href={`${customerPortalUrl}/register`}
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-2.5 text-xs font-bold text-white shadow-sm"
            >
              <Rocket className="h-4 w-4" />
              Start 14-Day Trial
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
