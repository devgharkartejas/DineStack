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
} from 'lucide-react';
import { navigate } from '../utils/router';
import SiteFooter from './SiteFooter';

const WORKFLOW_STEPS = [
  {
    step: 1,
    role: 'Customer Phone',
    title: 'Scan Table QR & Order in 30 Seconds',
    desc: 'Guest scans the table QR, types a nickname (no login or phone needed), picks Veg/Non-Veg dishes, and places the order.',
    badge: 'Table 4 – Rahul #12 · Placed',
    icon: QrCode,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
  {
    step: 2,
    role: 'Manager Counter',
    title: 'Instant Alert & Anti-Fraud Verification',
    desc: 'Manager hears an audio chime, verifies the table is occupied, and taps Accept — or Rejects fake outside orders.',
    badge: 'Accepted → Sent to Kitchen',
    icon: Store,
    color: 'bg-[#fff6ec] text-[#a44513]',
  },
  {
    step: 3,
    role: 'Kitchen Display (KOT)',
    title: 'Separate New vs. Existing Orders & Timers',
    desc: 'Cooks clearly see new add-on foods separately from already-cooking dishes, set a dedicated timer (10m/15m/25m), and mark Ready.',
    badge: 'Preparing (15m) → Ready',
    icon: ChefHat,
    color: 'bg-[#edf4eb] text-[#175540]',
  },
  {
    step: 4,
    role: 'Waiter Floor App',
    title: 'Serve & Auto-Deduct Stock',
    desc: 'Waiter sees Ready dishes and Call-Waiter alerts, serves the table, and system automatically deducts dish stock.',
    badge: 'Served · Stock Updated',
    icon: Utensils,
    color: 'bg-[#fff6ec] text-[#a44513]',
  },
  {
    step: 5,
    role: 'Payment & Admin Analytics',
    title: 'Split/Merge Bills, UPI QR & Live Reports',
    desc: 'Split bills equally or by item, collect Cash + UPI, print custom receipts with QR, and review live sales analytics.',
    badge: 'Paid · Added to Reports',
    icon: ShieldCheck,
    color: 'bg-[#edf4eb] text-[#175540]',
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
              <span className="text-[11px] text-[#dce8dd]">Restaurant QR &amp; POS</span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#dce8dd]">
            <a href="#workflow" className="hover:text-white transition">
              Animated Workflow
            </a>
            <a href="#devices" className="hover:text-white transition">
              All Devices
            </a>
            <a href="#security" className="hover:text-white transition">
              Security &amp; Anti-Fraud
            </a>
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
        <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-12 pb-16 gc-animate-in">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf4eb] border border-[#d9e3d7] text-[#175540] text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Built for Real Restaurants, Dhabas &amp; Cafes
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#183e31] leading-tight tracking-tight">
                Smart QR Ordering, Kitchen KOT &amp; Fraud-Safe Billing
              </h1>

              <p className="text-base sm:text-lg text-[#526057] leading-relaxed">
                Every role gets its own dedicated screen — <strong>Customer QR</strong>,{' '}
                <strong>Manager Counter</strong>, <strong>Kitchen KOT</strong>, <strong>Waiter</strong>, and{' '}
                <strong>Owner Analytics</strong>. Designed to run smoothly on mobile, tablet, and desktop.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => navigate('/portal')}
                  className="px-6 py-3.5 rounded-xl gc-btn-orange font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                >
                  Launch Interactive Role Demo <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => navigate('/table/Table%204')}
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#dce2da] text-[#183e31] font-bold text-sm hover:border-[#175540] cursor-pointer"
                >
                  Open Customer QR Screen
                </button>
              </div>

              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-[#526057]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#175540]" /> Separate Role Logins
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#175540]" /> Zero Permanent Bill Deletion
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#175540]" /> Custom Bill &amp; QR
                </span>
              </div>
            </div>

            {/* Animated Interactive Workflow Player ("Animated Video" style) */}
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

                {/* Step Progress Pills */}
                <div className="grid grid-cols-5 gap-1 p-2 bg-[#edf4eb] border-b border-[#d9e3d7]">
                  {WORKFLOW_STEPS.map((s, idx) => (
                    <button
                      key={s.step}
                      onClick={() => {
                        setActiveStep(idx);
                        setPlaying(false);
                      }}
                      className={`py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                        idx === activeStep
                          ? 'bg-[#175540] text-white shadow-xs'
                          : 'bg-white/70 text-[#66726b] hover:bg-white'
                      }`}
                    >
                      Step {s.step}
                    </button>
                  ))}
                </div>

                {/* Animated Stage */}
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

        {/* Device-Adaptive Layouts Section */}
        <section id="devices" className="bg-white border-y border-[#dce2da] py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
                Tailored Layouts for Mobile, Tablet &amp; Desktop
              </h2>
              <p className="text-sm text-[#66726b]">
                Each device gets an optimized interface — not a squeezed desktop page.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  icon: Smartphone,
                  title: 'Mobile Phones (Guests & Waiters)',
                  desc: '2-column food cards, sticky bottom Cart bar, slide-up checkout drawer, and thumb-friendly tap buttons.',
                },
                {
                  icon: Tablet,
                  title: 'Tablets (Manager & Kitchen KOT)',
                  desc: 'Split-screen KOT cards with separate New vs. Existing order timers and quick Sold-Out controls.',
                },
                {
                  icon: Monitor,
                  title: 'Desktop (Owner Analytics & Billing)',
                  desc: 'Full multi-column POS counter, interactive weekly revenue charts, category breakdowns, and audit logs.',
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
          </div>
        </section>

        {/* Security & Anti-Fraud Section */}
        <section id="security" className="max-w-6xl mx-auto px-4 sm:px-8 py-14 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
              Built-In Security &amp; Fraud Protection
            </h2>
            <p className="text-sm text-[#66726b]">
              Protect your restaurant from fake orders, silent bill deletions, and unauthorized discounts.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Lock,
                title: 'Role-Based PIN Access',
                desc: 'Separate PINs for Manager, Kitchen, Waiter, and Admin so staff only see their own screen.',
              },
              {
                icon: FileCheck2,
                title: 'No Permanent Deletion',
                desc: 'Cancelled, unpaid, and rejected bills stay permanently in the audit record with time & reason.',
              },
              {
                icon: AlertTriangle,
                title: 'Manager Fraud Alerts',
                desc: 'Flags high discounts, reopened paid bills, and unpaid exits in a dedicated Fraud & Logs view.',
              },
              {
                icon: ShieldCheck,
                title: 'Customizable Bill & QR',
                desc: 'Control GST, UPI QR visibility on printed bills, and custom shop details from Admin Setup.',
              },
            ].map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="gc-card gc-card-hover p-5 space-y-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#fff6ec] text-[#a44513] grid place-items-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-[#183e31]">{s.title}</h3>
                  <p className="text-xs text-[#66726b] leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="gc-card p-8 bg-[#124b39] text-white text-center space-y-4">
            <h3 className="text-2xl font-bold">See Every Screen Working Together</h3>
            <p className="text-sm text-[#dce8dd] max-w-xl mx-auto">
              Open the Role Demo Portal to test Customer QR, Manager Counter, Kitchen KOT, Waiter, and Owner Analytics live.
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
                View Detailed Pricing
              </button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
