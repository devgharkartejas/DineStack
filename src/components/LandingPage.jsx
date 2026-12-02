import React from 'react';
import {
  Receipt,
  UtensilsCrossed,
  ChefHat,
  Smartphone,
  Package,
  BarChart3,
  Play,
  CheckCircle2,
  WifiOff,
  ArrowRight,
  Store,
  Coffee,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';

export default function LandingPage({ theme, onStartDemo }) {
  const features = [
    {
      icon: Receipt,
      title: 'Fast 3-Tap Billing',
      desc: 'Tap dishes, add GST if needed, take Cash or PhonePe/UPI, and print the bill in seconds.',
      demoTab: 'billing',
    },
    {
      icon: UtensilsCrossed,
      title: 'Easy Table View',
      desc: 'See all tables in one place. Green means Free, Orange means Eating, Blue means Bill Ready.',
      demoTab: 'tables',
    },
    {
      icon: ChefHat,
      title: 'Kitchen Order Slip (KOT)',
      desc: 'Send orders directly to the kitchen screen. Cooks tap Cooking or Ready — no lost slips!',
      demoTab: 'kitchen',
    },
    {
      icon: Smartphone,
      title: 'Swiggy & Zomato Together',
      desc: 'Accept online delivery orders right inside your billing screen without extra phones.',
      demoTab: 'online',
    },
    {
      icon: Package,
      title: 'Stock & Low-Stock Alerts',
      desc: 'Track Paneer, Atta, Oil, Rice, and Milk. Get a clear orange warning when stock is low.',
      demoTab: 'stock',
    },
    {
      icon: BarChart3,
      title: 'Daily Sales & Profit Report',
      desc: 'Check total sales, Cash vs UPI money, and top-selling dishes every evening in one tap.',
      demoTab: 'reports',
    },
  ];

  const shopTypes = [
    { icon: Store, name: 'Family Dhaba & Restaurant', desc: 'Table orders, family cabins & fast billing' },
    { icon: Coffee, name: 'Chai & Snacks Center', desc: 'Quick token & parcel bills in 2 taps' },
    { icon: ShoppingBag, name: 'Sweet Shop & Bakery', desc: 'Weight/piece items & festival rush billing' },
    { icon: Smartphone, name: 'Takeaway & Cloud Kitchen', desc: 'Zomato, Swiggy & parcel orders together' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 md:pt-16 md:pb-20">
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7 space-y-6">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-sm font-semibold"
              style={{ backgroundColor: theme.primaryLight, color: theme.primaryText }}
            >
              <Sparkles className="w-4 h-4" />
              Simple Restaurant & Dhaba POS Demo
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Easy Billing & Kitchen Software Anyone Can Use
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Make fast customer bills, manage tables, send orders to the kitchen, and check daily
              cash &amp; UPI sales. Designed to be super simple — works on any mobile, tablet, or computer.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => onStartDemo('billing')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-white font-bold text-base shadow-md hover:shadow-lg transition-all cursor-pointer"
                style={{ backgroundColor: theme.primary }}
              >
                <Play className="w-5 h-5 fill-current" />
                Try Live POS Demo Now
              </button>

              <a
                href="#features"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border-2 border-slate-200 text-slate-700 font-semibold text-base hover:border-slate-300 transition-all"
              >
                See All Features
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-slate-600 font-medium">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" style={{ color: theme.primary }} />
                No Training Needed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <WifiOff className="w-4 h-4" style={{ color: theme.accent }} />
                Works Even Without Internet
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" style={{ color: theme.primary }} />
                GST &amp; UPI Ready
              </span>
            </div>
          </div>

          {/* Friendly Preview Card */}
          <div className="md:col-span-5">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div
                className="px-5 py-4 text-white flex items-center justify-between"
                style={{ backgroundColor: theme.primary }}
              >
                <div>
                  <p className="text-xs opacity-90 font-medium">LIVE DEMO PREVIEW</p>
                  <p className="font-bold text-lg">Shree Ganesh Family Dhaba</p>
                </div>
                <span
                  className="px-2.5 py-1 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: theme.accent }}
                >
                  Open
                </span>
              </div>

              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-medium">Today&apos;s Sales</p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-0.5">₹1,099+</p>
                    <p className="text-xs font-semibold mt-1" style={{ color: theme.primary }}>
                      4 Bills Done
                    </p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500 font-medium">Active Tables</p>
                    <p className="text-2xl font-extrabold text-slate-900 mt-0.5">3 / 8</p>
                    <p className="text-xs font-semibold mt-1" style={{ color: theme.accent }}>
                      5 Tables Free
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 p-3.5 space-y-2">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Try Clicking Any Screen Inside Demo:
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
                    <button
                      onClick={() => onStartDemo('billing')}
                      className="p-2.5 rounded-lg text-left border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
                    >
                      🧾 Make a Bill
                    </button>
                    <button
                      onClick={() => onStartDemo('tables')}
                      className="p-2.5 rounded-lg text-left border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
                    >
                      🪑 Check Tables
                    </button>
                    <button
                      onClick={() => onStartDemo('kitchen')}
                      className="p-2.5 rounded-lg text-left border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
                    >
                      👨‍🍳 Kitchen Slips
                    </button>
                    <button
                      onClick={() => onStartDemo('reports')}
                      className="p-2.5 rounded-lg text-left border border-slate-200 hover:bg-slate-50 transition cursor-pointer"
                    >
                      📊 Daily Profit
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => onStartDemo('billing')}
                  className="w-full py-3 rounded-xl text-white font-bold text-sm transition cursor-pointer"
                  style={{ backgroundColor: theme.accent }}
                >
                  Open Full Interactive Demo →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Simple Steps */}
      <section className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              How It Works in 3 Simple Steps
            </h2>
            <p className="text-slate-600 mt-1">No complicated menus. Anyone at the counter can learn in 5 minutes.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: '1',
                title: 'Tap the Dishes',
                desc: 'Choose Table or Parcel, then tap big dish buttons like Paneer, Roti, or Chai.',
              },
              {
                step: '2',
                title: 'Send to Kitchen',
                desc: 'Tap "Send to Kitchen". The cook immediately sees what to prepare.',
              },
              {
                step: '3',
                title: 'Collect Cash or UPI',
                desc: 'Tap "Make Bill", choose Cash or PhonePe/UPI, and print a neat receipt.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-4"
              >
                <div
                  className="w-10 h-10 rounded-xl text-white font-extrabold text-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: theme.primary }}
                >
                  {item.step}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">{item.title}</h3>
                  <p className="text-slate-600 text-sm mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Everything Your Restaurant Needs — Kept Simple
          </h2>
          <p className="text-slate-600 mt-1">Click any feature card below to try it live in the demo.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <button
                key={f.title}
                onClick={() => onStartDemo(f.demoTab)}
                className="text-left bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all group cursor-pointer"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: theme.primaryLight, color: theme.primaryText }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 group-hover:underline">{f.title}</h3>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">{f.desc}</p>
                <span
                  className="inline-flex items-center gap-1 text-xs font-bold mt-4"
                  style={{ color: theme.accent }}
                >
                  Try this in Demo <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Who It's For */}
      <section className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-slate-900 text-center mb-8">
            Perfect For Every Local Food Business
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {shopTypes.map((shop) => {
              const Icon = shop.icon;
              return (
                <div
                  key={shop.name}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center"
                >
                  <div
                    className="w-11 h-11 rounded-full mx-auto flex items-center justify-center mb-3"
                    style={{ backgroundColor: theme.accentLight, color: theme.accentText }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900">{shop.name}</h3>
                  <p className="text-xs text-slate-600 mt-1">{shop.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div
            className="mt-12 rounded-2xl p-8 text-center text-white shadow-lg"
            style={{ backgroundColor: theme.primary }}
          >
            <h3 className="text-2xl sm:text-3xl font-extrabold">
              Ready to See How It Works?
            </h3>
            <p className="mt-2 text-white/90 max-w-xl mx-auto">
              Try our live interactive demo with sample dishes, tables, kitchen slips, and bills.
            </p>
            <button
              onClick={() => onStartDemo('billing')}
              className="mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-white shadow-md cursor-pointer"
              style={{ backgroundColor: theme.accent }}
            >
              <Play className="w-5 h-5 fill-current" />
              Launch Live POS Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
