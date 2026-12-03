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
  ChevronDown,
  Star,
  CreditCard,
  Truck,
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
    title: '35+ Owner Analytics & Reports',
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
    desc: 'Customize shop name, GSTIN, footer note, and toggle UPI QR on printed receipts. Works with USB, Bluetooth & Wi-Fi printers.',
  },
];

const FAQS = [
  {
    q: 'Can DineStack be set up remotely without a site visit?',
    a: 'Yes. Menu entry, table QR code generation, staff PIN logins, and team training can all be completed remotely on the same day.',
  },
  {
    q: 'Does it work if the internet goes down?',
    a: 'Yes. DineStack supports uninterrupted counter billing and manual paper-to-POS reconciliation so service never stops during internet drops.',
  },
  {
    q: 'How are Swiggy, Zomato, and direct QR orders handled?',
    a: 'Direct Table QR orders drop straight into the Manager Counter with an audio alert, and takeaway/online aggregator orders can be managed on the same unified screen.',
  },
  {
    q: 'Can owners monitor live sales and staff actions remotely?',
    a: 'Yes. Owners can log into the Admin Analytics & Operations panel from any phone or computer to view live sales, stock, and fraud-audit logs.',
  },
  {
    q: 'What devices and printers are supported?',
    a: 'DineStack runs smoothly on Android phones/tablets, iPads, Windows PCs, and standard 58mm/80mm thermal receipt and KOT printers.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Our evening rush used to cause missed KOT slips and billing mistakes. With Table QR and the Kitchen Display, orders go straight to the chef in seconds.',
    author: 'Rohan Deshmukh',
    outlet: 'Spice Courtyard Restaurant',
  },
  {
    quote:
      'The Split Bill and Fraud Guard features saved us daily reconciliation headaches. No staff member can delete a bill without an audit log.',
    author: 'Neha Kulkarni',
    outlet: 'Brew & Bite Cafe',
  },
  {
    quote:
      'Super easy for our waiters and counter staff to learn. We started with the 1-month free trial and were live the same afternoon.',
    author: 'Imran Shaikh',
    outlet: 'Urban Tandoor Cloud Kitchen',
  },
];

