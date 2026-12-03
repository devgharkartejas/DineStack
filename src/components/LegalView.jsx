import React from 'react';
import { ArrowLeft, ShieldCheck, FileText, UtensilsCrossed } from 'lucide-react';
import { CONTACT_INFO } from '../data/posData';
import { navigate } from '../utils/router';
import SiteFooter from './SiteFooter';

export default function LegalView({ type }) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8f4]">
      <header className="bg-[#124b39] text-white px-4 sm:px-8 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span className="w-9 h-9 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center">
              <UtensilsCrossed className="w-5 h-5" />
            </span>
            <span className="text-xl font-bold tracking-tight">
              Dine<span className="text-[#ffc188]">Stack</span>
            </span>
          </button>

          <button
            onClick={() => navigate('/')}
            className="px-3.5 py-2 rounded-xl bg-[#32634e] text-[#f1f8db] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Demo Portal
          </button>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-8 py-8 gc-animate-in">
        <div className="gc-card p-6 sm:p-8 space-y-6 text-sm text-[#202e26] leading-relaxed">
          <div className="flex items-center gap-3 border-b border-[#dce2da] pb-4">
            <div className="w-11 h-11 rounded-xl bg-[#edf4eb] text-[#175540] grid place-items-center">
              {isPrivacy ? <ShieldCheck className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#183e31]">
                {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
              </h1>
              <p className="text-xs text-[#66726b]">Last updated: December 2026 · DineStack POS</p>
            </div>
          </div>

          {isPrivacy ? (
            <div className="space-y-4">
              <p>
                <strong>DineStack</strong> respects the privacy of restaurant owners, staff, and dine-in guests.
                This interactive demo runs locally in your browser without storing personal data on external servers.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">1. Minimal Guest Information</h2>
              <p>
                Guests ordering via Table QR only enter a temporary nickname (no phone number, email, or account
                registration is required). Order session data is stored locally in the browser so refreshing the page
                keeps the active bill intact.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">2. Order Device Location</h2>
              <p>
                With user permission, approximate browser location may be checked at order placement solely to help the
                restaurant manager verify that QR orders originate from inside the restaurant premises and prevent fake
                outside orders.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">3. Restaurant Data &amp; Audit Safety</h2>
              <p>
                In production deployments, each restaurant&apos;s menu, bills, and sales reports remain isolated and
                private. Cancelled, unpaid, and reopened bills are logged for owner transparency.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">4. Contact Us</h2>
              <p>
                For privacy or support inquiries, contact us at{' '}
                <strong>{CONTACT_INFO.email}</strong> or call{' '}
                <strong>{CONTACT_INFO.phones.join(' / ')}</strong>.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <p>
                Welcome to <strong>DineStack</strong>. By using this demonstration or subscribing to our restaurant
                POS service, you agree to the following standard terms:
              </p>
              <h2 className="font-bold text-base text-[#183e31]">1. Demo Purpose</h2>
              <p>
                This website is an interactive product demonstration containing sample dishes, tables, and bills so
                restaurant owners can evaluate how QR ordering, Kitchen KOT, Waiter, and Billing workflows operate.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">2. Subscription &amp; Setup</h2>
              <p>
                Standard plans start at ₹499/month or ₹4,999/year per restaurant after a 1-month free trial, plus a
                one-time setup fee (menu entry, table QR codes, and staff training). Hardware such as printers, tablets,
                and physical QR stands are billed separately.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">3. Billing &amp; Tax Responsibility</h2>
              <p>
                Restaurants are responsible for configuring GST or composition-scheme settings in accordance with their
                local Chartered Accountant&apos;s guidance.
              </p>
              <h2 className="font-bold text-base text-[#183e31]">4. Support &amp; Cancellation</h2>
              <p>
                Phone and WhatsApp support is provided from 10:00 AM to 10:00 PM. Subscriptions may be cancelled with one
                month&apos;s notice, and owners receive a full copy of their sales data.
              </p>
            </div>
          )}
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
