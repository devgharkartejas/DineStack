import React, { useEffect, useState } from 'react';
import {
  UtensilsCrossed,
  Play,
  Pause,
  QrCode,
  Store,
  ChefHat,
  Utensils,
  ShieldCheck,
  Lock,
  FileCheck2,
  AlertTriangle,
  Smartphone,
  Tablet,
  Monitor,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Receipt,
  Package,
  BarChart3,
  Coffee,
  ShoppingBag,
  Building2,
  Layers,
  WifiOff,
  Printer,
} from 'lucide-react';
import { navigate } from '../utils/router';
import SiteFooter from './SiteFooter';

const WORKFLOW_STEPS = [
  {
    step: 1,
    role: 'Customer QR Ordering',
    title: 'Scan Table QR & Order Instantly',
    desc: 'Guests scan the table QR, enter a nickname (no app or login required), filter Veg/Non-Veg/Beverages, and place their order.',
    badge: 'Table 4 – Rahul #12 · Placed',
    icon: QrCode,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
  {
    step: 2,
    role: 'Manager Counter',
    title: 'Instant Audio Alert & Verification',
    desc: 'Manager receives an alert chime, accepts genuine table orders or rejects fake outside orders, and manages manual/takeaway bills.',
    badge: 'Accepted → Sent to Kitchen',
    icon: Store,
    color: 'bg-[#fff6ec] text-[#a44513]',
  },
  {
    step: 3,
    role: 'Kitchen Display (KDS / KOT)',
    title: 'New vs. Existing Batch Timers',
    desc: 'Kitchen clearly separates new add-on items from currently cooking dishes, assigns separate prep timers, and toggles Sold-Out items.',
    badge: 'Preparing (15m) → Ready',
    icon: ChefHat,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
  {
    step: 4,
    role: 'Waiter / Captain Floor App',
    title: 'Serve Ready Orders & Table Requests',
    desc: 'Waiters see Ready dishes and Call-Waiter table alerts, serve guests, and auto-deduct dish inventory.',
    badge: 'Served · Stock Updated',
    icon: Utensils,
    color: 'bg-[#fff6ec] text-[#a44513]',
  },
  {
    step: 5,
    role: 'Billing, Split/Merge & Analytics',
    title: 'Fast Checkout & Real-Time Reports',
    desc: 'Split bills equally or by item, merge friend bills, accept Cash + UPI, print custom bills with optional QR, and track live revenue.',
    badge: 'Paid · Added to Analytics',
    icon: BarChart3,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
];

const OUTLET_TYPES = [
  { icon: UtensilsCrossed, name: 'Fine Dining & Restaurants', desc: 'Table management, split/merge bills & captain floor flow' },
  { icon: Coffee, name: 'Cafes & Coffee Shops', desc: 'Fast counter billing, beverage modifiers & quick QR menu' },
  { icon: ShoppingBag, name: 'QSR & Fast Food', desc: 'High-speed takeaway tokens & kitchen prep timers' },
  { icon: Layers, name: 'Cloud Kitchens', desc: 'Centralized KOT display & real-time stock control' },
  { icon: Store, name: 'Bakeries & Sweet Shops', desc: 'Half/Full portions, quick price updates & GST-ready receipts' },
  { icon: Building2, name: 'Food Courts & Chains', desc: 'Role-locked staff PINs, audit logs & owner analytics' },
];

const CORE_FEATURES = [
  {
    icon: Receipt,
    title: 'Fast GST-Ready Billing',
    desc: 'Create dine-in or takeaway bills in seconds. Supports Cash, UPI, partial split payments, and customizable receipts.',
  },
  {
    icon: QrCode,
    title: 'Table QR Self-Ordering',
    desc: 'Branded Table QR codes let guests order and add extra items directly to their active bill with zero app downloads.',
  },
  {
    icon: ChefHat,
    title: 'Smart Kitchen Display (KDS)',
    desc: 'Separates new add-on orders from existing cooking batches with independent timers and instant Sold-Out controls.',
  },
  {
    icon: Utensils,
    title: 'Captain / Waiter App',
    desc: 'Waiters get Ready-to-Serve notifications, live Call-Waiter alerts, and manual order entry for guests without phones.',
  },
  {
    icon: Package,
    title: 'Inventory & Low-Stock Alerts',
    desc: 'Auto-deducts plate stock on serve, alerts when items run low, and blocks zero-stock dishes across all screens.',
  },
  {
    icon: BarChart3,
    title: 'Owner Sales Analytics',
    desc: 'Interactive 7-day revenue charts, category breakdowns, UPI vs. Cash split, top-selling dishes, and day-closing checks.',
  },
  {
    icon: ShieldCheck,
    title: 'Anti-Fraud & Audit Logs',
    desc: 'No permanent bill deletion. Counter discounts are capped, and every cancel, unpaid exit, or reopen is logged with a reason.',
  },
  {
    icon: Printer,
    title: 'Custom Bills & Hardware Ready',
    desc: 'Customize shop name, GSTIN, footer note, and toggle UPI QR on printed receipts. Works on phones, tablets & desktop.',
  },
];

export default function HomePage() {
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, [playing]);

  const current = WORKFLOW_STEPS[activeStep];
  const CurrentIcon = current.icon;

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8f4]">
      {/* Industry SaaS Navbar */}
      <header className="sticky top-0 z-40 bg-[#124b39]/95 backdrop-blur-sm text-white px-4 sm:px-8 py-3.5 border-b border-[#2c6450]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5 text-left cursor-pointer">
            <span className="w-10 h-10 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center">
              <UtensilsCrossed className="w-5 h-5" />
            </span>
            <div>
              <span className="text-xl font-bold tracking-tight block leading-none">
                Dine<span className="text-[#ffc188]">Stack</span>
              </span>
              <span className="text-[11px] text-[#dce8dd]">Cloud Restaurant POS</span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#dce8dd]">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#outlets" className="hover:text-white transition">Outlets</a>
            <a href="#workflow" className="hover:text-white transition">Live Flow</a>
            <a href="#security" className="hover:text-white transition">Security</a>
            <button onClick={() => navigate('/pricing')} className="hover:text-white transition cursor-pointer">
              Pricing
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate('/pricing')}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
            >
              Pricing
            </button>
            <button
              onClick={() => navigate('/portal')}
              className="px-4 py-2 rounded-xl gc-btn-orange text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Try Live Demo
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-12 pb-14 gc-animate-in">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf4eb] border border-[#d9e3d7] text-[#175540] text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Universal Cloud Restaurant POS &amp; QR Ordering
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#183e31] leading-tight tracking-tight">
                All-in-One POS Software for Every Food Business
              </h1>

              <p className="text-base sm:text-lg text-[#526057] leading-relaxed">
                Streamline billing, Table QR ordering, Kitchen Display (KDS), Captain/Waiter operations, inventory, and
                owner analytics — engineered for restaurants, cafes, QSRs, and cloud kitchens everywhere.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate('/portal')}
                  className="px-6 py-3.5 rounded-xl gc-btn-orange font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  Launch Interactive Demo <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate('/pricing')}
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#dce2da] text-[#183e31] font-bold text-sm hover:border-[#175540] cursor-pointer"
                >
                  View Plans (From ₹499/mo)
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-semibold text-[#526057]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#175540]" /> 1-Month Free Trial
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <WifiOff className="w-4 h-4 text-[#dd651f]" /> Paper-Fallback Ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#175540]" /> Android, iOS &amp; PC
                </span>
              </div>
            </div>

            {/* Animated Interactive Workflow Player */}
            <div id="workflow" className="lg:col-span-6">
              <div className="gc-card overflow-hidden shadow-xl border-2 border-[#d9e3d7]">
                <div className="px-5 py-3.5 bg-[#124b39] text-white flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Sparkles className="w-4 h-4 text-[#ffc188]" />
                    <span>LIVE ANIMATED WORKFLOW ({activeStep + 1} / {WORKFLOW_STEPS.length})</span>
                  </div>
                  <button
                    onClick={() => setPlaying((p) => !p)}
                    className="px-2.5 py-1 rounded-lg bg-white/15 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                    {playing ? 'Pause' : 'Play'}
                  </button>
                </div>

                <div className="grid grid-cols-5 gap-1 p-2 bg-[#edf4eb] border-b border-[#d9e3d7]">
                  {WORKFLOW_STEPS.map((s, idx) => (
                    <button
                      key={s.step}
                      onClick={() => {
                        setActiveStep(idx);
                        setPlaying(false);
                      }}
                      className={`py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                        idx === activeStep ? 'bg-[#175540] text-white shadow-xs' : 'bg-white/70 text-[#66726b] hover:bg-white'
                      }`}
                    >
                      Step {s.step}
                    </button>
                  ))}
                </div>

                <div key={current.step} className="p-6 space-y-4 bg-white gc-animate-in min-h-[235px] flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div className={`w-14 h-14 rounded-2xl grid place-items-center gc-float ${current.color}`}>
                      <CurrentIcon className="w-7 h-7" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#f7f8f4] border border-[#dce2da] text-[#183e31]">
                      {current.badge}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#dd651f]">{current.role}</p>
                    <h2 className="text-xl font-bold text-[#183e31] mt-1">{current.title}</h2>
                    <p className="text-sm text-[#66726b] mt-2 leading-relaxed">{current.desc}</p>
                  </div>

                  <div className="w-full h-1.5 bg-[#edf4eb] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#dd651f] transition-all duration-500"
                      style={{ width: `${((activeStep + 1) / WORKFLOW_STEPS.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Outlet Types (Like RoyalPOS) */}
        <section id="outlets" className="bg-white border-y border-[#dce2da] py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
                Built for Every Type of Food &amp; Beverage Outlet
              </h2>
              <p className="text-sm text-[#66726b]">
                Whether you run a single-counter cafe or a multi-table dining restaurant, DineStack adapts to your workflow.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {OUTLET_TYPES.map((o) => {
                const Icon = o.icon;
                return (
                  <div key={o.name} className="gc-card gc-card-hover p-5 bg-[#f7f8f4] flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-base text-[#183e31]">{o.name}</h3>
                      <p className="text-xs text-[#66726b] mt-1 leading-relaxed">{o.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Full 8-Feature Suite */}
        <section id="features" className="max-w-6xl mx-auto px-4 sm:px-8 py-14 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
              Complete Restaurant Management Features
            </h2>
            <p className="text-sm text-[#66726b]">
              Everything you need to run front-of-house, kitchen, billing, and owner reporting in one place.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="gc-card gc-card-hover p-5 space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#fff6ec] text-[#a44513] grid place-items-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-[#183e31]">{f.title}</h3>
                  <p className="text-xs text-[#66726b] leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Multi-Device & Security Section */}
        <section id="security" className="bg-white border-t border-[#dce2da] py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10">
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Smartphone,
                  title: 'Mobile Phones (Guests & Waiters)',
                  desc: '2-column food cards, sticky bottom Cart drawer, and one-tap Table QR ordering.',
                },
                {
                  icon: Tablet,
                  title: 'Tablets (Manager & Kitchen KDS)',
                  desc: 'Real-time audio alerts, New vs. Existing order timers, and instant Sold-Out controls.',
                },
                {
                  icon: Monitor,
                  title: 'Desktop (Owner Analytics & Audit)',
                  desc: '7-day sales charts, category breakdowns, fraud guardrails, and customizable receipts.',
                },
              ].map((d) => {
                const Icon = d.icon;
                return (
                  <div key={d.title} className="gc-card gc-card-hover p-6 space-y-3 bg-[#f7f8f4]">
                    <div className="w-11 h-11 rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-lg text-[#183e31]">{d.title}</h3>
                    <p className="text-sm text-[#66726b] leading-relaxed">{d.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { icon: Lock, title: 'Role PIN Security', desc: 'Separate PINs for Manager, Kitchen, Waiter & Admin.' },
                { icon: FileCheck2, title: 'Zero Permanent Deletion', desc: 'Cancelled, unpaid & rejected bills stay on record.' },
                { icon: AlertTriangle, title: 'Manager Fraud Guard', desc: 'Discount caps & flagged logs prevent counter leakage.' },
                { icon: ShieldCheck, title: 'Day Closing Verification', desc: 'Pending open bills must be reviewed before closing.' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.title} className="gc-card p-5 space-y-2 bg-[#f7f8f4]">
                    <Icon className="w-5 h-5 text-[#175540]" />
                    <h4 className="font-bold text-sm text-[#183e31]">{s.title}</h4>
                    <p className="text-xs text-[#66726b]">{s.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="gc-card p-8 bg-[#124b39] text-white text-center space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold">Experience the Full Live POS Demo</h3>
              <p className="text-sm text-[#dce8dd] max-w-xl mx-auto">
                Test Customer QR, Manager Counter, Kitchen Display, Waiter App, and Owner Analytics side by side.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => navigate('/portal')}
                  className="px-6 py-3 rounded-xl gc-btn-orange font-bold text-sm cursor-pointer"
                >
                  Open Role Demo Portal
                </button>
                <button
                  onClick={() => navigate('/pricing')}
                  className="px-6 py-3 rounded-xl bg-white text-[#124b39] font-bold text-sm cursor-pointer"
                >
                  See Plans &amp; Pricing
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