export default function HomePage() {
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [demoForm, setDemoForm] = useState({ name: '', outlet: '', phone: '', city: '' });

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

          <nav className="hidden md:flex items-center gap-5 text-sm font-semibold text-[#dce8dd]">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#outlets" className="hover:text-white transition">Outlets</a>
            <a href="#integrations" className="hover:text-white transition">Integrations</a>
            <a href="#about" className="hover:text-white transition">About Us</a>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
            <button onClick={() => navigate('/pricing')} className="hover:text-white transition cursor-pointer">
              Pricing
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:8010174426"
              className="hidden sm:inline-flex px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
            >
              Call: 8010174426
            </a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-xl gc-btn-orange text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
            >
              Book Free Demo <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-12 pb-12 gc-animate-in">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#edf4eb] border border-[#d9e3d7] text-[#175540] text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Cloud-Based POS Software for Restaurants, Cafes &amp; QSRs
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-[#183e31] leading-tight tracking-tight">
                All-in-One Restaurant POS &amp; Billing Software
              </h1>

              <p className="text-base sm:text-lg text-[#526057] leading-relaxed">
                Manage fast GST billing, Table QR self-ordering, Kitchen Display (KDS), Captain/Waiter operations,
                inventory, and 35+ analytics reports — on Android, iPad, iOS, and Windows.
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="px-6 py-3.5 rounded-xl gc-btn-orange font-bold text-sm inline-flex items-center gap-2"
                >
                  Book a Free Demo <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="tel:8010174426"
                  className="px-6 py-3.5 rounded-xl bg-white border border-[#dce2da] text-[#183e31] font-bold text-sm hover:border-[#175540]"
                >
                  Contact Sales: 8010174426
                </a>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-semibold text-[#526057]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#175540]" /> 1-Month Free Trial
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <WifiOff className="w-4 h-4 text-[#dd651f]" /> Offline Mode Ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#175540]" /> Same-Day Setup
                </span>
              </div>
            </div>

            {/* Animated Interactive Workflow Player */}
            <div id="workflow" className="lg:col-span-6">
              <div className="gc-card overflow-hidden shadow-xl border-2 border-[#d9e3d7]">
                <div className="px-5 py-3.5 bg-[#124b39] text-white flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Sparkles className="w-4 h-4 text-[#ffc188]" />
                    <span>LIVE INTERACTIVE WORKFLOW ({activeStep + 1} / {WORKFLOW_STEPS.length})</span>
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

        {/* Stats / Trust Bar */}
        <section className="bg-[#124b39] text-white py-6">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-2xl font-extrabold text-[#ffc188]">3-Tap</p>
              <p className="text-xs text-[#dce8dd] mt-0.5">Lightning-Fast Billing</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#ffc188]">5 Roles</p>
              <p className="text-xs text-[#dce8dd] mt-0.5">PIN-Protected Screens</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#ffc188]">35+</p>
              <p className="text-xs text-[#dce8dd] mt-0.5">Real-Time Sales Reports</p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-[#ffc188]">100%</p>
              <p className="text-xs text-[#dce8dd] mt-0.5">Audit-Safe Bill History</p>
            </div>
          </div>
        </section>

        {/* Outlet Types */}
        <section id="outlets" className="bg-white border-b border-[#dce2da] py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
                Built for Every Type of Food &amp; Beverage Outlet
              </h2>
              <p className="text-sm text-[#66726b]">
                Manage single outlets or multi-location chains from one unified cloud POS platform.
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
              Everything You Need to Run Your Restaurant
            </h2>
            <p className="text-sm text-[#66726b]">
              From Table QR self-ordering to kitchen timers, inventory, and fraud-proof day closing.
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

        {/* Integrations & Hardware Compatibility */}
        <section id="integrations" className="bg-white border-y border-[#dce2da] py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
                Seamless Integrations &amp; Hardware Support
              </h2>
              <p className="text-sm text-[#66726b]">
                Connects with delivery partners, UPI/card payments, and standard thermal receipt printers.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="gc-card gc-card-hover p-6 space-y-3 bg-[#f7f8f4]">
                <div className="w-11 h-11 rounded-xl bg-[#fff6ec] text-[#a44513] grid place-items-center">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#183e31]">Delivery &amp; QR Aggregators</h3>
                <p className="text-xs text-[#66726b] leading-relaxed">
                  Built to unify Swiggy, Zomato, takeaway, and direct Table QR orders into one counter queue without extra tablets.
                </p>
              </div>

              <div className="gc-card gc-card-hover p-6 space-y-3 bg-[#f7f8f4]">
                <div className="w-11 h-11 rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center">
                  <CreditCard className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#183e31]">UPI, PhonePe &amp; Card Payments</h3>
                <p className="text-xs text-[#66726b] leading-relaxed">
                  Supports dynamic UPI QR on printed bills and customer phones, Cash, Cards, and partial split payments.
                </p>
              </div>

              <div className="gc-card gc-card-hover p-6 space-y-3 bg-[#f7f8f4]">
                <div className="w-11 h-11 rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center">
                  <Printer className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-[#183e31]">Printers &amp; Multi-Platform</h3>
                <p className="text-xs text-[#66726b] leading-relaxed">
                  Works on Android, iPad, iOS &amp; Windows with USB, Bluetooth, and Wi-Fi thermal receipt &amp; KOT printers.
                </p>
              </div>
            </div>

            {/* Devices Row */}
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { icon: Smartphone, title: 'Mobile Adaptive', desc: 'Sticky bottom Cart bar & slide-up checkout for phones.' },
                { icon: Tablet, title: 'Tablet KDS & Counter', desc: 'Touch-optimized KOT & counter screens for staff.' },
                { icon: Monitor, title: 'Desktop Analytics', desc: 'Full-width weekly sales charts & audit logs.' },
              ].map((d) => {
                const Icon = d.icon;
                return (
                  <div key={d.title} className="gc-card p-4 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-[#183e31]">{d.title}</h4>
                      <p className="text-xs text-[#66726b]">{d.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-6xl mx-auto px-4 sm:px-8 py-14 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
              Trusted by Modern Restaurants &amp; Cafes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.author} className="gc-card gc-card-hover p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex gap-1 text-[#dd651f]">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-[#526057] leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="border-t border-[#e5e8e1] pt-3">
                  <p className="font-bold text-sm text-[#183e31]">{t.author}</p>
                  <p className="text-xs text-[#66726b]">{t.outlet}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About Us Section */}
        <section id="about" className="bg-white border-t border-[#dce2da] py-14">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-4">
              <span className="px-3 py-1 rounded-full bg-[#edf4eb] text-[#175540] text-xs font-bold">
                About DineStack
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
                Simple, Reliable POS Technology Built for Real Hospitality Teams
              </h2>
              <p className="text-sm text-[#526057] leading-relaxed">
                DineStack was created to solve everyday restaurant headaches — missed kitchen slips, slow billing during
                peak hours, shared-table confusion, and staff billing leakage. Instead of bloated, expensive enterprise
                hardware, DineStack runs on the phones, tablets, and computers you already own.
              </p>
              <p className="text-sm text-[#526057] leading-relaxed">
                Our team handles complete onboarding — menu entry, custom Table QR creation, staff PIN setup, and
                10:00 AM to 10:00 PM WhatsApp &amp; phone support — so you can focus on serving great food.
              </p>
            </div>
            <div className="md:col-span-5 grid grid-cols-2 gap-4 text-center">
              <div className="gc-card p-5 bg-[#f7f8f4]">
                <p className="text-2xl font-extrabold text-[#175540]">Same-Day</p>
                <p className="text-xs text-[#66726b] mt-1">Remote Onboarding</p>
              </div>
              <div className="gc-card p-5 bg-[#f7f8f4]">
                <p className="text-2xl font-extrabold text-[#dd651f]">12 Hrs</p>
                <p className="text-xs text-[#66726b] mt-1">Daily Support (10–10)</p>
              </div>
              <div className="gc-card p-5 bg-[#f7f8f4]">
                <p className="text-2xl font-extrabold text-[#175540]">Zero</p>
                <p className="text-xs text-[#66726b] mt-1">Hardware Lock-In</p>
              </div>
              <div className="gc-card p-5 bg-[#f7f8f4]">
                <p className="text-2xl font-extrabold text-[#dd651f]">100%</p>
                <p className="text-xs text-[#66726b] mt-1">Data Ownership</p>
              </div>
            </div>
          </div>
        </section>

        {/* Security Strip */}
        <section className="bg-[#f7f8f4] border-y border-[#dce2da] py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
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
        </section>

        {/* FAQ Accordion */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-8 py-14 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">Frequently Asked Questions</h2>
            <p className="text-sm text-[#66726b]">Quick answers about setup, offline mode, and hardware.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="gc-card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-[#183e31] cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#175540] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#526057] leading-relaxed border-t border-[#e5e8e1] pt-3 gc-animate-in">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact & Book a Free Demo Section */}
        <section id="contact" className="max-w-5xl mx-auto px-4 sm:px-8 pb-14">
          <div className="gc-card p-6 sm:p-8 bg-[#124b39] text-white grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 space-y-3">
              <span className="px-3 py-1 rounded-full bg-[#32634e] text-[#f1f8db] text-xs font-bold">
                Contact Sales · 1-Month Free Trial
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold">Schedule Your Guided Live Demo</h3>
              <p className="text-sm text-[#dce8dd] leading-relaxed">
                Speak directly with our onboarding team for a personalized walkthrough, custom menu setup, and Table QR
                demonstration for your restaurant.
              </p>
              <div className="space-y-1.5 text-xs text-[#dce8dd] pt-1">
                <p><strong>Phone / WhatsApp:</strong> 8010174426 / 8767304332</p>
                <p><strong>Email:</strong> devgharkartejas32@gmail.com</p>
                <p><strong>Support Hours:</strong> 10:00 AM – 10:00 PM (Daily)</p>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:8010174426"
                  className="px-5 py-2.5 rounded-xl gc-btn-orange font-bold text-xs"
                >
                  Call 8010174426
                </a>
                <button
                  onClick={() => navigate('/pricing')}
                  className="px-5 py-2.5 rounded-xl bg-white text-[#124b39] font-bold text-xs cursor-pointer"
                >
                  View Pricing
                </button>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDemoSubmitted(true);
              }}
              className="md:col-span-6 bg-white text-[#202e26] rounded-2xl p-5 space-y-3 text-xs"
            >
              {demoSubmitted ? (
                <div className="py-8 text-center space-y-2 gc-pop-in">
                  <CheckCircle2 className="w-10 h-10 text-[#175540] mx-auto" />
                  <p className="font-bold text-base text-[#183e31]">Demo Request Received!</p>
                  <p className="text-[#66726b]">
                    Thank you, {demoForm.name || 'Partner'}. Our team will call you at{' '}
                    <strong>{demoForm.phone || 'your number'}</strong> shortly to schedule your private demo.
                  </p>
                </div>
              ) : (
                <>
                  <p className="font-bold text-sm text-[#183e31]">Request a Callback</p>
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    value={demoForm.name}
                    onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#dce2da]"
                  />
                  <input
                    required
                    type="text"
                    placeholder="Restaurant / Cafe Name"
                    value={demoForm.outlet}
                    onChange={(e) => setDemoForm({ ...demoForm, outlet: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#dce2da]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      type="tel"
                      placeholder="Phone Number"
                      value={demoForm.phone}
                      onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#dce2da]"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={demoForm.city}
                      onChange={(e) => setDemoForm({ ...demoForm, city: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#dce2da]"
                    />
                  </div>
                  <button type="submit" className="w-full py-2.5 rounded-xl gc-btn-green font-bold cursor-pointer">
                    Book Free Demo
                  </button>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
