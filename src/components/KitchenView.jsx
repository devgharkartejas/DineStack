import React from 'react';
import { ChefHat, Clock, CheckCircle2, AlertTriangle, Utensils } from 'lucide-react';
import { formatBillTitle } from '../utils/billUtils';

export default function KitchenView({
  bills,
  menu,
  onStartCooking,
  onSetEta,
  onMarkReady,
  onMarkServed,
  onToggleStockOut,
}) {
  const kitchenBills = bills.filter((b) => ['Accepted', 'Preparing', 'Ready'].includes(b.status));

  return (
    <div className="space-y-6">
      {/* Kitchen Orders Section */}
      <div className="gc-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ChefHat className="w-6 h-6 text-[#175540]" />
            <div>
              <h2 className="font-bold text-xl text-[#183e31]">Kitchen Order Screen (KOT)</h2>
              <p className="text-xs text-[#66726b]">
                Accepted orders arrive with alert. Stock automatically reduces when marked Served.
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold gc-pale border text-[#175540]">
            {kitchenBills.length} Active Orders
          </span>
        </div>

        {kitchenBills.length === 0 ? (
          <p className="py-10 text-center text-sm text-[#66726b]">
            No pending kitchen orders right now. Accept a QR order or add one at the Manager Counter!
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {kitchenBills.map((bill) => (
              <div
                key={bill.id}
                className="rounded-xl border-2 border-[#dce2da] bg-[#f7f8f4] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="px-4 py-3 bg-white border-b border-[#dce2da] flex items-center justify-between">
                    <span className="font-bold text-sm text-[#183e31]">{formatBillTitle(bill)}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        bill.status === 'Accepted'
                          ? 'bg-[#fff1df] text-[#98501b]'
                          : bill.status === 'Preparing'
                          ? 'bg-[#edf4eb] text-[#175540]'
                          : 'bg-[#175540] text-white'
                      }`}
                    >
                      {bill.status}
                    </span>
                  </div>

                  <ul className="p-4 space-y-2 text-sm">
                    {bill.items.map((item) => (
                      <li key={item.uid} className="flex items-start gap-2">
                        <span className="px-2 py-0.5 rounded bg-[#175540] text-white text-xs font-bold">
                          {item.qty}x
                        </span>
                        <div>
                          <p className="font-bold text-[#183e31]">
                            {item.name} {item.size === 'Half' ? '(Half)' : ''}
                          </p>
                          {item.note && (
                            <p className="text-xs text-[#dd651f] font-semibold">Note: {item.note}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 bg-white border-t border-[#dce2da] space-y-2.5">
                  {/* Waiting Time Estimate */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#66726b] font-semibold inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Wait time:
                    </span>
                    <div className="flex gap-1">
                      {[10, 15, 25].map((mins) => (
                        <button
                          key={mins}
                          onClick={() => onSetEta(bill.id, mins)}
                          className={`px-2 py-0.5 rounded font-bold border cursor-pointer ${
                            bill.etaMinutes === mins
                              ? 'gc-btn-green border-transparent'
                              : 'bg-[#f7f8f4] border-[#dce2da] text-[#66726b]'
                          }`}
                        >
                          {mins}m
                        </button>
                      ))}
                    </div>
                  </div>

                  {bill.status === 'Accepted' && (
                    <button
                      onClick={() => onStartCooking(bill.id)}
                      className="w-full py-2.5 rounded-xl gc-btn-orange font-bold text-sm cursor-pointer"
                    >
                      Start Cooking
                    </button>
                  )}
                  {bill.status === 'Preparing' && (
                    <button
                      onClick={() => onMarkReady(bill.id)}
                      className="w-full py-2.5 rounded-xl gc-btn-green font-bold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <CheckCircle2 className="w-4 h-4" /> Mark Ready
                    </button>
                  )}
                  {bill.status === 'Ready' && (
                    <button
                      onClick={() => onMarkServed(bill.id)}
                      className="w-full py-2.5 rounded-xl bg-[#183e31] text-white font-bold text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Utensils className="w-4 h-4" /> Mark Served (Deduct Stock)
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Kitchen Quick Item Availability (Item Runs Out Edge Case) */}
      <div className="gc-card p-5 space-y-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-[#dd651f]" />
          <div>
            <h3 className="font-bold text-base text-[#183e31]">Quick Stock / Sold-Out Control</h3>
            <p className="text-xs text-[#66726b]">
              If an item finishes in the kitchen, tap &ldquo;Mark Sold Out&rdquo; — customers &amp; counter cannot order it.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {menu.map((dish) => {
            const out = dish.stock <= 0;
            return (
              <div
                key={dish.id}
                className="p-2.5 rounded-xl border border-[#dce2da] bg-[#f7f8f4] flex items-center gap-2.5"
              >
                <img src={dish.image} alt={dish.name} className="w-11 h-11 rounded-lg object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-xs text-[#183e31] truncate">{dish.name}</p>
                  <p className={`text-[11px] font-bold ${out ? 'text-red-600' : 'text-[#66726b]'}`}>
                    {out ? 'Sold Out (0)' : `${dish.stock} left`}
                  </p>
                </div>
                <button
                  onClick={() => onToggleStockOut(dish.id)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                    out ? 'gc-btn-green' : 'bg-white border border-[#dce2da] text-[#a44513]'
                  }`}
                >
                  {out ? 'Restock' : 'Sold Out'}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
