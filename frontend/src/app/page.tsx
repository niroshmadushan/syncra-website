"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  CreditCard,
  Database,
  Globe,
  Layers,
  Loader2,
  Mail,
  Menu,
  MessageCircle,
  Package,
  Phone,
  Receipt,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { getBmsPortalUrl, getCustomerPortalUrl, getWebsiteApiUrl } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { ScrollReveal, SectionRail } from "@/components/ScrollReveal";
import { PremiumCursor } from "@/components/PremiumCursor";
import { FloatingSupportWidget } from "@/components/FloatingSupportWidget";

interface Plan {
  id: string;
  code: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  maxUsers: number;
  maxProducts: number;
  maxStorageMb: number;
  enabledModules: string[];
  features: string[];
  isPopular?: boolean;
}

interface BmsModule {
  key: string;
  category: string;
  name: string;
  badge: string;
  summary: string;
  highlights: string[];
}

const DEFAULT_PLANS: Plan[] = [
  {
    id: "starter",
    code: "STARTER",
    name: "Starter Plan",
    tagline: "Ideal for solo shops, boutiques & growing startups",
    monthlyPrice: 1499,
    annualPrice: 17988,
    maxUsers: 3,
    maxProducts: 500,
    maxStorageMb: 1024,
    isPopular: false,
    enabledModules: ["POS", "INVENTORY", "INVOICING", "CUSTOMERS", "FINANCE", "PETTY_CASH"],
    features: [
      "Up to 3 Team Users & Role Permissions",
      "500 Inventory SKUs & Batch Stock Tracking",
      "Fast Retail POS & Thermal Receipt Printing",
      "Professional Invoicing & Quotations",
      "Finance Ledger & Petty Cash IOU Control",
      "WhatsApp & Email Support",
    ],
  },
  {
    id: "growth",
    code: "GROWTH",
    name: "Growth Plan",
    tagline: "Most popular for retail chains, electronics & service SMEs",
    monthlyPrice: 1999,
    annualPrice: 23988,
    maxUsers: 10,
    maxProducts: 5000,
    maxStorageMb: 5120,
    isPopular: true,
    enabledModules: [
      "POS",
      "INVENTORY",
      "INVOICING",
      "INSTALLMENTS",
      "CUSTOMERS",
      "FINANCE",
      "PETTY_CASH",
      "WARRANTY",
      "ONLINE_STORE",
    ],
    features: [
      "Up to 10 Team Users + Employee Mobile Portal",
      "5,000 Inventory SKUs, POs & Supplier Tracking",
      "EMI / Installment Plans + Guarantor & WhatsApp Reminders",
      "Warranty Certificates, RMA Claims & QR Tracking",
      "Built-in Online Storefront (PayHere / Koko / Bank Slip)",
      "District-wise Delivery & Live Customer Care Chat",
    ],
  },
  {
    id: "enterprise",
    code: "ENTERPRISE",
    name: "Enterprise Plan",
    tagline: "Full-suite BMS + HR & Payroll for scaling Sri Lankan businesses",
    monthlyPrice: 2999,
    annualPrice: 35988,
    maxUsers: 50,
    maxProducts: 50000,
    maxStorageMb: 20480,
    isPopular: false,
    enabledModules: [
      "POS",
      "INVENTORY",
      "INVOICING",
      "INSTALLMENTS",
      "CUSTOMERS",
      "FINANCE",
      "PETTY_CASH",
      "WARRANTY",
      "ONLINE_STORE",
      "HR",
    ],
    features: [
      "Up to 50 Users & Granular RBAC Permission Matrix",
      "Unlimited-scale Catalog (50,000+ SKUs) & Multi-Warehouse",
      "Complete HR, Attendance, Leave & EPF/ETF Payroll",
      "Dedicated Employee Portal (/user) with Payslips & Field Invoicing",
      "Custom Storefront Templates & Priority Onboarding",
      "Dedicated Account Manager & Automated Daily Backups",
    ],
  },
];

const DEFAULT_MODULES: BmsModule[] = [
  {
    key: "pos",
    category: "Retail & Sales",
    name: "Point of Sale (POS)",
    badge: "Counter Ready",
    summary: "Lightning-fast retail billing with barcode scanning, cash drawer shifts, and thermal receipts.",
    highlights: [
      "Open/close register shifts with denomination counting & Z-reports",
      "Instant WhatsApp digital receipts & 80mm thermal printing",
      "Split payments (Cash, Card, Bank Transfer, Credit)",
    ],
  },
  {
    key: "inventory",
    category: "Operations & Stock",
    name: "Inventory & Procurement",
    badge: "Real-Time Stock",
    summary: "Track batches, serial numbers, purchase orders, supplier balances, and low-stock alerts.",
    highlights: [
      "Purchase Orders, GRN receiving, and Damage/Write-off approvals",
      "Low-stock threshold alerts and FIFO/batch cost valuation",
      "Vehicle fleet & asset dispatch tracking",
    ],
  },
  {
    key: "invoicing",
    category: "Finance & Billing",
    name: "Invoicing & Quotations",
    badge: "Tax & VAT Ready",
    summary: "Create branded quotations and convert them into tax invoices with 1-click PDF & WhatsApp sharing.",
    highlights: [
      "Instant Quotation-to-Invoice conversion",
      "Partial payments, credit notes & overdue aging",
      "Field-visit invoicing directly from the Employee Portal",
    ],
  },
  {
    key: "installments",
    category: "Finance & Billing",
    name: "Installments & EMI Plans",
    badge: "Hire Purchase",
    summary: "Manage weekly or monthly hire-purchase plans with guarantors, NIC docs, and late-fee automation.",
    highlights: [
      "Multiple guarantors, NIC tracking & 5MB PDF agreement uploads",
      "Late fee add/waive & discounted Early Settlement",
      "1-click WhatsApp overdue installment reminders",
    ],
  },
  {
    key: "online-store",
    category: "E-Commerce",
    name: "Online Storefront & Chat",
    badge: "Sri Lanka Gateways",
    summary: "Launch your own branded e-commerce store synced live with your inventory and Sri Lankan payments.",
    highlights: [
      "PayHere, Koko, Mintpay & Bank Slip upload support",
      "Colombo vs Outstation (25 Districts) auto delivery fees",
      "Built-in live Customer Care Chat & Help Desk",
    ],
  },
  {
    key: "warranty",
    category: "Operations & Service",
    name: "Warranty & RMA Service",
    badge: "QR Verified",
    summary: "Issue QR-verified warranty certificates and manage RMA repair tickets with live status updates.",
    highlights: [
      "Public QR warranty verification & status tracking page",
      "Technician assignment & repair workflow tracking",
      "1-click WhatsApp customer status notifications",
    ],
  },
  {
    key: "finance",
    category: "Finance & Billing",
    name: "Double-Entry Finance & Petty Cash",
    badge: "Audit Safe",
    summary: "Full Chart of Accounts, bank reconciliation, tax ledger, and employee Petty Cash IOU tracking.",
    highlights: [
      "Cash, Bank & Petty Cash float top-ups with balanced ledgers",
      "Employee IOU requests, approvals & expense settlements",
      "Profit & Loss, Balance Sheet & Cashflow reports",
    ],
  },
  {
    key: "hr",
    category: "HR & Staff",
    name: "HR, Payroll & Employee Portal",
    badge: "EPF / ETF",
    summary: "Automate attendance, leaves, EPF (8%/12%), ETF (3%), and digital payslips for every staff member.",
    highlights: [
      "Self-service /user portal for staff attendance, leaves & payslips",
      "Granular 1-click role presets (Cashier, Sales, Accountant, Tech)",
      "Field sales quotation & invoice creation on mobile",
    ],
  },
];

