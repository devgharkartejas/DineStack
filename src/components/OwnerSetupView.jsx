import React, { useState } from 'react';
import { Upload, Plus, QrCode, Printer, Trash2, Check, Sparkles, Link2, Copy, UtensilsCrossed, Receipt } from 'lucide-react';
import { CATEGORIES, TABLES, LIVE_BASE_URL } from '../data/posData';
import QrCodeImage from './QrCodeImage';

const SAMPLE_PHOTOS = [
  '/assets/paneer.jpg',
  '/assets/thali.jpg',
  '/assets/biryani.jpg',
  '/assets/dosa.jpg',
  '/assets/samosa.jpg',
  '/assets/chai.jpg',
];

export default function OwnerSetupView({
  menu,
  billConfig,
  onUpdateBillConfig,
  onAddDish,
  onUpdateDishPrice,
  onDeleteDish,
  onTestTableQr,
}) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Main Course');
  const [isVeg, setIsVeg] = useState(true);
  const [priceFull, setPriceFull] = useState('160');
  const [priceHalf, setPriceHalf] = useState('');
  const [stock, setStock] = useState('20');
  const [image, setImage] = useState('/assets/thali.jpg');

  const qrOrigin =
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? LIVE_BASE_URL
      : window.location.origin;

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !priceFull) return;
    onAddDish({
      name: name.trim(),
      category,
      isVeg,
      priceFull: Number(priceFull),
      priceHalf: priceHalf ? Number(priceHalf) : null,
      stock: Number(stock) || 15,
      image,
    });
    setName('');
    setPriceHalf('');
  };

  return (
    <div className="space-y-6 gc-animate-in">
      {/* Intro Banner */}
      <div className="gc-card p-5 flex flex-wrap items-center justify-between gap-4 bg-[#edf4eb] border-[#d9e3d7]">
        <div>
          <h2 className="font-bold text-xl text-[#183e31] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#dd651f]" />
            Menu, Bill Customization &amp; Table QR Setup
          </h2>
          <p className="text-sm text-[#526057] mt-1">
            Add Veg/Non-Veg dishes, customize your printed bill (with or without UPI QR), and print Table QR cards.
          </p>
        </div>
      </div>

      {/* Customizable Bill Settings */}
      <div className="gc-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-bold text-lg text-[#183e31] flex items-center gap-2">
            <Receipt className="w-5 h-5 text-[#175540]" />
            Customizable Bill &amp; Receipt Settings
          </h3>

          <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#edf4eb] border border-[#d9e3d7] text-xs font-bold text-[#175540] cursor-pointer">
            <input
              type="checkbox"
              checked={billConfig.showQrOnBill}
              onChange={(e) => onUpdateBillConfig({ showQrOnBill: e.target.checked })}
              className="accent-[#175540] w-4 h-4"
            />
            Show UPI QR Code on Printed Bill
          </label>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block font-bold text-[#566459] mb-1">Restaurant Name</label>
            <input
              type="text"
              value={billConfig.restaurantName}
              onChange={(e) => onUpdateBillConfig({ restaurantName: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white font-semibold"
            />
          </div>
          <div>
            <label className="block font-bold text-[#566459] mb-1">Tagline</label>
            <input
              type="text"
              value={billConfig.tagline}
              onChange={(e) => onUpdateBillConfig({ tagline: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white"
            />
          </div>
          <div>
            <label className="block font-bold text-[#566459] mb-1">Address</label>
            <input
              type="text"
              value={billConfig.address}
              onChange={(e) => onUpdateBillConfig({ address: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white"
            />
          </div>
          <div>
            <label className="block font-bold text-[#566459] mb-1">Bill Phone</label>
            <input
              type="text"
              value={billConfig.phone}
              onChange={(e) => onUpdateBillConfig({ phone: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white"
            />
          </div>
          <div>
            <label className="block font-bold text-[#566459] mb-1">GSTIN (Optional)</label>
            <input
              type="text"
              value={billConfig.gstin}
              onChange={(e) => onUpdateBillConfig({ gstin: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white"
            />
          </div>
          <div>
            <label className="block font-bold text-[#566459] mb-1">UPI ID (for Bill QR)</label>
            <input
              type="text"
              value={billConfig.upiId}
              onChange={(e) => onUpdateBillConfig({ upiId: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white font-semibold"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block font-bold text-[#566459] mb-1">Receipt Footer Message</label>
            <input
              type="text"
              value={billConfig.footerNote}
              onChange={(e) => onUpdateBillConfig({ footerNote: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white"
            />
          </div>
        </div>
      </div>

      {/* Add Dish + Edit Menu */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-5 gc-card p-5 space-y-4">
          <h3 className="font-bold text-lg text-[#183e31]">Add New Dish to Menu</h3>

          <div className="space-y-3 text-sm">
            <div>
              <label className="block text-xs font-bold text-[#566459] mb-1">Dish Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Chicken Kolhapuri, Kaju Curry..."
                className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white"
              />
            </div>

            <div className="flex gap-2">
              {[
                { label: '🟢 Veg', val: true },
                { label: '🔴 Non-Veg', val: false },
              ].map((opt) => (
                <button
                  type="button"
                  key={opt.label}
                  onClick={() => setIsVeg(opt.val)}
                  className={`flex-1 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                    isVeg === opt.val ? 'gc-btn-green border-transparent' : 'bg-white border-[#dce2da]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#566459] mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white"
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#566459] mb-1">Opening Stock</label>
                <input
                  type="number"
                  min="1"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#566459] mb-1">Full Price (₹)</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={priceFull}
                  onChange={(e) => setPriceFull(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#566459] mb-1">Half Price (₹, optional)</label>
                <input
                  type="number"
                  min="1"
                  value={priceHalf}
                  onChange={(e) => setPriceHalf(e.target.value)}
                  placeholder="Optional"
                  className="w-full p-2.5 rounded-xl border border-[#dce2da] bg-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#566459]">Dish Photo (Upload or Pick)</label>
              <div className="flex items-center gap-3">
                <img src={image} alt="Preview" className="w-16 h-16 rounded-xl object-cover border border-[#dce2da] shrink-0" />
                <label className="flex-1 p-2.5 rounded-xl border border-dashed border-[#175540] bg-[#f7f8f4] text-xs font-bold text-[#175540] flex items-center justify-center gap-2 cursor-pointer hover:bg-[#edf4eb]">
                  <Upload className="w-4 h-4" />
                  <span>Upload Photo</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
              <div className="flex gap-1.5 pt-1">
                {SAMPLE_PHOTOS.map((src) => (
                  <button
                    type="button"
                    key={src}
                    onClick={() => setImage(src)}
                    className={`rounded-lg overflow-hidden border-2 cursor-pointer ${
                      image === src ? 'border-[#dd651f]' : 'border-transparent opacity-70'
                    }`}
                  >
                    <img src={src} alt="Sample" className="w-10 h-10 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl gc-btn-orange font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add Dish to Live Menu
            </button>
          </div>
        </form>

        <div className="lg:col-span-7 gc-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-[#183e31]">Edit Menu &amp; Prices Anytime</h3>
            <span className="text-xs font-bold text-[#66726b]">{menu.length} items live</span>
          </div>

          <div className="divide-y divide-[#e5e8e1] max-h-[450px] overflow-y-auto pr-1 text-sm">
            {menu.map((dish) => (
              <div key={dish.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img src={dish.image} alt={dish.name} className="w-11 h-11 rounded-lg object-cover border border-[#dce2da] shrink-0" />
                  <div className="min-w-0">
                    <p className="font-bold text-[#183e31] truncate">
                      {dish.isVeg ? '🟢' : '🔴'} {dish.name}
                    </p>
                    <p className="text-xs text-[#66726b]">
                      {dish.category} {dish.priceHalf ? `· Half ₹${dish.priceHalf}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-[#66726b] font-bold">₹</span>
                  <input
                    type="number"
                    value={dish.priceFull}
                    onChange={(e) => onUpdateDishPrice(dish.id, Number(e.target.value) || 0)}
                    className="w-20 p-1.5 rounded-lg border border-[#dce2da] text-sm font-bold text-right bg-white"
                  />
                  <button
                    onClick={() => onDeleteDish(dish.id)}
                    className="p-1.5 rounded-lg text-[#66726b] hover:text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Printable Table QR Cards */}
      <div className="gc-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-lg text-[#183e31] flex items-center gap-2">
              <QrCode className="w-5 h-5 text-[#175540]" />
              Printable Table QR Codes ({qrOrigin})
            </h3>
            <p className="text-xs text-[#66726b]">Each QR links directly to its table on {qrOrigin}.</p>
          </div>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-xl gc-btn-green text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" /> Print All QR Cards
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {TABLES.map((tbl) => {
            const tableUrl = `${qrOrigin}/table/${encodeURIComponent(tbl.id)}`;
            return (
              <div
                key={tbl.id}
                className="p-3 rounded-xl border border-[#dce2da] bg-[#f7f8f4] text-center space-y-2 flex flex-col items-center justify-between gc-card-hover"
              >
                <div className="w-full flex items-center justify-between px-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#124b39]">
                    <span className="w-4 h-4 rounded bg-[#124b39] text-[#ffdfb3] grid place-items-center">
                      <UtensilsCrossed className="w-2.5 h-2.5" />
                    </span>
                    DineStack
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-[#dd651f] text-white text-[10px] font-bold">
                    {tbl.id}
                  </span>
                </div>

                <div className="p-2 bg-white rounded-xl border border-[#dce2da]">
                  <QrCodeImage
                    value={tableUrl}
                    size={104}
                    alt={`${tbl.id} QR Code`}
                    showLogo={true}
                    tableLabel={tbl.id}
                  />
                </div>

                <p className="text-[10px] text-[#66726b] font-semibold">
                  {billConfig.restaurantName} · Scan to Order
                </p>

                <button
                  onClick={() => onTestTableQr(tbl.id)}
                  className="w-full py-1.5 rounded-lg bg-white border border-[#dce2da] text-[11px] font-bold text-[#175540] hover:border-[#175540] cursor-pointer inline-flex items-center justify-center gap-1"
                >
                  <Check className="w-3 h-3" /> Test This QR
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* All Direct Website Links */}
      <div className="gc-card p-5 space-y-3">
        <h3 className="font-bold text-lg text-[#183e31] flex items-center gap-2">
          <Link2 className="w-5 h-5 text-[#175540]" />
          All End-User &amp; Table Links
        </h3>

        <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
          {[
            { label: 'Home Page (Animated Overview)', path: '/' },
            { label: 'Plans & Pricing Page', path: '/pricing' },
            { label: 'Role Demo Portal', path: '/portal' },
            { label: 'Manager Counter (PIN: 1234)', path: '/manager' },
            { label: 'Kitchen Display KOT (PIN: 1111)', path: '/kitchen' },
            { label: 'Waiter Floor App (PIN: 2222)', path: '/waiter' },
            { label: 'Admin / Owner Panel (PIN: 9999)', path: '/admin' },
            ...TABLES.map((tbl) => ({
              label: `Customer QR — ${tbl.id}`,
              path: `/table/${encodeURIComponent(tbl.id)}`,
            })),
          ].map((item) => {
            const fullUrl = `${qrOrigin}${item.path}`;
            return (
              <div
                key={item.path}
                className="p-2.5 rounded-xl border border-[#dce2da] bg-[#f7f8f4] flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <p className="font-bold text-[#183e31]">{item.label}</p>
                  <p className="text-[11px] text-[#66726b] truncate">{fullUrl}</p>
                </div>
                <button
                  onClick={() => navigator.clipboard?.writeText(fullUrl)}
                  className="px-2.5 py-1.5 rounded-lg bg-white border border-[#dce2da] font-bold text-[#175540] inline-flex items-center gap-1 shrink-0 cursor-pointer hover:border-[#175540]"
                >
                  <Copy className="w-3 h-3" /> Copy
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
