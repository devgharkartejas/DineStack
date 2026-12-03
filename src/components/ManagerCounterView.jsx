import React, { useState } from 'react';
import {
  Search,
  Plus,
  Minus,
  Trash2,
  Check,
  X,
  Printer,
  Split,
  Merge,
  Banknote,
  QrCode,
  Percent,
  Ban,
  UserX,
  ArrowRightLeft,
  BellRing,
  MapPin,
  AlertTriangle,
} from 'lucide-react';
import { CATEGORIES, TABLES } from '../data/posData';
import { calcBillTotals, formatBillTitle, isActiveStatus } from '../utils/billUtils';
import { SplitBillModal, MergeBillsModal, ReasonModal, ReceiptModal } from './BillModals';

export default function ManagerCounterView({
  menu,
  bills,
  selectedBillId,
  setSelectedBillId,
  onAcceptOrder,
  onRejectOrder,
  onAddManualItem,
  onUpdateItemQty,
  onCreateManualBill,
  onToggleGst,
  onApplyDiscount,
  onChangeTable,
  onRecordPayment,
  onMergeBills,
  onCloseBillWithReason,
  onMarkServed,
}) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sizeChoice, setSizeChoice] = useState({});
  const [payMode, setPayMode] = useState('UPI');
  const [payAmountInput, setPayAmountInput] = useState('');

  // Modals
  const [showSplit, setShowSplit] = useState(false);
  const [showMerge, setShowMerge] = useState(false);
  const [reasonModal, setReasonModal] = useState(null); // { type: 'cancel' | 'unpaid' | 'discount' }
  const [receiptBill, setReceiptBill] = useState(null);

  const activeBills = bills.filter((b) => isActiveStatus(b.status));
  const placedOrders = bills.filter((b) => b.status === 'Placed');
  const currentBill = activeBills.find((b) => b.id === selectedBillId) || activeBills[0] || null;
  const otherBills = currentBill ? activeBills.filter((b) => b.id !== currentBill.id) : [];

  const filteredMenu = menu.filter((m) => {
    const matchCat = category === 'All' || m.category === category;
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const totals = currentBill ? calcBillTotals(currentBill) : null;

  return (
    <div className="space-y-5">
      {/* Incoming QR Orders Alert Bar */}
      {placedOrders.length > 0 && (
        <div className="gc-card p-4 border-2 border-[#dd651f] bg-[#fff6ec] space-y-3">
          <div className="flex items-center gap-2 text-[#a44513] font-bold">
            <BellRing className="w-5 h-5 animate-bounce" />
            <span>New Customer QR Order(s) Waiting for Acceptance ({placedOrders.length})</span>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {placedOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-[#eebd96] p-3 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="font-bold text-sm text-[#183e31]">{formatBillTitle(order)}</p>
                  <p className="text-xs text-[#66726b]">
                    {order.items.map((i) => `${i.qty}x ${i.name}`).join(', ')} · ₹{calcBillTotals(order).total}
                  </p>
                  {order.deviceLocation && (
                    <p
                      className={`text-[11px] font-bold inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${
                        order.deviceLocation.isInside
                          ? 'bg-[#edf4eb] text-[#175540]'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {order.deviceLocation.isInside ? (
                        <MapPin className="w-3 h-3" />
                      ) : (
                        <AlertTriangle className="w-3 h-3" />
                      )}
                      {order.deviceLocation.label} ({order.deviceLocation.coords})
                    </p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onAcceptOrder(order.id)}
                    className="px-3 py-1.5 rounded-lg gc-btn-green text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" /> Accept
                  </button>
                  <button
                    onClick={() => onRejectOrder(order.id)}
                    className="px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    title="Reject fake order from outside"
                  >
                    <X className="w-3.5 h-3.5" /> Reject Fake
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main 2-Column GaonCounter Layout */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* LEFT: Menu Catalog with Food Images */}
        <div className="lg:col-span-7 xl:col-span-8 gc-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <h2 className="font-bold text-xl text-[#183e31]">Menu</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#edf2ea] text-[#476144]">
                {filteredMenu.length} dishes
              </span>
            </div>

            <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#dce2da] bg-white w-full sm:w-64">
              <Search className="w-4 h-4 text-[#788378]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search dish..."
                className="w-full text-sm focus:outline-none"
              />
            </div>
          </div>

          {/* Category Chips */}
          <div className="flex gap-1.5 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  category === cat ? 'gc-btn-green' : 'bg-white border border-[#dce2da] text-[#202e26]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 3-Column Photo Menu Grid */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {filteredMenu.map((dish) => {
              const soldOut = dish.stock <= 0;
              const chosenSize = dish.priceHalf && sizeChoice[dish.id] === 'Half' ? 'Half' : 'Full';
              const price = chosenSize === 'Half' ? dish.priceHalf : dish.priceFull;

              return (
                <div
                  key={dish.id}
                  className={`rounded-xl border border-[#dce2da] overflow-hidden bg-white flex flex-col justify-between ${
                    soldOut ? 'opacity-55' : ''
                  }`}
                >
                  <div className="relative">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full aspect-[1.85] object-cover bg-[#edebe0]"
                    />
                    {soldOut ? (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[11px] font-bold bg-red-600 text-white">
                        Out of Stock (0)
                      </span>
                    ) : dish.stock <= dish.minStock ? (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#dd651f] text-white">
                        Low: {dish.stock} left
                      </span>
                    ) : null}
                  </div>

                  <div className="p-3 space-y-2">
                    <div className="flex items-center gap-1.5 text-[12px] text-[#677365]">
                      <span className="w-3 h-3 border border-[#47914d] rounded-xs inline-grid place-items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#478d4c]" />
                      </span>
                      <span>{dish.category}</span>
                    </div>

                    <h3 className="font-bold text-[15px] text-[#183e31] leading-snug">{dish.name}</h3>

                    {dish.priceHalf && (
                      <div className="flex gap-1">
                        {['Full', 'Half'].map((sz) => (
                          <button
                            key={sz}
                            onClick={() => setSizeChoice((prev) => ({ ...prev, [dish.id]: sz }))}
                            className={`px-2 py-0.5 rounded text-[11px] font-bold border cursor-pointer ${
                              chosenSize === sz
                                ? 'gc-btn-green border-transparent'
                                : 'bg-[#f7f8f4] border-[#dce2da] text-[#66726b]'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[17px] font-bold text-[#183e31]">₹{price}</span>
                      <button
                        disabled={soldOut || !currentBill}
                        onClick={() => onAddManualItem(currentBill.id, dish, chosenSize, price)}
                        className="px-2.5 py-1 rounded-lg text-sm font-semibold text-[#a44513] border border-[#eebd96] bg-[#fff6ec] disabled:opacity-40 cursor-pointer"
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Active Bills & Manager Counter */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-4">
          <div className="gc-card overflow-hidden">
            {/* Header */}
            <div className="px-4 py-3.5 gc-pale border-b flex items-center justify-between gap-2">
              <div>
                <p className="text-[11px] font-bold text-[#66726b] uppercase">Active Bills ({activeBills.length})</p>
                <p className="font-bold text-[#183e31]">
                  {currentBill ? formatBillTitle(currentBill) : 'No open bill'}
                </p>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => onCreateManualBill('Table 5', 'Walk-in')}
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-[#dce2da] text-xs font-bold text-[#175540] cursor-pointer"
                  title="Customer has no phone — create manual table bill"
                >
                  + Table
                </button>
                <button
                  onClick={() => onCreateManualBill('Takeaway', 'Parcel')}
                  className="px-2.5 py-1.5 rounded-lg gc-btn-orange text-xs font-bold cursor-pointer"
                >
                  + Takeaway
                </button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              {/* Active Bill Selector */}
              {activeBills.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-[#566459] mb-1.5">
                    Select Bill (Multiple bills per table supported):
                  </label>
                  <select
                    value={currentBill?.id || ''}
                    onChange={(e) => setSelectedBillId(Number(e.target.value))}
                    className="w-full p-2 rounded-lg border border-[#dce2da] bg-white text-sm font-semibold text-[#183e31]"
                  >
                    {activeBills.map((b) => (
                      <option key={b.id} value={b.id}>
                        {formatBillTitle(b)} · [{b.status}] · ₹{calcBillTotals(b).total}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {currentBill ? (
                <>
                  {/* Status, Device Location & Table Change Row */}
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-full font-bold bg-[#fff1df] text-[#98501b]">
                        Status: {currentBill.status}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <ArrowRightLeft className="w-3.5 h-3.5 text-[#66726b]" />
                        <select
                          value={currentBill.table}
                          onChange={(e) => onChangeTable(currentBill.id, e.target.value)}
                          className="p-1 rounded border border-[#dce2da] bg-white font-semibold"
                          title="Change Table"
                        >
                          {TABLES.map((t) => (
                            <option key={t.id} value={t.id}>
                              Move to {t.id}
                            </option>
                          ))}
                          <option value="Takeaway">Takeaway</option>
                        </select>
                      </div>
                    </div>

                    {currentBill.deviceLocation && (
                      <div
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1.5 ${
                          currentBill.deviceLocation.isInside
                            ? 'bg-[#edf4eb] text-[#175540]'
                            : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>
                          Order Device: {currentBill.deviceLocation.label} ({currentBill.deviceLocation.coords})
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Items List with Thumbnails */}
                  <div className="max-h-56 overflow-y-auto divide-y divide-[#e5e8e1]">
                    {currentBill.items.length === 0 ? (
                      <p className="py-6 text-center text-xs text-[#66726b]">
                        Tap + Add on any dish on the left to add items.
                      </p>
                    ) : (
                      currentBill.items.map((item) => {
                        const menuEntry = menu.find((m) => m.id === item.menuId);
                        return (
                          <div key={item.uid} className="py-2.5 flex items-center gap-2.5">
                            {menuEntry && (
                              <img
                                src={menuEntry.image}
                                alt={item.name}
                                className="w-10 h-10 rounded-lg object-cover shrink-0"
                              />
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-[#183e31] truncate">
                                {item.name} {item.size === 'Half' ? '(Half)' : ''}
                              </p>
                              <p className="text-xs text-[#66726b]">
                                ₹{item.price} {item.note ? `· ${item.note}` : ''}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => onUpdateItemQty(currentBill.id, item.uid, -1)}
                                className="w-6 h-6 rounded border border-[#dce2da] bg-[#f8faf6] flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                              <button
                                onClick={() => onUpdateItemQty(currentBill.id, item.uid, 1)}
                                className="w-6 h-6 rounded border border-[#dce2da] bg-[#f8faf6] flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="text-xs font-bold w-12 text-right">₹{item.price * item.qty}</span>
                            <button
                              onClick={() => onUpdateItemQty(currentBill.id, item.uid, -item.qty)}
                              className="text-[#66726b] hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Bill Math */}
                  <div className="border-t border-dashed border-[#c9d1c6] pt-3 space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#5b695f]">
                      <span>Subtotal</span>
                      <span>₹{totals.subtotal}</span>
                    </div>
                    <div className="flex justify-between items-center text-[#5b695f]">
                      <label className="inline-flex items-center gap-1.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={currentBill.gstEnabled}
                          onChange={() => onToggleGst(currentBill.id)}
                          className="accent-[#175540]"
                        />
                        <span>GST (5%)</span>
                      </label>
                      <span>₹{totals.gst}</span>
                    </div>
                    {totals.discount > 0 && (
                      <div className="flex justify-between text-[#175540] font-semibold">
                        <span>Manager Discount</span>
                        <span>-₹{totals.discount}</span>
                      </div>
                    )}
                    {totals.paid > 0 && (
                      <div className="flex justify-between text-[#175540] font-semibold">
                        <span>Already Paid (Split/Partial)</span>
                        <span>-₹{totals.paid}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-lg text-[#183e31] border-t border-[#dce2da] pt-2">
                      <span>Balance Due</span>
                      <span>₹{totals.due}</span>
                    </div>
                  </div>

                  {/* Serve / Split / Merge / Discount Quick Tools */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {currentBill.status === 'Ready' && (
                      <button
                        onClick={() => onMarkServed(currentBill.id)}
                        className="col-span-2 py-2 rounded-lg gc-btn-green font-bold cursor-pointer"
                      >
                        ✓ Mark Food Served to Table
                      </button>
                    )}
                    <button
                      onClick={() => setShowSplit(true)}
                      className="py-2 rounded-lg border border-[#dce2da] bg-[#f7f8f4] font-bold text-[#183e31] inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Split className="w-3.5 h-3.5" /> Split Bill
                    </button>
                    <button
                      onClick={() => setShowMerge(true)}
                      className="py-2 rounded-lg border border-[#dce2da] bg-[#f7f8f4] font-bold text-[#183e31] inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Merge className="w-3.5 h-3.5" /> Merge Bills
                    </button>
                    <button
                      onClick={() => setReasonModal({ type: 'discount' })}
                      className="py-2 rounded-lg border border-[#dce2da] bg-white font-bold text-[#183e31] inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Percent className="w-3.5 h-3.5" /> Discount
                    </button>
                    <button
                      onClick={() => setReceiptBill(currentBill)}
                      className="py-2 rounded-lg border border-[#dce2da] bg-white font-bold text-[#183e31] inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" /> View Receipt
                    </button>
                  </div>

                  {/* Payment Collection (Supports Full or Partial!) */}
                  <div className="p-3 rounded-xl bg-[#f7f8f4] border border-[#dce2da] space-y-2.5">
                    <div className="flex gap-2">
                      {[
                        { id: 'UPI', icon: QrCode },
                        { id: 'Cash', icon: Banknote },
                      ].map((pm) => {
                        const Icon = pm.icon;
                        return (
                          <button
                            key={pm.id}
                            onClick={() => setPayMode(pm.id)}
                            className={`flex-1 py-2 rounded-lg border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                              payMode === pm.id ? 'gc-btn-green border-transparent' : 'bg-white border-[#dce2da]'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" /> {pm.id}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={payAmountInput}
                        onChange={(e) => setPayAmountInput(e.target.value)}
                        placeholder={`Full ₹${totals.due} (or partial)`}
                        className="w-32 px-2.5 py-2 rounded-lg border border-[#dce2da] bg-white text-xs font-bold"
                      />
                      <button
                        disabled={totals.due <= 0}
                        onClick={() => {
                          const amt = payAmountInput ? Math.min(totals.due, Number(payAmountInput)) : totals.due;
                          if (amt > 0) {
                            onRecordPayment(currentBill.id, amt, payMode);
                            setPayAmountInput('');
                            if (amt >= totals.due) {
                              setReceiptBill({
                                ...currentBill,
                                status: 'Paid',
                                payments: [...(currentBill.payments || []), { mode: payMode, amount: amt }],
                              });
                            }
                          }
                        }}
                        className="flex-1 py-2 rounded-lg gc-btn-orange font-bold text-xs cursor-pointer disabled:opacity-40"
                      >
                        Mark Paid (₹{payAmountInput || totals.due})
                      </button>
                    </div>
                  </div>

                  {/* Cancel / Unpaid Edge Cases */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      onClick={() => setReasonModal({ type: 'cancel' })}
                      className="py-2 rounded-lg border border-red-200 bg-red-50 text-red-700 font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Ban className="w-3.5 h-3.5" /> Cancel Bill
                    </button>
                    <button
                      onClick={() => setReasonModal({ type: 'unpaid' })}
                      className="py-2 rounded-lg border border-[#eebd96] bg-[#fff6ec] text-[#a44513] font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <UserX className="w-3.5 h-3.5" /> Mark Unpaid
                    </button>
                  </div>
                </>
              ) : (
                <p className="py-8 text-center text-sm text-[#66726b]">
                  All tables are free! Click <strong>+ Table</strong> or <strong>+ Takeaway</strong> above, or place an
                  order from the <strong>Customer QR</strong> tab.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showSplit && currentBill && (
        <SplitBillModal
          bill={currentBill}
          onClose={() => setShowSplit(false)}
          onRecordSplitPayment={(billId, amt, modeLabel) => onRecordPayment(billId, amt, modeLabel)}
        />
      )}

      {showMerge && currentBill && (
        <MergeBillsModal
          currentBill={currentBill}
          otherBills={otherBills}
          onClose={() => setShowMerge(false)}
          onMerge={onMergeBills}
        />
      )}

      {reasonModal?.type === 'cancel' && currentBill && (
        <ReasonModal
          title="Cancel Bill (Logged)"
          description="Bill record stays in history. If cooking hasn't started, item stock is restored."
          confirmLabel="Confirm Cancel"
          onClose={() => setReasonModal(null)}
          onConfirm={(reason) => onCloseBillWithReason(currentBill.id, 'Cancelled', reason)}
        />
      )}

      {reasonModal?.type === 'unpaid' && currentBill && (
        <ReasonModal
          title="Mark Bill Unpaid (Logged)"
          description="Use when a customer leaves without paying. Not counted as money received."
          confirmLabel="Mark Unpaid"
          onClose={() => setReasonModal(null)}
          onConfirm={(reason) => onCloseBillWithReason(currentBill.id, 'Unpaid', reason)}
        />
      )}

      {reasonModal?.type === 'discount' && currentBill && (
        <ReasonModal
          title="Apply ₹20 Manager Discount"
          description="Only manager can apply discounts, and the reason is recorded in the Activity Log."
          confirmLabel="Apply ₹20 Discount"
          onClose={() => setReasonModal(null)}
          onConfirm={(reason) => onApplyDiscount(currentBill.id, 20, reason)}
        />
      )}

      <ReceiptModal bill={receiptBill} onClose={() => setReceiptBill(null)} />
    </div>
  );
}