const MODULE_ICONS: Record<string, typeof ShoppingBag> = {
  pos: ShoppingBag,
  inventory: Package,
  invoicing: Receipt,
  installments: CalendarClock,
  "online-store": Store,
  warranty: Wrench,
  finance: Wallet,
  hr: UserCheck,
};

const MODULE_IMAGES: Record<string, string> = {
  pos: "/saas-images/retail-team.jpg",
  inventory: "/saas-images/inventory-boxes.jpg",
  invoicing: "/saas-images/finance-team.jpg",
  installments: "/saas-images/laptop-work.jpg",
  "online-store": "/saas-images/client-support.jpg",
  warranty: "/saas-images/shop-stock.jpg",
  finance: "/saas-images/finance-team.jpg",
  hr: "/saas-images/retail-team.jpg",
};

const MODULE_ACCENTS: Record<string, string> = {
  pos: "bg-blue-50 text-blue-600",
  inventory: "bg-indigo-50 text-indigo-600",
  invoicing: "bg-cyan-50 text-cyan-600",
  installments: "bg-amber-50 text-amber-600",
  "online-store": "bg-emerald-50 text-emerald-600",
  warranty: "bg-rose-50 text-rose-600",
  finance: "bg-violet-50 text-violet-600",
  hr: "bg-teal-50 text-teal-600",
};

const SOLUTIONS = [
  {
    title: "Retail & Supermarkets",
    tag: "POS + Stock",
    recommendedPlan: "STARTER",
    planLabel: "Starter • Rs. 1,499/mo",
    image: "/saas-images/retail-team.jpg",
    desc: "Fast barcode billing, shift reconciliation, supplier POs, and instant WhatsApp receipts with zero hardware lock-in.",
    workflows: ["Barcode POS", "Shift Z-Reports", "WhatsApp Bills"],
  },
  {
    title: "Electronics & Mobile Shops",
    tag: "Serial + Warranty + EMI",
    recommendedPlan: "GROWTH",
    planLabel: "Growth • Rs. 1,999/mo",
    image: "/saas-images/shop-stock.jpg",
    desc: "Track IMEI/serial numbers, QR-verified warranty certificates, RMA repair workflows, and monthly installment plans.",
    workflows: ["QR Warranty", "RMA Repairs", "EMI + Guarantors"],
  },
  {
    title: "Wholesale & Distribution",
    tag: "Field Sales + Fleet",
    recommendedPlan: "ENTERPRISE",
    planLabel: "Enterprise • Rs. 2,999/mo",
    image: "/saas-images/inventory-boxes.jpg",
    desc: "Empower field reps to issue quotes and invoices from mobile while tracking warehouse batches, vehicles, and petty cash IOUs.",
    workflows: ["Field Invoicing", "Batch & POs", "Petty Cash IOU"],
  },
  {
    title: "Online & Social Commerce",
    tag: "25-District Storefront",
    recommendedPlan: "GROWTH",
    planLabel: "Growth • Rs. 1,999/mo",
    image: "/saas-images/client-support.jpg",
    desc: "Sell online with PayHere, Koko, Mintpay, or Bank Slip uploads, district-wise delivery fees, and live customer chat.",
    workflows: ["PayHere & Koko", "25-District Fees", "Live Chat"],
  },
];

