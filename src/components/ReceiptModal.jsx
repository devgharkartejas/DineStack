import React from 'react';
import { X, Printer, CheckCircle2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/demoData';

export default function ReceiptModal({ bill, theme, onClose }) {
  if (!bill) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden border border-slate-200">
        {/* Top bar */}
        <div
          className="px-5 py-3.5 text-white flex items-center justify-between"
          style={{ backgroundColor: theme.primary }}
        >
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-5 h-5" />
            Bill Ready ({bill.id})
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/20 transition cursor-pointer"
            aria-label="Close receipt"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Thermal Receipt Look */}
        <div className="p-5 font-mono text-xs text-slate-800 bg-amber-50/40 space-y-3 max-h-[70vh] overflow-y-auto">
          <div className="text-center border-b border-dashed border-slate-300 pb-3">
            <p className="font-bold text-sm text-slate-900">{RESTAURANT_INFO.name}</p>
            <p>{RESTAURANT_INFO.tagline}</p>
            <p>{RESTAURANT_INFO.address}</p>
            <p>Ph: {RESTAURANT_INFO.phone}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">GSTIN: {RESTAURANT_INFO.gstin}</p>
          </div>

          <div className="flex justify-between text-[11px] border-b border-dashed border-slate-300 pb-2">
            <div>
              <p>Bill: {bill.id}</p>
              <p>Order: {bill.source}</p>
            </div>
            <div className="text-right">
              <p>{bill.time}</p>
              <p>Paid: {bill.paymentMode}</p>
            </div>
          </div>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-dashed border-slate-300 text-slate-500">
                <th className="py-1">Item</th>
                <th className="py-1 text-center">Qty</th>
                <th className="py-1 text-right">Amt</th>
              </tr>
            </thead>
            <tbody>
              {bill.items.map((item, idx) => (
                <tr key={idx} className="border-b border-dotted border-slate-200">
                  <td className="py-1.5 pr-2">{item.name}</td>
                  <td className="py-1.5 text-center">{item.qty}</td>
                  <td className="py-1.5 text-right">₹{item.price * item.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="border-t border-dashed border-slate-300 pt-2 space-y-1">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{bill.subtotal}</span>
            </div>
            {bill.gst > 0 && (
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span>₹{bill.gst}</span>
              </div>
            )}
            {bill.discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Discount</span>
                <span>-₹{bill.discount}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-sm text-slate-900 border-t border-dashed border-slate-300 pt-1.5">
              <span>TOTAL</span>
              <span>₹{bill.total}</span>
            </div>
          </div>

          <p className="text-center text-[11px] text-slate-500 pt-2 border-t border-dashed border-slate-300">
            Thank you! Visit Again 🙏
          </p>
        </div>

        {/* Actions */}
        <div className="p-4 bg-white border-t border-slate-200 flex gap-2.5">
          <button
            onClick={() => window.print()}
            className="flex-1 py-2.5 rounded-xl text-white font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            style={{ backgroundColor: theme.primary }}
          >
            <Printer className="w-4 h-4" />
            Print Bill
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold text-sm hover:bg-slate-200 cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
