import { CONTACT_INFO } from '../data/posData';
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
    icon: Printer,
    title: 'Custom Receipts',
    desc: 'Customize shop name, GSTIN, footer note, and toggle UPI QR on printed receipts. Preview a sample receipt before printing.',
  },
];

const FAQS = [
  { q: 'How do I try the demo?', a: 'Choose a WhatsApp contact below and send your request. Our team will arrange setup and share private access.' },
  { q: 'What do the orders and totals represent?', a: 'The demo uses sample orders. You can also place a test order and follow it through the counter and kitchen.' },
  { q: 'How can I reach the team?', a: 'Use the email address or either WhatsApp number in the contact section below.' },
];

export default function HomePage() {
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [openFaq, setOpenFaq] = useState(0);
  const [recipient, setRecipient] = useState(CONTACT_INFO.phones[0]);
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
            <a href="#contact" className="hover:text-white transition">Contact</a>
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
                and inventory. Message our team to arrange a private walkthrough for your restaurant.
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
                  <CheckCircle2 className="w-4 h-4 text-[#175540]" /> 7-Day Software Trial
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <WifiOff className="w-4 h-4 text-[#dd651f]" /> Table QR Ordering
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#175540]" /> Guided Setup
                </span>
              </div>
            </div>

            <figure className="lg:col-span-6 overflow-hidden rounded-2xl bg-white shadow-lg">
              <img src="/assets/thali.jpg" alt="Indian thali served with curry and bread" className="w-full h-64 sm:h-80 object-cover" />
            </figure>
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
                Explore example workflows for different food businesses.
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
              Restaurant POS Features
            </h2>
            <p className="text-sm text-[#66726b]">
              Follow a sample order from table to kitchen to checkout.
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

        <section className="px-4 pb-12">
            {/* Animated Interactive Workflow Player */}
            <div id="workflow" className="max-w-3xl mx-auto">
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
        </section>

        <section id="about" className="bg-white py-14">
          <div className="max-w-3xl mx-auto px-4 sm:px-8 space-y-3">
            <h2 className="text-3xl font-bold text-[#183e31]">About DineStack</h2>
            <p>DineStack is a new startup building restaurant management software. During a private demo, you can place a sample order, follow it to the kitchen, and see how staff prepare a bill.</p>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-8 py-14 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#183e31]">Frequently Asked Questions</h2>
            <p className="text-sm text-[#66726b]">Using the DineStack demo.</p>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="gc-card overflow-hidden">
                  <button
                    aria-expanded={isOpen}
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
                Contact DineStack
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold">Schedule Your Guided Live Demo</h3>
              <p className="text-sm text-[#dce8dd] leading-relaxed">
                Send us your restaurant details on WhatsApp. We will reply to arrange setup, staff training, and a private seven-day demo.
              </p>
              <div className="space-y-1.5 text-xs text-[#dce8dd] pt-1">
                <div className="flex flex-wrap gap-3">{CONTACT_INFO.phones.map(phone => <a key={phone} className="underline" href={`https://wa.me/91${phone}`}>WhatsApp {phone}</a>)}</div>
                <a className="block underline" href={`mailto:${CONTACT_INFO.email}`}>{CONTACT_INFO.email}</a>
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
                const message = `Hi DineStack, I would like a demo for ${demoForm.outlet}. My name is ${demoForm.name}. Callback number: ${demoForm.phone}. City: ${demoForm.city || 'unspecified'}.`;
                window.location.assign(`https://wa.me/91${recipient}?text=${encodeURIComponent(message)}`);
              }}
              className="md:col-span-6 bg-white text-[#202e26] rounded-2xl p-5 space-y-3 text-xs"
            >
                  <p className="font-bold text-sm text-[#183e31]">Request a Private Demo</p>
                  <input
                    required
                    type="text"
                    aria-label="Your Name" placeholder="Your Name"
                    value={demoForm.name}
                    onChange={(e) => setDemoForm({ ...demoForm, name: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#dce2da]"
                  />
                  <input
                    required
                    type="text"
                    aria-label="Restaurant / Cafe Name" placeholder="Restaurant / Cafe Name"
                    value={demoForm.outlet}
                    onChange={(e) => setDemoForm({ ...demoForm, outlet: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-[#dce2da]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      required
                      type="tel"
                      aria-label="Phone Number" placeholder="Phone Number"
                      value={demoForm.phone}
                      onChange={(e) => setDemoForm({ ...demoForm, phone: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#dce2da]"
                    />
                    <input
                      type="text"
                      aria-label="City" placeholder="City"
                      value={demoForm.city}
                      onChange={(e) => setDemoForm({ ...demoForm, city: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-[#dce2da]"
                    />
                  </div>
                  <label className="block">WhatsApp recipient<select className="block w-full p-2 border rounded-lg" value={recipient} onChange={e => setRecipient(e.target.value)}>{CONTACT_INFO.phones.map(phone => <option key={phone}>{phone}</option>)}</select></label>
                  <button type="submit" className="w-full py-2.5 rounded-xl gc-btn-green font-bold cursor-pointer">
                    Continue to WhatsApp
                  </button>

            </form>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