export default function SyncraWebsitePage() {
  const [plans, setPlans] = useState<Plan[]>(DEFAULT_PLANS);
  const [modules, setModules] = useState<BmsModule[]>(DEFAULT_MODULES);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedModuleKey, setSelectedModuleKey] = useState<string>("pos");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Demo / Contact Lead Form State
  const [fullName, setFullName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [packageCode, setPackageCode] = useState("GROWTH");
  const [message, setMessage] = useState("");
  const [submittingLead, setSubmittingLead] = useState(false);
  const [leadFeedback, setLeadFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Newsletter State
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<string | null>(null);
  const [liveEventIndex, setLiveEventIndex] = useState(0);
  const [heroPhotoIndex, setHeroPhotoIndex] = useState(0);
  const [heroParallax, setHeroParallax] = useState(0);

  const HERO_PHOTOS = [
    {
      src: "/saas-images/retail-team.jpg",
      badge: "Retail & POS Counter",
      caption: "Real-time billing, shifts & WhatsApp receipts",
    },
    {
      src: "/saas-images/finance-team.jpg",
      badge: "Finance & Analytics",
      caption: "Double-entry ledgers, P&L & Petty Cash control",
    },
    {
      src: "/saas-images/laptop-work.jpg",
      badge: "Cloud Owner Workspace",
      caption: "Monitor every branch from anywhere in real time",
    },
    {
      src: "/saas-images/shop-stock.jpg",
      badge: "Inventory & Warranty",
      caption: "Batch tracking, POs & QR-verified RMA claims",
    },
  ];

  const LIVE_EVENTS = [
    { label: "POS Checkout #4821", value: "LKR 24,500", tag: "Retail Counter" },
    { label: "EMI Installment Paid", value: "LKR 18,000", tag: "WhatsApp Receipt" },
    { label: "Online Store Order", value: "LKR 42,900", tag: "Colombo • PayHere" },
    { label: "RMA Warranty QR-0942", value: "Verified", tag: "Service Desk" },
    { label: "Monthly EPF / ETF", value: "Finalized", tag: "HR & Payroll" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveEventIndex((prev) => (prev + 1) % 5);
    }, 2600);
    const photoTimer = setInterval(() => {
      setHeroPhotoIndex((prev) => (prev + 1) % 4);
    }, 4200);
    const onScroll = () => {
      const y = window.scrollY || 0;
      const p = Math.min(1, Math.max(0, y / 650));
      setHeroParallax(p);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearInterval(timer);
      clearInterval(photoTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const bmsPortalUrl = getBmsPortalUrl();
  const customerPortalUrl = getCustomerPortalUrl();

  useEffect(() => {
    const apiUrl = getWebsiteApiUrl();

    fetch(`${apiUrl}/api/plans`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.plans && Array.isArray(data.plans) && data.plans.length > 0) {
          setPlans(data.plans);
        }
      })
      .catch(() => {});

    fetch(`${apiUrl}/api/modules`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.modules && Array.isArray(data.modules) && data.modules.length > 0) {
          setModules(data.modules);
        }
      })
      .catch(() => {});
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(modules.map((m) => m.category)))],
    [modules],
  );

  const filteredModules = useMemo(
    () => (activeCategory === "All" ? modules : modules.filter((m) => m.category === activeCategory)),
    [modules, activeCategory],
  );

  const spotlightModule = useMemo(
    () => filteredModules.find((m) => m.key === selectedModuleKey) || filteredModules[0] || modules[0],
    [filteredModules, selectedModuleKey, modules],
  );

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadFeedback(null);
    setSubmittingLead(true);
    try {
      const res = await fetch(`${getWebsiteApiUrl()}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "DEMO_REQUEST",
          fullName,
          businessName,
          email,
          phone,
          packageCode,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLeadFeedback({ type: "error", text: data?.error || "Could not submit your request." });
      } else {
        setLeadFeedback({
          type: "success",
          text: "Thank you! Our Syncra onboarding specialist will contact you shortly via WhatsApp or Email.",
        });
        setFullName("");
        setBusinessName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setLeadFeedback({
        type: "error",
        text: "Unable to reach the server right now. Please try again or reach us on WhatsApp.",
      });
    } finally {
      setSubmittingLead(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      const res = await fetch(`${getWebsiteApiUrl()}/api/newsletter`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      if (res.ok) {
        setNewsletterStatus("Subscribed! We'll share product updates & SME guides.");
        setNewsletterEmail("");
      } else {
        setNewsletterStatus("Please enter a valid email address.");
      }
    } catch {
      setNewsletterStatus("Subscription service unavailable right now.");
    }
  };

  return (
    <div className="premium-cursor-scope min-h-screen overflow-x-hidden bg-slate-50 text-slate-900">
      <PremiumCursor />
      <FloatingSupportWidget />
      <Navbar customerPortalUrl={customerPortalUrl} bmsPortalUrl={bmsPortalUrl} />
      <SectionRail />

      {/* SECTION 1: Aggressive Animated Light-Theme Hero with Real Photos & Financial Charts */}
      <section
        id="hero"
        className="hero-grid-bg relative flex min-h-[92vh] items-center overflow-hidden border-b border-slate-200 bg-gradient-to-br from-white via-blue-50/60 to-indigo-50/80 pt-20 pb-12 text-slate-900 sm:pt-24 sm:pb-14 lg:pt-20 lg:pb-10"
      >
        {/* Sweeping Aurora Glow Orbs */}
        <div className="animate-aurora-sweep pointer-events-none absolute -top-28 -left-24 h-[32rem] w-[32rem] rounded-full bg-blue-500/20 blur-[110px]" />
        <div className="animate-aurora-sweep pointer-events-none absolute -right-20 bottom-0 h-[34rem] w-[34rem] rounded-full bg-indigo-500/20 blur-[120px]" />
        <div className="animate-pulse-glow pointer-events-none absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[100px]" />

        {/* Animated Background Financial Charts & Bars */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 460"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-72 w-full opacity-70 sm:h-96"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroChartFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="heroChartFill2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,380 C160,340 240,240 380,270 C520,300 620,150 780,185 C940,220 1080,95 1240,125 C1340,144 1400,70 1440,52 L1440,460 L0,460 Z"
            fill="url(#heroChartFill)"
          />
          <path
            d="M0,410 C180,385 300,315 450,325 C600,335 720,235 890,250 C1050,265 1200,175 1440,135 L1440,460 L0,460 Z"
            fill="url(#heroChartFill2)"
          />
          <path
            d="M0,380 C160,340 240,240 380,270 C520,300 620,150 780,185 C940,220 1080,95 1240,125 C1340,144 1400,70 1440,52"
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
            className="animate-chart-draw"
          />
          <path
            d="M0,410 C180,385 300,315 450,325 C600,335 720,235 890,250 C1050,265 1200,175 1440,135"
            fill="none"
            stroke="#10b981"
            strokeWidth="2.5"
            strokeDasharray="10 10"
            opacity="0.75"
            className="animate-chart-flow"
          />
          {/* Pulsing Data Nodes */}
          <circle cx="380" cy="270" r="6" fill="#2563eb" className="animate-pulse" />
          <circle cx="780" cy="185" r="6" fill="#2563eb" className="animate-pulse" />
          <circle cx="1240" cy="125" r="7" fill="#06b6d4" className="animate-pulse" />
        </svg>

        {/* Drifting Background Financial Objects */}
        <div className="animate-drift-slow pointer-events-none absolute top-20 left-6 hidden rounded-2xl border border-blue-200/80 bg-white/85 px-4 py-2.5 shadow-lg shadow-blue-900/5 backdrop-blur-md xl:flex xl:items-center xl:gap-3">
          <div className="flex h-8 items-end gap-1">
            {[40, 65, 50, 90, 100].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%`, animationDelay: `${i * 150}ms` }}
                className="animate-bar-grow w-1.5 rounded-full bg-blue-600"
              />
            ))}
          </div>
          <div>
            <div className="text-[10px] font-bold text-slate-400">GROSS MARGIN</div>
            <div className="text-xs font-black text-emerald-600">▲ +42.8% MoM</div>
          </div>
        </div>

        <div className="animate-drift-reverse pointer-events-none absolute bottom-10 left-[44%] hidden rounded-2xl border border-indigo-200/80 bg-white/85 px-4 py-2.5 shadow-lg shadow-indigo-900/5 backdrop-blur-md lg:flex lg:items-center lg:gap-2.5">
          <TrendingUp className="h-4 w-4 text-blue-600" />
          <span className="text-[11px] font-extrabold text-slate-800">Live POS Volume • LKR 1.42M+</span>
        </div>

        <div
          className="relative mx-auto w-full max-w-[1440px] px-4 transition-transform duration-150 ease-out will-change-transform sm:px-6 lg:px-10 xl:px-14"
          style={{
            transform: `translate3d(0, ${-heroParallax * 42}px, 0) scale(${1 - heroParallax * 0.04})`,
            opacity: Math.max(0, 1 - heroParallax * 1.35),
          }}
        >
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-900/10 bg-slate-900 px-3 py-1 text-[9.5px] font-extrabold tracking-wider text-white shadow-sm sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[11px] sm:shadow-md">
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emerald-400 sm:h-2 sm:w-2" />
                STOP PAYING RS. 150,000+ FOR LEGACY POS
              </div>

              <h1 className="mt-3.5 text-[1.68rem] leading-[1.15] font-black tracking-[-0.03em] text-slate-950 sm:mt-5 sm:text-5xl lg:text-[3.85rem] lg:leading-[1.04]">
                Own Your Business.{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  Command Every Rupee
                </span>{" "}
                in Real Time.
              </h1>

              <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-slate-700 sm:mt-6 sm:text-lg">
                One unified cloud engine for{" "}
                <strong className="font-extrabold text-slate-950">
                  POS, Inventory, Invoicing, Installments, Double-Entry Finance, Petty Cash, Warranty, Online Storefront &amp; HR Payroll
                </strong>{" "}
                — live in 60 seconds from <strong className="font-extrabold text-blue-600">LKR 1,499/mo</strong>.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3.5">
                <a
                  href={`${customerPortalUrl}/register`}
                  className="group relative inline-flex items-center justify-center gap-1.5 overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 px-4 py-2.5 text-[11.5px] font-extrabold text-white shadow-lg shadow-blue-600/25 transition hover:scale-[1.03] sm:rounded-2xl sm:px-7 sm:py-4 sm:text-sm sm:shadow-xl sm:shadow-blue-600/30"
                >
                  <span className="animate-nav-shimmer pointer-events-none absolute inset-y-0 left-0 w-12 bg-white/30 blur-[1px]" />
                  <Rocket className="relative h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  <span className="relative whitespace-nowrap">Start 14-Day Trial</span>
                  <ArrowRight className="relative h-3.5 w-3.5 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
                </a>
                <a
                  href="#demo"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-[11.5px] font-extrabold text-slate-900 shadow-xs transition hover:border-slate-400 hover:bg-slate-50 sm:rounded-2xl sm:border-2 sm:px-6 sm:py-3.5 sm:text-sm sm:shadow-sm"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-600 sm:h-4 sm:w-4" />
                  <span className="whitespace-nowrap">Book Live Demo</span>
                </a>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-4 sm:gap-3.5">
                {[
                  { label: "Unified Modules", value: "10+", accent: "text-blue-600" },
                  { label: "Starting Monthly", value: "Rs. 1,499", accent: "text-slate-950" },
                  { label: "Hardware Lock-in", value: "Rs. 0", accent: "text-emerald-600" },
                  { label: "District Storefront", value: "25", accent: "text-indigo-600" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-200 bg-white/95 p-2.5 shadow-xs backdrop-blur transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-md sm:rounded-2xl sm:p-3.5 sm:shadow-sm"
                  >
                    <div className={`text-base font-black sm:text-xl ${stat.accent}`}>{stat.value}</div>
                    <div className="text-[10px] font-semibold text-slate-500 sm:text-[11px]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Real-Photo Showcase + Floating Financial Chart */}
            <div className="relative lg:col-span-6">
              {/* Top-Right Floating Savings Pill */}
              <div className="animate-hero-float absolute -top-4 right-2 z-20 hidden rounded-2xl border border-emerald-300 bg-white/95 px-4 py-2.5 shadow-xl shadow-emerald-900/10 backdrop-blur sm:flex sm:items-center sm:gap-2.5">
                <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                <div>
                  <div className="text-[11px] font-black text-slate-900">Save Rs. 150,000+</div>
                  <div className="text-[10px] font-bold text-emerald-600">Zero proprietary POS needed</div>
                </div>
              </div>

              {/* Real Image Carousel Frame with Glowing Gradient Border */}
              <div className="relative rounded-[2.1rem] bg-gradient-to-br from-blue-600/20 via-indigo-500/15 to-cyan-400/20 p-[2px] shadow-2xl shadow-blue-900/15">
                <div className="relative overflow-hidden rounded-[2rem] bg-white p-3">
                  <div className="relative h-[210px] overflow-hidden rounded-[1.25rem] sm:h-[420px] sm:rounded-[1.5rem] xl:h-[460px]">
                    {HERO_PHOTOS.map((photo, idx) => (
                      <img
                        key={photo.src}
                        src={photo.src}
                        alt={photo.badge}
                        className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                          heroPhotoIndex === idx ? "scale-100 opacity-100" : "scale-105 opacity-0"
                        }`}
                      />
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/15 to-transparent" />

                    {/* Top-Left Live Tag */}
                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-slate-950/70 px-3.5 py-1.5 text-[11px] font-extrabold text-white backdrop-blur-md">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                      {HERO_PHOTOS[heroPhotoIndex].badge}
                    </div>

                    {/* Bottom Caption & Photo Switcher */}
                    <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                      <div className="text-white">
                        <div className="text-[10px] font-extrabold tracking-wider text-cyan-300">
                          SYNCRA LIVE WORKSPACE
                        </div>
                        <div className="text-sm font-black sm:text-base">
                          {HERO_PHOTOS[heroPhotoIndex].caption}
                        </div>
                      </div>
                      <div className="flex shrink-0 gap-1.5">
                        {HERO_PHOTOS.map((p, idx) => (
                          <button
                            key={p.src}
                            type="button"
                            onClick={() => setHeroPhotoIndex(idx)}
                            aria-label={`Show ${p.badge}`}
                            className={`h-2 rounded-full transition-all ${
                              heroPhotoIndex === idx ? "w-6 bg-white" : "w-2 bg-white/50 hover:bg-white/80"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Live Financial Ticker & Animated Bar Chart */}
                  <div className="mt-3 grid gap-3 sm:grid-cols-12">
                    <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 sm:col-span-7">
                      <div>
                        <div className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600">
                          {LIVE_EVENTS[liveEventIndex].tag}
                        </div>
                        <div className="mt-0.5 text-xs font-extrabold text-slate-900">
                          {LIVE_EVENTS[liveEventIndex].label}
                        </div>
                      </div>
                      <span className="rounded-xl bg-blue-600 px-2.5 py-1 font-mono text-xs font-extrabold text-white">
                        {LIVE_EVENTS[liveEventIndex].value}
                      </span>
                    </div>

                    {/* Mini Animated Financial Bar Chart */}
                    <div className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-slate-50 px-4 py-3 sm:col-span-5">
                      <div>
                        <div className="text-[10px] font-bold text-slate-500">WEEKLY SALES</div>
                        <div className="text-xs font-black text-emerald-600">+28.4% Growth</div>
                      </div>
                      <div className="flex h-8 items-end gap-1">
                        {[45, 70, 55, 85, 65, 95, 100].map((h, i) => (
                          <span
                            key={i}
                            style={{ height: `${h}%`, animationDelay: `${i * 180}ms` }}
                            className="animate-bar-grow w-1.5 rounded-full bg-gradient-to-t from-blue-600 to-cyan-400"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Smooth Scroll Transition Cue to Section 2 */}
        <button
          type="button"
          onClick={() => document.getElementById("compare")?.scrollIntoView({ behavior: "smooth" })}
          className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full border border-slate-200/90 bg-white/90 px-4 py-1.5 text-[11px] font-bold text-slate-600 shadow-sm backdrop-blur transition hover:border-blue-300 hover:text-blue-600 lg:inline-flex"
        >
          <span className="h-2 w-2 animate-bounce rounded-full bg-blue-600" />
          Scroll to Why Syncra
        </button>
      </section>

      {/* SECTION 2: Why Syncra — Light-Theme 2026 -> 2027 -> 2028 Evolution Timeline */}
      <section
        id="compare"
        className="relative flex items-center overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white via-slate-50/70 to-blue-50/35 py-10 sm:py-14 lg:min-h-screen lg:py-16"
      >
        {/* Soft Dot-Matrix & Light Halo Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage: "radial-gradient(rgba(37, 99, 235, 0.18) 1.2px, transparent 1.2px)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="animate-drift-slow pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-blue-200/35 blur-3xl" />
        <div className="animate-drift-reverse pointer-events-none absolute right-1/4 -bottom-24 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <ScrollReveal direction="up">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[10px] font-extrabold tracking-wider text-blue-700">
                <Sparkles className="h-3.5 w-3.5" />
                WHY SYNCRA • BUILT FOR TODAY, ENGINEERED FOR 2028
              </span>
              <h2 className="mt-2.5 text-[1.45rem] leading-tight font-black tracking-[-0.03em] text-slate-950 sm:mt-3 sm:text-4xl lg:text-[2.65rem]">
                Cut Rs. 150,000+ Today.{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  Evolve Into an AI Business by 2028.
                </span>
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Start with Sri Lanka&apos;s most cost-effective cloud BMS now, and unlock autonomous AI lead generation, Meta campaigns &amp; ad design tools as we scale together.
              </p>
            </div>
          </ScrollReveal>

          {/* Animated Timeline Connector Rail (Desktop) */}
          <ScrollReveal direction="up" delay={80}>
            <div className="relative mx-auto mt-8 hidden max-w-5xl items-center justify-between px-12 lg:flex">
              <div className="absolute right-16 left-16 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-slate-200">
                <div className="h-full w-full bg-gradient-to-r from-emerald-500 via-blue-600 to-indigo-600" />
              </div>
              {[
                { year: "2026 • LIVE NOW", dot: "bg-emerald-500 ring-emerald-500/20", text: "text-emerald-700 bg-emerald-50 border-emerald-200" },
                { year: "2027 • AI AGENTS", dot: "bg-blue-600 ring-blue-600/20", text: "text-blue-700 bg-blue-50 border-blue-200" },
                { year: "2028 • AUTONOMOUS", dot: "bg-indigo-600 ring-indigo-600/20", text: "text-indigo-700 bg-indigo-50 border-indigo-200" },
              ].map((node) => (
                <div key={node.year} className="relative z-10 flex flex-col items-center gap-1.5">
                  <span className={`rounded-full border px-3 py-0.5 text-[10px] font-extrabold tracking-wider shadow-sm ${node.text}`}>
                    {node.year}
                  </span>
                  <span className={`h-3.5 w-3.5 rounded-full ring-4 ${node.dot}`} />
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* 3-Stage Light-Theme Timeline Cards with Real Photos */}
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {[
              {
                year: "2026 • LIVE TODAY",
                badge: "SAVE RS. 150,000+",
                badgeStyle: "bg-emerald-500 text-white",
                borderStyle: "border-emerald-200/90 hover:border-emerald-400",
                icon: ShieldCheck,
                iconBg: "bg-emerald-50 text-emerald-600",
                image: "/saas-images/retail-team.jpg",
                title: "Zero-Hardware Cloud BMS",
                subtitle: "From LKR 1,499/mo • Instant Launch",
                points: [
                  "Replace Rs. 150,000+ legacy POS with any laptop or tablet",
                  "Soft-copy PDFs, WhatsApp receipts & QR warranties cut paper waste",
                  "POS, Inventory, Finance, Installments, Store & HR unified",
                ],
                delay: 100,
              },
              {
                year: "2027 • NEXT WAVE",
                badge: "AI LEAD AGENTS",
                badgeStyle: "bg-blue-600 text-white",
                borderStyle: "border-blue-200/90 hover:border-blue-400",
                icon: Bot,
                iconBg: "bg-blue-50 text-blue-600",
                image: "/saas-images/finance-team.jpg",
                title: "AI Sales & Smart Copilot",
                subtitle: "Automated Lead Capture & Forecasting",
                points: [
                  "24/7 AI agents qualify WhatsApp & web leads straight to CRM",
                  "AI stock-out predictions & overdue installment risk alerts",
                  "Automated customer follow-ups that boost repeat sales",
                ],
                delay: 180,
              },
              {
                year: "2028 • FUTURE SUITE",
                badge: "META ADS + AI STUDIO",
                badgeStyle: "bg-indigo-600 text-white",
                borderStyle: "border-indigo-200/90 hover:border-indigo-400",
                icon: TrendingUp,
                iconBg: "bg-indigo-50 text-indigo-600",
                image: "/saas-images/laptop-work.jpg",
                title: "AI Ad Studio & Meta Campaigns",
                subtitle: "Full-Funnel Growth Inside Syncra",
                points: [
                  "Launch & optimize Facebook & Meta ad campaigns inside Syncra",
                  "AI Post & Ad Designer creates banners from live catalog photos",
                  "Real-time ad ROAS synced directly with POS & online orders",
                ],
                delay: 260,
              },
            ].map((stage) => {
              const StageIcon = stage.icon;
              return (
                <ScrollReveal key={stage.year} delay={stage.delay} direction="up">
                  <div
                    className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${stage.borderStyle}`}
                  >
                    <div className="relative h-36 overflow-hidden sm:h-44">
                      <img
                        src={stage.image}
                        alt={stage.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/15 to-transparent" />
                      <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold tracking-wider shadow ${stage.badgeStyle}`}>
                          {stage.badge}
                        </span>
                      </div>
                      <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-end justify-between text-white">
                        <div>
                          <div className="text-[10px] font-extrabold tracking-wider text-blue-200">
                            {stage.year}
                          </div>
                          <div className="text-lg font-black leading-tight">{stage.title}</div>
                        </div>
                        <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow ${stage.iconBg}`}>
                          <StageIcon className="h-4 w-4" />
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <div className="text-xs font-extrabold text-blue-600">{stage.subtitle}</div>
                        <ul className="mt-3 space-y-2.5 text-xs font-medium text-slate-600">
                          {stage.points.map((pt) => (
                            <li key={pt} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: Interactive Real-Photo Modules Showcase */}
      <section
        id="modules"
        className="relative flex items-center overflow-hidden border-b border-slate-200 bg-slate-50 py-10 sm:py-14 lg:min-h-screen lg:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <ScrollReveal direction="left">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[10px] font-extrabold tracking-wider text-blue-700">
                  <Layers className="h-3.5 w-3.5" />
                  COMPLETE BMS SUITE • 8 INTEGRATED MODULES
                </span>
                <h2 className="mt-2 text-[1.45rem] leading-tight font-black tracking-[-0.03em] text-slate-950 sm:mt-2.5 sm:text-4xl">
                  Every Module Your Business Needs —{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Connected
                  </span>
                </h2>
              </div>
            </ScrollReveal>

            {/* Category Filter Pills */}
            <ScrollReveal direction="right" delay={60}>
              <div className="flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-[10.5px] font-bold transition sm:px-3.5 sm:text-[11px] ${
                      activeCategory === cat
                        ? "bg-slate-950 text-white shadow-sm"
                        : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <div className="mt-7 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Left: Interactive Real-Photo Module Spotlight */}
            {spotlightModule && (
              <ScrollReveal direction="left" delay={80} className="lg:col-span-5">
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg shadow-slate-200/60">
                  <div className="relative h-40 overflow-hidden sm:h-64">
                    <img
                      src={MODULE_IMAGES[spotlightModule.key] || "/saas-images/retail-team.jpg"}
                      alt={spotlightModule.name}
                      className="h-full w-full object-cover transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent" />
                    <span className="absolute top-4 left-4 rounded-full bg-blue-600 px-3 py-1 text-[10px] font-extrabold tracking-wider text-white shadow">
                      {spotlightModule.badge}
                    </span>
                    <div className="absolute right-5 bottom-4 left-5 text-white">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-cyan-300">
                        {spotlightModule.category}
                      </div>
                      <h3 className="mt-0.5 text-2xl font-black">{spotlightModule.name}</h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                    <div>
                      <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {spotlightModule.summary}
                      </p>
                      <ul className="mt-4 space-y-2.5 border-t border-slate-100 pt-4">
                        {spotlightModule.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-xs font-medium text-slate-700">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-[11px] font-bold text-slate-400">
                        Synced live with all modules
                      </span>
                      <a
                        href={`${customerPortalUrl}/register`}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-blue-700"
                      >
                        Try Module Free
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            )}

            {/* Right: 2x4 Compact Interactive Module Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:col-span-7">
              {filteredModules.map((mod, idx) => {
                const Icon = MODULE_ICONS[mod.key] || Layers;
                const accent = MODULE_ACCENTS[mod.key] || "bg-blue-50 text-blue-600";
                const isSelected = spotlightModule?.key === mod.key;
                return (
                  <ScrollReveal key={mod.key} delay={(idx % 4) * 55} direction="up">
                    <button
                      type="button"
                      onClick={() => setSelectedModuleKey(mod.key)}
                      onMouseEnter={() => setSelectedModuleKey(mod.key)}
                      className={`flex h-full w-full flex-col justify-between rounded-2xl border p-3 text-left transition duration-200 sm:p-4 ${
                        isSelected
                          ? "border-blue-600 bg-white shadow-md shadow-blue-600/10 ring-2 ring-blue-600/15"
                          : "border-slate-200 bg-white/90 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-sm"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${accent}`}>
                            <Icon className="h-4 w-4" />
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[9px] font-extrabold ${
                              isSelected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {mod.badge}
                          </span>
                        </div>
                        <h3 className="mt-3 text-sm font-extrabold text-slate-900">{mod.name}</h3>
                        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-slate-500">
                          {mod.summary}
                        </p>
                      </div>
                    </button>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Industry Solutions */}
      <section
        id="solutions"
        className="relative flex items-center overflow-hidden border-b border-slate-200 bg-white py-10 sm:py-14 lg:min-h-screen lg:py-16"
      >
        <div className="animate-drift-slow pointer-events-none absolute -top-20 right-10 h-72 w-72 rounded-full bg-indigo-100/50 blur-3xl" />
        <div className="animate-drift-reverse pointer-events-none absolute bottom-0 left-10 h-72 w-72 rounded-full bg-blue-100/40 blur-3xl" />

        <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <ScrollReveal direction="left">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-[10px] font-extrabold tracking-wider text-indigo-700">
                  <Building2 className="h-3.5 w-3.5" />
                  SRI LANKA SME SOLUTIONS
                </span>
                <h2 className="mt-2 text-[1.45rem] leading-tight font-black tracking-[-0.03em] text-slate-950 sm:mt-2.5 sm:text-4xl">
                  Tailored for{" "}
                  <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
                    Sri Lankan Businesses
                  </span>
                </h2>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={60}>
              <p className="max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm">
                Whether you run one retail counter in Kandy or a multi-branch distribution team in Colombo, Syncra adapts to your workflow out of the box.
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-6 grid gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {SOLUTIONS.map((sol, idx) => (
              <ScrollReveal key={sol.title} delay={idx * 75} direction="up">
                <div className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/70 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-indigo-300 hover:bg-white hover:shadow-xl">
                  <div>
                    <div className="relative h-36 overflow-hidden sm:h-48">
                      <img
                        src={sol.image}
                        alt={sol.title}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/15 to-transparent" />
                      <span className="absolute top-3.5 left-3.5 rounded-full bg-slate-950/80 px-2.5 py-1 text-[10px] font-extrabold text-white backdrop-blur">
                        {sol.tag}
                      </span>
                      <div className="absolute right-4 bottom-3.5 left-4 text-white">
                        <h3 className="text-lg font-black leading-tight">{sol.title}</h3>
                      </div>
                    </div>

                    <div className="p-5">
                      <p className="text-xs leading-relaxed text-slate-600">{sol.desc}</p>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {sol.workflows.map((wf) => (
                          <span
                            key={wf}
                            className="rounded-lg border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-700"
                          >
                            {wf}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-200/70 bg-white/80 px-5 py-3">
                    <span className="text-[11px] font-extrabold text-indigo-600">{sol.planLabel}</span>
                    <a
                      href={`${customerPortalUrl}/register?plan=${sol.recommendedPlan}`}
                      className="inline-flex items-center gap-1 text-[11px] font-extrabold text-slate-900 transition group-hover:text-blue-600"
                    >
                      Launch
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Sri Lanka Readiness Strip */}
          <ScrollReveal direction="up" delay={140}>
            <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl border border-slate-200 bg-slate-50/90 p-2.5 sm:mt-7 sm:gap-3 sm:p-4 lg:grid-cols-4">
              {[
                { icon: Globe, label: "25 Districts Delivery", sub: "Colombo vs Outstation auto rates" },
                { icon: CreditCard, label: "Sri Lankan Gateways", sub: "PayHere, Koko, Mintpay & Bank Slip" },
                { icon: UserCheck, label: "EPF / ETF Compliant", sub: "8% / 12% EPF & 3% ETF built in" },
                { icon: ShieldCheck, label: "100% LKR Cloud Billing", sub: "Zero hidden FX or hardware fees" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-xs">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold text-slate-900">{item.label}</div>
                      <div className="text-[10.5px] text-slate-500">{item.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 5: Pricing Section */}
      <section
        id="pricing"
        className="relative flex items-center overflow-hidden border-b border-slate-200 bg-gradient-to-b from-slate-50 via-white to-blue-50/40 py-10 sm:py-14 lg:min-h-screen lg:py-16"
      >
        <div className="animate-drift-slow pointer-events-none absolute top-10 left-10 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />
        <div className="animate-drift-reverse pointer-events-none absolute right-10 bottom-10 h-72 w-72 rounded-full bg-indigo-100/45 blur-3xl" />

        <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <ScrollReveal direction="up">
            <div className="flex flex-col items-center justify-between gap-4 text-center lg:flex-row lg:text-left">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-[10px] font-extrabold tracking-wider text-blue-700">
                  <CreditCard className="h-3.5 w-3.5" />
                  TRANSPARENT LKR PRICING
                </span>
                <h2 className="mt-2 text-[1.45rem] leading-tight font-black tracking-[-0.03em] text-slate-950 sm:mt-2.5 sm:text-4xl">
                  Simple Plans That{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Grow With Your Business
                  </span>
                </h2>
              </div>

              <div className="inline-flex items-center rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
                <button
                  type="button"
                  onClick={() => setBillingCycle("monthly")}
                  className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                    billingCycle === "monthly" ? "bg-slate-950 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Monthly Billing
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle("annual")}
                  className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                    billingCycle === "annual" ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Annual (12 Months)
                </button>
              </div>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid gap-7 lg:grid-cols-3 lg:gap-6">
            {plans.map((plan, idx) => {
              const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.monthlyPrice * 12;
              return (
                <ScrollReveal key={plan.code} delay={idx * 90} direction="up">
                  <div
                    className={`relative flex h-full flex-col justify-between rounded-3xl p-5 transition duration-300 hover:-translate-y-1.5 sm:p-6 ${
                      plan.isPopular
                        ? "mt-2 border-2 border-blue-600 bg-white shadow-2xl shadow-blue-600/15 lg:mt-0"
                        : "border border-slate-200 bg-white/95 shadow-sm hover:border-blue-300 hover:shadow-lg"
                    }`}
                  >
                    {plan.isPopular && (
                      <span className="absolute -top-3.5 right-6 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-3.5 py-1 text-[10px] font-extrabold tracking-wider text-white shadow">
                        <Sparkles className="h-3 w-3" />
                        MOST POPULAR
                      </span>
                    )}

                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600">
                          {plan.code}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-bold text-slate-600">
                          14-Day Free Trial
                        </span>
                      </div>
                      <h3 className="mt-1 text-2xl font-black text-slate-950">{plan.name}</h3>
                      <p className="mt-1 text-xs text-slate-600">{plan.tagline}</p>

                      <div className="mt-4 flex items-baseline gap-1.5 sm:mt-5">
                        <span className="text-xs font-extrabold text-slate-500 sm:text-sm">LKR</span>
                        <span className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                          {Number(price).toLocaleString()}
                        </span>
                        <span className="text-xs font-bold text-slate-500">
                          /{billingCycle === "monthly" ? "month" : "12 months"}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl border border-slate-200/80 bg-slate-50 p-3 text-center">
                        <div>
                          <div className="text-xs font-black text-slate-900">{plan.maxUsers}</div>
                          <div className="text-[10px] font-semibold text-slate-500">Users</div>
                        </div>
                        <div>
                          <div className="text-xs font-black text-slate-900">
                            {plan.maxProducts >= 50000 ? "Unlimited" : plan.maxProducts.toLocaleString()}
                          </div>
                          <div className="text-[10px] font-semibold text-slate-500">Products</div>
                        </div>
                        <div>
                          <div className="text-xs font-black text-slate-900">
                            {Math.round(plan.maxStorageMb / 1024)} GB
                          </div>
                          <div className="text-[10px] font-semibold text-slate-500">Storage</div>
                        </div>
                      </div>

                      <ul className="mt-5 space-y-2">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-col gap-2">
                      <a
                        href={`${customerPortalUrl}/register?plan=${encodeURIComponent(plan.code)}&cycle=${billingCycle}`}
                        className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-xs font-extrabold transition ${
                          plan.isPopular
                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/25 hover:opacity-95"
                            : "bg-slate-950 text-white hover:bg-slate-800"
                        }`}
                      >
                        Get Started with {plan.name}
                        <ArrowRight className="h-4 w-4" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setPackageCode(plan.code);
                          document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50"
                      >
                        Request Guided Demo
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: Book Demo / Free Onboarding */}
      <section
        id="demo"
        className="relative flex items-center overflow-hidden bg-white py-10 sm:py-14 lg:min-h-screen lg:py-16"
      >
        <div className="animate-drift-slow pointer-events-none absolute top-12 right-12 h-72 w-72 rounded-full bg-emerald-100/45 blur-3xl" />
        <div className="animate-drift-reverse pointer-events-none absolute bottom-12 left-12 h-72 w-72 rounded-full bg-blue-100/45 blur-3xl" />

        <div className="relative mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-14">
          <ScrollReveal direction="scale">
            <div className="grid gap-6 rounded-3xl border border-slate-200 bg-slate-50/70 p-4 shadow-xl shadow-slate-200/50 sm:gap-8 sm:rounded-[2.2rem] sm:p-6 lg:grid-cols-12 lg:p-10">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <div className="relative mb-4 h-36 overflow-hidden rounded-2xl border border-slate-200 shadow-sm sm:mb-5 sm:h-44">
                    <img
                      src="/saas-images/client-support.jpg"
                      alt="Syncra Free Onboarding Specialist"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-extrabold tracking-wider text-white shadow">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                      FREE ONBOARDING &amp; DEMO
                    </span>
                    <div className="absolute bottom-3 left-4 text-white">
                      <div className="text-[10px] font-bold text-cyan-200">SRI LANKA SME DESK</div>
                      <div className="text-sm font-black">1-on-1 Live Setup &amp; Data Migration</div>
                    </div>
                  </div>

                  <h2 className="text-2xl font-black tracking-[-0.03em] text-slate-950 sm:text-3xl">
                    Ready to Modernize{" "}
                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      Your Business?
                    </span>
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Tell us about your shop or company. Our onboarding specialist will walk you through the exact modules you need and help import your products and customers.
                  </p>
                </div>

                <div className="mt-6 space-y-3 text-xs text-slate-700">
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-extrabold text-slate-900">WhatsApp &amp; Phone Walkthrough</div>
                      <div className="text-[11px] text-slate-500">Fast onboarding in Sinhala or English</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-extrabold text-slate-900">14-Day Risk-Free Trial</div>
                      <div className="text-[11px] text-slate-500">Zero credit card or hardware lock-in</div>
                    </div>
                  </div>
                  <a
                    href={`${customerPortalUrl}/register`}
                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-extrabold text-blue-600 hover:underline"
                  >
                    Prefer self-signup? Create Admin Account Now
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <form
                onSubmit={handleLeadSubmit}
                className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6 lg:col-span-7 lg:p-7"
              >
                <div className="border-b border-slate-100 pb-3">
                  <div className="text-sm font-black text-slate-900">Book Your Live Demo Session</div>
                  <div className="text-[11px] text-slate-500">
                    Submit your details below — we typically respond within 30 minutes.
                  </div>
                </div>

                {leadFeedback && (
                  <div
                    className={`rounded-2xl border p-4 text-xs font-semibold ${
                      leadFeedback.type === "success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-rose-200 bg-rose-50 text-rose-800"
                    }`}
                  >
                    {leadFeedback.text}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Kasun Perera"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">Business Name</label>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="e.g. Lanka Tech Mart"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.lk"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">WhatsApp / Phone</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="077 123 4567"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-slate-700">Interested Plan</label>
                    <select
                      value={packageCode}
                      onChange={(e) => setPackageCode(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold outline-none transition focus:border-blue-500 focus:bg-white"
                    >
                      <option value="STARTER">Starter (Rs. 1,499)</option>
                      <option value="GROWTH">Growth (Rs. 1,999)</option>
                      <option value="ENTERPRISE">Enterprise (Rs. 2,999)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-slate-700">
                    What modules or workflow do you need?
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your outlets, staff count, POS, installments, or online store needs..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingLead}
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-600 px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/25 transition hover:opacity-95 disabled:opacity-60"
                >
                  <span className="animate-nav-shimmer pointer-events-none absolute inset-y-0 left-0 w-12 bg-white/25 blur-[1px]" />
                  {submittingLead ? (
                    <Loader2 className="relative h-4 w-4 animate-spin" />
                  ) : (
                    <Zap className="relative h-4 w-4" />
                  )}
                  <span className="relative">
                    {submittingLead ? "Submitting Request..." : "Request Free Demo & Consultation"}
                  </span>
                </button>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Next-Level SaaS Footer */}
      <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-950 pt-14 pb-24 text-slate-300 sm:pt-16 sm:pb-10">
        {/* Top Glowing Hairline */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-70" />
        <div className="pointer-events-none absolute -top-24 left-1/3 h-64 w-96 rounded-full bg-blue-600/15 blur-[110px]" />

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 xl:px-14">
          {/* Top CTA Banner inside Footer */}
          <ScrollReveal direction="up">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/10 bg-gradient-to-r from-blue-600/20 via-indigo-600/15 to-slate-900 p-4 backdrop-blur sm:mb-12 sm:flex-row sm:items-center sm:gap-6 sm:rounded-3xl sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-wider text-cyan-300">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  START IN 60 SECONDS • 14-DAY FREE TRIAL
                </div>
                <h3 className="mt-1.5 text-xl font-black text-white sm:text-2xl">
                  Ready to Replace Legacy POS &amp; Scale With Syncra?
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`${customerPortalUrl}/register`}
                  className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
                >
                  <Rocket className="h-4 w-4" />
                  Create Free Account
                </a>
                <a
                  href={`${bmsPortalUrl}/saas/login`}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 text-xs font-extrabold text-white transition hover:bg-white/10"
                >
                  BMS Login
                </a>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand & Status */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-3">
                <img src="/syncra-icon.png" alt="SYNCRA" className="h-10 w-10 rounded-xl ring-1 ring-white/15" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-black tracking-tight text-white">SYNCRA</span>
                    <span className="rounded-full bg-blue-500/20 px-2 py-0.5 text-[10px] font-extrabold text-blue-300">
                      BMS
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-blue-400">
                    Sri Lanka&apos;s #1 Business Management Solution
                  </div>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-xs leading-relaxed text-slate-400">
                Complete cloud business operations platform unifying POS, Inventory, Invoicing, Installments, Finance, Warranty, Online Storefront &amp; HR Payroll.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                All Cloud Services Operational • 99.9% Uptime
              </div>
            </div>

            {/* Explore Links (smooth scroll without #) */}
            <div className="md:col-span-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-white">Explore</div>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
                {[
                  { id: "compare", label: "Why Syncra" },
                  { id: "modules", label: "BMS Modules" },
                  { id: "solutions", label: "SME Solutions" },
                  { id: "pricing", label: "LKR Pricing" },
                  { id: "demo", label: "Book Free Demo" },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" })}
                      className="transition hover:text-white"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Platform Portals */}
            <div className="md:col-span-2">
              <div className="text-xs font-extrabold uppercase tracking-wider text-white">Portals</div>
              <ul className="mt-4 space-y-2.5 text-xs text-slate-400">
                <li>
                  <a href={`${bmsPortalUrl}/saas/login`} className="transition hover:text-white">
                    BMS Workspace Login
                  </a>
                </li>
                <li>
                  <a href={`${customerPortalUrl}/login`} className="transition hover:text-white">
                    Customer Portal
                  </a>
                </li>
                <li>
                  <a href={`${customerPortalUrl}/register`} className="transition hover:text-white">
                    Start 14-Day Trial
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="md:col-span-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-white">
                SME Updates &amp; AI Releases
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                Get notified about new Syncra BMS modules, Sri Lankan payment integrations &amp; upcoming 2027–2028 AI tools.
              </p>
              <form onSubmit={handleNewsletterSubmit} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your business email"
                  className="flex-1 rounded-xl border border-slate-800 bg-slate-900/90 px-3.5 py-2.5 text-xs text-white outline-none transition focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-blue-500"
                >
                  Subscribe
                </button>
              </form>
              {newsletterStatus && <div className="mt-2 text-[11px] font-semibold text-emerald-400">{newsletterStatus}</div>}
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
            <div>© {new Date().getFullYear()} Syncra Solutions. Built for Sri Lankan SMEs.</div>
            <div className="flex items-center gap-4">
              <span>LKR 1,499 / 1,999 / 2,999</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 text-[11px] font-bold text-slate-300 transition hover:border-blue-500/50 hover:text-white"
              >
                Back to Top ↑
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

