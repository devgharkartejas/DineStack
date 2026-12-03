import React from 'react';
import { Phone, Mail, UtensilsCrossed } from 'lucide-react';
import { CONTACT_INFO } from '../data/posData';
import { navigate } from '../utils/router';

export default function SiteFooter() {
  return (
    <footer className="bg-[#124b39] text-[#dce8dd] border-t border-[#2c6450] mt-12">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 py-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs">
        {/* Brand */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <span className="w-8 h-8 rounded-lg bg-[#ffdfb3] text-[#184f38] grid place-items-center">
              <UtensilsCrossed className="w-4 h-4" />
            </span>
            <span>
              Dine<span className="text-[#ffc188]">Stack</span>
            </span>
          </div>
          <p className="text-[#dce8dd]/85 leading-relaxed">
            Cloud Restaurant POS, Table QR Ordering, Kitchen KDS, Waiter App &amp; Analytics for every food business.
          </p>
        </div>

        {/* Product Screens */}
        <div className="space-y-2">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Platform Screens</p>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: 'Home Page', to: '/' },
              { label: 'Plans & Pricing', to: '/pricing' },
              { label: 'Demo Portal', to: '/portal' },
              { label: 'Customer QR', to: '/table/Table%204' },
              { label: 'Manager Counter', to: '/manager' },
              { label: 'Kitchen KOT', to: '/kitchen' },
              { label: 'Waiter App', to: '/waiter' },
              { label: 'Owner Admin', to: '/admin' },
            ].map((l) => (
              <button
                key={l.to}
                onClick={() => navigate(l.to)}
                className="text-left text-[#dce8dd] hover:text-[#ffc188] transition cursor-pointer"
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div className="space-y-2">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Legal &amp; Policies</p>
          <div className="flex flex-col gap-1.5">
            <button
              onClick={() => navigate('/terms')}
              className="text-left text-[#dce8dd] hover:text-[#ffc188] transition cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
            <button
              onClick={() => navigate('/privacy')}
              className="text-left text-[#dce8dd] hover:text-[#ffc188] transition cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>

        {/* Contact Us (Only in Footer) */}
        <div className="space-y-2">
          <p className="font-bold text-white uppercase tracking-wider text-[11px]">Contact &amp; Demo Support</p>
          <p className="flex items-center gap-2">
            <Phone className="w-3.5 h-3.5 text-[#ffc188] shrink-0" />
            <span>{CONTACT_INFO.phones.join(' / ')}</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-[#ffc188] shrink-0" />
            <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-[#ffc188] text-white transition">
              {CONTACT_INFO.email}
            </a>
          </p>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-[#0e3c2d] px-4 sm:px-8 py-3.5 text-[11px] text-[#dce8dd]/80 border-t border-white/10">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} DineStack POS. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/terms')} className="hover:text-white cursor-pointer">
              Terms
            </button>
            <button onClick={() => navigate('/privacy')} className="hover:text-white cursor-pointer">
              Privacy
            </button>
            <span>Interactive Demo Prototype</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
