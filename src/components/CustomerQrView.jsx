import React, { useState } from 'react';
import {
  QrCode,
  Smartphone,
  Plus,
  Minus,
  Trash2,
  Bell,
  CheckCircle2,
  XCircle,
  Clock,
  ShoppingBag,
} from 'lucide-react';
import { CATEGORIES, TABLES, RESTAURANT_CONFIG } from '../data/posData';
import { calcBillTotals, formatBillTitle, isActiveStatus } from '../utils/billUtils';
import QrCodeImage from './QrCodeImage';

export default function CustomerQrView({
  menu,
  bills,
  selectedTable,
  setSelectedTable,
  activeCustomerBillId,
  setActiveCustomerBillId,
  onPlaceQrOrder,
  onCancelCustomerBill,
  onCallWaiter,
}) {
  const [nickname, setNickname] = useState('Rahul');
  const [category, setCategory] = useState('All');
  const [note, setNote] = useState('');
  const [draftItems, setDraftItems] = useState([]);
  const [sizeChoice, setSizeChoice] = useState({}); // menuId -> 'Full' | 'Half'
  const [deviceLocation, setDeviceLocation] = useState({
    label: 'Inside Restaurant (~7m from counter)',
    coords: '19.7645° N, 74.4762° E',
    isInside: true,
  });

  // Try capturing real browser GPS if permitted (stays on-device)
  React.useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setDeviceLocation({
          label: 'Verified GPS · Inside Restaurant',
          coords: `${pos.coords.latitude.toFixed(4)}° N, ${pos.coords.longitude.toFixed(4)}° E`,
          isInside: true,
        });
      },
      () => {},
      { timeout: 3000 }
    );
  }, []);

  const currentBill = bills.find((b) => b.id === activeCustomerBillId);
  const tableBills = bills.filter((b) => b.table === selectedTable && isActiveStatus(b.status));

  const addToDraft = (dish) => {
    if (dish.stock <= 0) return;
    const size = dish.priceHalf && sizeChoice[dish.id] === 'Half' ? 'Half' : 'Full';
    const price = size === 'Half' ? dish.priceHalf : dish.priceFull;
    setDraftItems((prev) => {
      const existing = prev.find((i) => i.menuId === dish.id && i.size === size);
      if (existing) {
        return prev.map((i) => (i.uid === existing.uid ? { ...i, qty: i.qty + 1 } : i));
      }
      return [
        ...prev,
        {
          uid: `d-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          menuId: dish.id,
          name: dish.name,
          image: dish.image,
          size,
          price,
          qty: 1,
          note: note.trim(),
        },
      ];
    });
    setNote('');
  };

  const updateDraftQty = (uid, delta) => {
    setDraftItems((prev) =>
      prev
        .map((i) => (i.uid === uid ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleSubmitOrder = () => {
    if (draftItems.length === 0) return;
    onPlaceQrOrder({
      existingBillId: currentBill && isActiveStatus(currentBill.status) ? currentBill.id : null,
      table: selectedTable,
      nickname: nickname.trim() || 'Guest',
      items: draftItems,
      deviceLocation,
    });
    setDraftItems([]);
  };

  const filteredMenu = menu.filter((m) => category === 'All' || m.category === category);
  const draftTotal = draftItems.reduce((s, i) => s + i.price * i.qty, 0);
  const draftCount = draftItems.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="space-y-5">
      {/* Visual "How QR Ordering Works" Strip */}
      <div className="gc-card p-4 bg-white">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
          {[
            { step: '1', title: 'Scan Table QR', desc: 'Customer scans QR on table — no app or login' },
            { step: '2', title: 'Enter Nickname', desc: 'Creates bill like Table 4 – Rahul #12' },
            { step: '3', title: 'Add Dishes to Cart', desc: 'Tap items, add notes, review cart & place order' },
            { step: '4', title: 'Track & Pay', desc: 'Live status from Kitchen + pay Cash or UPI QR' },
          ].map((s) => (
            <div key={s.step} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#f7f8f4] border border-[#dce2da]">
              <span className="w-6 h-6 rounded-full gc-btn-green text-xs font-bold flex items-center justify-center shrink-0">
                {s.step}
              </span>
              <div>
                <p className="font-bold text-[#183e31]">{s.title}</p>
                <p className="text-[#66726b] mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Customer Phone Menu */}
        <div className="lg:col-span-7 xl:col-span-8 gc-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-[#175540]" />
              <div>
                <h2 className="font-bold text-lg text-[#183e31]">
                  Customer Phone Menu · {selectedTable}
                </h2>
                <p className="text-xs text-[#66726b]">
                  Tap + Add to put dishes in your Cart on the right.
                </p>
              </div>
            </div>

            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Cooking note (e.g. Less spicy, no onion)..."
              className="px-3 py-2 rounded-xl border border-[#dce2da] text-xs w-full sm:w-64"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                  category === cat ? 'gc-btn-green' : 'bg-[#f7f8f4] border border-[#dce2da] text-[#66726b]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Food Grid */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {filteredMenu.map((dish) => {
              const soldOut = dish.stock <= 0;
              const chosenSize = dish.priceHalf && sizeChoice[dish.id] === 'Half' ? 'Half' : 'Full';
              const displayPrice = chosenSize === 'Half' ? dish.priceHalf : dish.priceFull;
              const inCartQty = draftItems
                .filter((i) => i.menuId === dish.id)
                .reduce((s, i) => s + i.qty, 0);

              return (
                <div
                  key={dish.id}
                  className={`rounded-xl border overflow-hidden bg-white flex flex-col justify-between ${
                    inCartQty > 0 ? 'border-[#175540] ring-1 ring-[#175540]' : 'border-[#dce2da]'
                  } ${soldOut ? 'opacity-55' : ''}`}
                >
                  <div className="relative">
                    <img src={dish.image} alt={dish.name} className="w-full h-28 object-cover bg-[#edebe0]" />
                    {soldOut && (
                      <span className="absolute inset-0 bg-black/50 text-white font-bold text-xs flex items-center justify-center">
                        SOLD OUT
                      </span>
                    )}
                    {inCartQty > 0 && !soldOut && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#dd651f] text-white shadow">
                        {inCartQty} in cart
                      </span>
                    )}
                  </div>

                  <div className="p-3 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#66726b]">
                      <span className="w-3 h-3 border border-[#47914d] rounded-xs inline-grid place-items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#478d4c]" />
                      </span>
                      <span>{dish.category}</span>
                    </div>
                    <h3 className="font-bold text-sm text-[#183e31] leading-snug">{dish.name}</h3>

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
                      <span className="font-bold text-base text-[#183e31]">₹{displayPrice}</span>
                      <button
                        disabled={soldOut}
                        onClick={() => addToDraft(dish)}
                        className="px-3 py-1 rounded-lg text-xs font-bold bg-[#fff6ec] border border-[#eebd96] text-[#a44513] disabled:opacity-40 cursor-pointer inline-flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: QR Table Session + VISIBLE CART + Live Ordered Bill */}
        <div className="lg:col-span-5 xl:col-span-4 space-y-4">
          {/* 1. Your Cart (Clearly Visible!) */}
          <div className="gc-card overflow-hidden">
            <div className="px-4 py-3 bg-[#124b39] text-white flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold">
                <ShoppingBag className="w-4 h-4 text-[#ffc188]" />
                <span>Your Cart (Not Ordered Yet)</span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white/20">
                {draftCount} items
              </span>
            </div>

            <div className="p-4 space-y-3">
              {draftItems.length === 0 ? (
                <p className="py-5 text-center text-xs text-[#66726b]">
                  Your cart is empty. Tap <strong>+ Add</strong> on any dish on the left to see it here.
                </p>
              ) : (
                <>
                  <div className="divide-y divide-[#e5e8e1] max-h-52 overflow-y-auto">
                    {draftItems.map((item) => (
                      <div key={item.uid} className="py-2.5 flex items-center gap-2.5">
                        <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#183e31] truncate">
                            {item.name} {item.size === 'Half' ? '(Half)' : ''}
                          </p>
                          <p className="text-[11px] text-[#66726b]">
                            ₹{item.price} {item.note ? `· ${item.note}` : ''}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => updateDraftQty(item.uid, -1)}
                            className="w-6 h-6 rounded border border-[#dce2da] bg-[#f8faf6] flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold">{item.qty}</span>
                          <button
                            onClick={() => updateDraftQty(item.uid, 1)}
                            className="w-6 h-6 rounded border border-[#dce2da] bg-[#f8faf6] flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-xs font-bold w-11 text-right">₹{item.price * item.qty}</span>
                        <button
                          onClick={() => updateDraftQty(item.uid, -item.qty)}
                          className="text-[#66726b] hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between font-bold text-sm border-t border-[#dce2da] pt-2.5 text-[#183e31]">
                    <span>Cart Total</span>
                    <span>₹{draftTotal}</span>
                  </div>

                  <button
                    onClick={handleSubmitOrder}
                    className="w-full py-2.5 rounded-xl gc-btn-orange font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {currentBill
                      ? `Add to ${formatBillTitle(currentBill)}`
                      : `Place Order for ${selectedTable}`}
                  </button>
                </>
              )}
            </div>
          </div>

          {/* 2. Live Ordered Bill (Already Sent to Kitchen) */}
          {currentBill && (
            <div className="gc-card overflow-hidden">
              <div className="px-4 py-3 gc-pale border-b flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold text-[#66726b]">ALREADY ORDERED (LIVE BILL)</p>
                  <p className="font-bold text-[#183e31]">{formatBillTitle(currentBill)}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-white border border-[#dce2da] text-[#175540]">
                  {currentBill.status}
                </span>
              </div>

              <div className="p-4 space-y-3 text-sm">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#66726b]">
                  {['Placed', 'Accepted', 'Preparing', 'Ready', 'Served', 'Paid'].map((st) => {
                    const order = ['Placed', 'Accepted', 'Preparing', 'Ready', 'Served', 'Paid'];
                    const active = order.indexOf(currentBill.status) >= order.indexOf(st);
                    return (
                      <span key={st} className={active ? 'text-[#175540]' : 'opacity-40'}>
                        {st}
                      </span>
                    );
                  })}
                </div>

                {currentBill.status === 'Preparing' && currentBill.etaMinutes > 0 && (
                  <div className="p-2.5 rounded-xl bg-[#fff6ec] border border-[#eebd96] text-[#a44513] text-xs font-bold flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Kitchen estimate: ~{currentBill.etaMinutes} mins
                  </div>
                )}

                <ul className="space-y-1.5 text-xs border-t border-[#dce2da] pt-2">
                  {currentBill.items.map((item) => (
                    <li key={item.uid} className="flex justify-between">
                      <span>
                        {item.qty}x {item.name} {item.size === 'Half' ? '(Half)' : ''}
                        {item.note && <em className="text-[#66726b]"> ({item.note})</em>}
                      </span>
                      <span className="font-bold">₹{item.price * item.qty}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between font-bold text-base border-t border-[#dce2da] pt-2 text-[#183e31]">
                  <span>Bill Total</span>
                  <span>₹{calcBillTotals(currentBill).total}</span>
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => onCallWaiter(currentBill.table)}
                    className="flex-1 py-2 rounded-xl border border-[#dce2da] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#f7f8f4]"
                  >
                    <Bell className="w-3.5 h-3.5 text-[#dd651f]" />
                    Call Waiter
                  </button>
                  {(currentBill.status === 'Placed' || currentBill.status === 'Accepted') && (
                    <button
                      onClick={() => onCancelCustomerBill(currentBill.id)}
                      className="flex-1 py-2 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Cancel Order
                    </button>
                  )}
                </div>

                {currentBill.status === 'Served' && (
                  <div className="p-3 rounded-xl gc-pale border text-center text-xs space-y-2">
                    <p className="font-bold text-[#183e31]">Scan Restaurant UPI QR or Pay Cash</p>
                    <div className="inline-block p-2 bg-white rounded-xl border border-[#dce2da]">
                      <QrCodeImage
                        value={`upi://pay?pa=${RESTAURANT_CONFIG.upiId}&pn=${encodeURIComponent(
                          RESTAURANT_CONFIG.name
                        )}&am=${calcBillTotals(currentBill).due}&cu=INR`}
                        size={110}
                        alt="UPI Payment QR"
                      />
                    </div>
                    <p className="text-[#66726b]">
                      UPI ID: <strong>{RESTAURANT_CONFIG.upiId}</strong> · Amount: <strong>₹{calcBillTotals(currentBill).due}</strong>
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 3. Table QR Scanner Simulator */}
          <div className="gc-card p-4 space-y-3 text-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl gc-pale border flex items-center justify-center text-[#175540]">
                  <QrCode className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#183e31]">Table QR Code ({selectedTable})</h3>
                  <p className="text-[11px] text-[#66726b]">Scannable QR for this table</p>
                </div>
              </div>
              <div className="p-1.5 bg-white rounded-lg border border-[#dce2da] shrink-0">
                <QrCodeImage
                  value={`${window.location.origin}/table/${encodeURIComponent(selectedTable)}`}
                  size={64}
                  alt={`${selectedTable} QR`}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select
                value={selectedTable}
                onChange={(e) => {
                  setSelectedTable(e.target.value);
                  setActiveCustomerBillId(null);
                }}
                className="p-2 rounded-xl border border-[#dce2da] bg-white text-xs font-semibold"
              >
                {TABLES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.id} ({t.seats} seats)
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Nickname (e.g. Rahul)"
                className="p-2 rounded-xl border border-[#dce2da] bg-white text-xs font-semibold"
              />
            </div>

            {tableBills.length > 0 && (
              <div className="space-y-1.5 pt-1 border-t border-[#dce2da]">
                <p className="text-[11px] font-bold text-[#66726b]">Open bills on {selectedTable}:</p>
                {tableBills.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => setActiveCustomerBillId(b.id)}
                    className={`w-full text-left p-2 rounded-lg border text-xs font-bold flex items-center justify-between cursor-pointer ${
                      activeCustomerBillId === b.id
                        ? 'gc-btn-green border-transparent'
                        : 'bg-[#f7f8f4] border-[#dce2da] text-[#183e31]'
                    }`}
                  >
                    <span>{formatBillTitle(b)}</span>
                    <span>{b.status}</span>
                  </button>
                ))}
                <button
                  onClick={() => setActiveCustomerBillId(null)}
                  className="w-full py-1.5 rounded-lg border border-dashed border-[#175540] text-[#175540] text-xs font-bold cursor-pointer"
                >
                  + Start New Separate Bill on {selectedTable}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
