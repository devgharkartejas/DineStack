import React from 'react';
import {
  QrCode,
  Store,
  ChefHat,
  Utensils,
  ShieldCheck,
  ExternalLink,
  ArrowRight,
  RotateCcw,
  UtensilsCrossed,
  Sparkles,
} from 'lucide-react';
import { navigate } from '../utils/router';
import SiteFooter from './SiteFooter';

export default function PortalView({ bills, onResetDemo, onSimulateScenario }) {
  const placedCount = bills.filter((b) => b.status === 'Placed').length;
  const kitchenCount = bills.filter((b) => ['Accepted', 'Preparing'].includes(b.status)).length;
  const readyCount = bills.filter((b) => b.status === 'Ready').length;

  const roles = [
    {
      id: 'customer',
      title: '1. Customer QR Screen',
      route: '/table/Table%204',
      who: 'Dine-in Guest (No Login)',
      badge: 'Mobile QR View',
      desc: 'Customer scans Table QR, enters nickname, sees Cart, places order, tracks Kitchen status, and pays via UPI QR.',
      icon: QrCode,
      color: 'bg-[#edf4eb] text-[#175540]',
    },
    {
      id: 'manager',
      title: '2. Manager Counter',
      route: '/manager',
      who: 'Cashier / Manager (PIN: 1234)',
      badge: placedCount > 0 ? `${placedCount} New QR Order` : 'Counter Ready',
      desc: 'Accept or reject fake QR orders, take manual bills, split/merge bills, record Cash+UPI payments, and close tables.',
      icon: Store,
      color: 'bg-[#fff6ec] text-[#a44513]',
    },
    {
      id: 'kitchen',
      title: '3. Kitchen Display (KOT)',
      route: '/kitchen',
      who: 'Cook / Kitchen Staff (PIN: 1111)',
      badge: kitchenCount > 0 ? `${kitchenCount} Cooking` : 'KOT Screen',
      desc: 'Receives sound alert on accepted orders, sets wait time (10m/15m/25m), marks Ready, or marks dishes Sold Out.',
      icon: ChefHat,
      color: 'bg-[#edf4eb] text-[#175540]',
    },
    {
      id: 'waiter',
      title: '4. Waiter Screen',
      route: '/waiter',
      who: 'Waiter / Helper (PIN: 2222)',
      badge: readyCount > 0 ? `${readyCount} Ready to Serve` : 'Floor View',
      desc: 'Sees Ready dishes from Kitchen, responds to "Call Waiter" table alerts, marks Served, and takes orders for guests without phones.',
      icon: Utensils,
      color: 'bg-[#fff6ec] text-[#a44513]',
    },
    {
      id: 'admin',
      title: '5. Admin / Owner Panel',
      route: '/admin',
      who: 'Restaurant Owner (PIN: 9999)',
      badge: 'Setup & Reports',
      desc: 'Upload new dishes & photos, edit prices, print Table QR codes, check Day Closing & Stock, reopen Paid bills, and audit logs.',
      icon: ShieldCheck,
      color: 'bg-[#edf4eb] text-[#175540]',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8f4]">
      {/* Header */}
      <header className="bg-[#124b39] text-white px-4 sm:px-8 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center">
              <UtensilsCrossed className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-bold tracking-tight leading-none">
                Dine<span className="text-[#ffc188]">Stack</span>
              </div>
              <div className="text-xs text-[#dce8dd] mt-1">
                Separate End-User Role Demo Portal
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate('/')}
              className="px-3 py-2 rounded-xl bg-white/10 text-white text-xs font-bold hover:bg-white/20 cursor-pointer"
            >
              ← Home
            </button>
            <button
              onClick={onResetDemo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#32634e] text-[#f1f8db] text-xs font-bold hover:brightness-110 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Demo Data
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 space-y-8 gc-animate-in">
        {/* Intro */}
        <div className="gc-card p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#edf4eb] text-[#175540] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#dd651f]" />
              Real Project Architecture (Frontend Demo)
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#183e31]">
              Every End-User Has Their Own Separate Screen &amp; URL
            </h1>
            <p className="text-sm text-[#66726b]">
              Open any role below — or click <strong>New Tab</strong> to open Customer, Manager, Kitchen, and Waiter side by side. Changes sync live across tabs!
            </p>
          </div>

          <button
            onClick={() => navigate('/pricing')}
            className="px-4 py-2.5 rounded-xl bg-[#fff6ec] border border-[#eebd96] text-xs font-bold text-[#a44513] cursor-pointer hover:brightness-95"
          >
            View Plans &amp; Pricing →
          </button>
        </div>

        {/* 5 Separate End-User Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {roles.map((r) => {
            const Icon = r.icon;
            return (
              <div key={r.id} className="gc-card gc-card-hover p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${r.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#f7f8f4] border border-[#dce2da] text-[#183e31]">
                      {r.badge}
                    </span>
                  </div>

                  <div>
                    <h2 className="font-bold text-lg text-[#183e31]">{r.title}</h2>
                    <p className="text-xs font-semibold text-[#dd651f] mt-0.5">{r.who}</p>
                    <p className="text-xs text-[#66726b] mt-2 leading-relaxed">{r.desc}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t border-[#e5e8e1]">
                  <button
                    onClick={() => navigate(r.route)}
                    className="flex-1 py-2.5 rounded-xl gc-btn-green text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    Open Screen <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={r.route}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2.5 rounded-xl border border-[#dce2da] bg-white text-xs font-bold text-[#183e31] inline-flex items-center gap-1 hover:bg-[#f7f8f4]"
                    title="Open in separate browser tab to test real-time sync"
                  >
                    New Tab <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Demo Situations */}
        <div className="gc-card p-5 space-y-3">
          <h3 className="font-bold text-base text-[#183e31]">Quick Situation Triggers (Test Edge Cases)</h3>
          <div className="flex flex-wrap gap-2 text-xs">
            {[
              { id: 'fake', label: '🚫 Simulate Fake Outside QR Order → Open Manager' },
              { id: 'soldout', label: '⚠️ Simulate Paneer Runs Out (0 Stock) → Open Customer' },
              { id: 'shared', label: '👥 Test Shared Table (#12 & #13) → Open Manager' },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => onSimulateScenario(s.id)}
                className="px-3.5 py-2 rounded-xl bg-[#f7f8f4] border border-[#dce2da] font-semibold text-[#183e31] hover:border-[#175540] cursor-pointer"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
