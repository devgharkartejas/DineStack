import React, { useState } from 'react';
import {
  Receipt,
  UtensilsCrossed,
  ChefHat,
  Smartphone,
  Package,
  BarChart3,
  Search,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Banknote,
  QrCode,
  CreditCard,
  Clock,
  Users,
  RotateCcw,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  INITIAL_MENU,
  INITIAL_TABLES,
  INITIAL_KOTS,
  INITIAL_ONLINE_ORDERS,
  INITIAL_INVENTORY,
  INITIAL_BILLS,
} from '../data/demoData';
import ReceiptModal from './ReceiptModal';

export default function PosDemo({ theme, activeTab, setActiveTab }) {
  const [tables, setTables] = useState(INITIAL_TABLES);
  const [kots, setKots] = useState(INITIAL_KOTS);
  const [onlineOrders, setOnlineOrders] = useState(INITIAL_ONLINE_ORDERS);
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [bills, setBills] = useState(INITIAL_BILLS);

  // Billing state
  const [orderType, setOrderType] = useState('Dine-In');
  const [selectedTableId, setSelectedTableId] = useState('T2');
  const [parcelItems, setParcelItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [includeGst, setIncludeGst] = useState(true);
  const [discount, setDiscount] = useState(0);
  const [paymentMode, setPaymentMode] = useState('UPI / PhonePe');

  // UI feedback
  const [toast, setToast] = useState(null);
  const [activeReceipt, setActiveReceipt] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  // Current active cart items depending on Dine-In vs Parcel
  const currentTable = tables.find((t) => t.id === selectedTableId);
  const cartItems = orderType === 'Dine-In' ? currentTable?.items || [] : parcelItems;

  const updateCartItems = (newItems) => {
    if (orderType === 'Dine-In') {
      setTables((prev) =>
        prev.map((t) =>
          t.id === selectedTableId
            ? {
                ...t,
                items: newItems,
                status: newItems.length > 0 ? (t.status === 'bill-ready' ? 'bill-ready' : 'occupied') : 'free',
                guests: newItems.length > 0 ? t.guests || 2 : 0,
              }
            : t
        )
      );
    } else {
      setParcelItems(newItems);
    }
  };

  const addDish = (dish) => {
    const existing = cartItems.find((i) => i.id === dish.id);
    if (existing) {
      updateCartItems(cartItems.map((i) => (i.id === dish.id ? { ...i, qty: i.qty + 1 } : i)));
    } else {
      updateCartItems([...cartItems, { id: dish.id, name: dish.name, price: dish.price, qty: 1 }]);
    }
  };

  const changeQty = (id, delta) => {
    const updated = cartItems
      .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
      .filter((i) => i.qty > 0);
    updateCartItems(updated);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const gstAmount = includeGst ? Math.round(subtotal * 0.05) : 0;
  const finalTotal = Math.max(0, subtotal + gstAmount - discount);

  const handleSendToKitchen = () => {
    if (cartItems.length === 0) {
      showToast('Please tap at least one dish first!');
      return;
    }
    const newKot = {
      id: `KOT-${106 + kots.length}`,
      source: orderType === 'Dine-In' ? currentTable.name : `Parcel #${13 + bills.length}`,
      type: orderType,
      time: 'Just now',
      status: 'pending',
      items: cartItems.map((i) => ({ name: i.name, qty: i.qty })),
    };
    setKots((prev) => [newKot, ...prev]);
    showToast(`Sent ${newKot.id} to Kitchen (${newKot.source})!`);
  };

  const handleCollectPayment = () => {
    if (cartItems.length === 0) {
      showToast('Add dishes before making a bill!');
      return;
    }
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newBill = {
      id: `BILL-${1001 + bills.length}`,
      time: timeStr,
      source: orderType === 'Dine-In' ? currentTable.name : `Parcel #${13 + bills.length}`,
      type: orderType,
      paymentMode,
      subtotal,
      gst: gstAmount,
      discount,
      total: finalTotal,
      items: [...cartItems],
    };
    setBills((prev) => [newBill, ...prev]);

    // Free table or clear parcel
    if (orderType === 'Dine-In') {
      setTables((prev) =>
        prev.map((t) => (t.id === selectedTableId ? { ...t, items: [], status: 'free', guests: 0 } : t))
      );
    } else {
      setParcelItems([]);
    }
    setDiscount(0);
    setActiveReceipt(newBill);
    showToast(`Payment ₹${finalTotal} received via ${paymentMode}!`);
  };

  const handleResetDemo = () => {
    setTables(INITIAL_TABLES);
    setKots(INITIAL_KOTS);
    setOnlineOrders(INITIAL_ONLINE_ORDERS);
    setInventory(INITIAL_INVENTORY);
    setBills(INITIAL_BILLS);
    setParcelItems([]);
    setDiscount(0);
    showToast('Demo data reset to fresh sample state!');
  };

  // Filtered menu
  const filteredMenu = INITIAL_MENU.filter((item) => {
    const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  // Counts for tab badges
  const occupiedCount = tables.filter((t) => t.status !== 'free').length;
  const activeKotCount = kots.filter((k) => k.status !== 'served').length;
  const newOnlineCount = onlineOrders.filter((o) => o.status === 'new').length;
  const lowStockCount = inventory.filter((i) => i.qty <= i.minQty).length;

  // Report calculations
  const totalSales = bills.reduce((sum, b) => sum + b.total, 0);
  const cashSales = bills.filter((b) => b.paymentMode === 'Cash').reduce((s, b) => s + b.total, 0);
  const upiSales = bills.filter((b) => b.paymentMode.includes('UPI')).reduce((s, b) => s + b.total, 0);

  const tabs = [
    { id: 'billing', label: 'Billing', icon: Receipt },
    { id: 'tables', label: 'Tables', icon: UtensilsCrossed, badge: `${occupiedCount}/${tables.length}` },
    { id: 'kitchen', label: 'Kitchen (KOT)', icon: ChefHat, badge: activeKotCount },
    { id: 'online', label: 'Online Orders', icon: Smartphone, badge: newOnlineCount },
    { id: 'stock', label: 'Stock', icon: Package, badge: lowStockCount, alert: lowStockCount > 0 },
    { id: 'reports', label: 'Daily Report', icon: BarChart3 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 space-y-4">
      {/* Toast Notification */}
      {toast && (
        <div
          className="fixed bottom-5 right-5 z-50 px-5 py-3 rounded-xl text-white font-semibold shadow-xl flex items-center gap-2.5 animate-bounce"
          style={{ backgroundColor: theme.primary }}
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* Sub-Navigation Tabs + Reset */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                  isActive ? 'text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                }`}
                style={isActive ? { backgroundColor: theme.primary } : undefined}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge !== 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${
                      isActive
                        ? 'bg-white/25 text-white'
                        : tab.alert
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleResetDemo}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 cursor-pointer"
          title="Reset all demo data"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Demo
        </button>
      </div>

      {/* TAB 1: BILLING */}
      {activeTab === 'billing' && (
        <div className="grid lg:grid-cols-12 gap-4 items-start">
          {/* Left: Menu & Order Type */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4">
            {/* Order Type + Table Picker */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="flex gap-2">
                {['Dine-In', 'Parcel / Takeaway'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setOrderType(type)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition cursor-pointer ${
                      orderType === type
                        ? 'text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                    style={orderType === type ? { backgroundColor: theme.accent } : undefined}
                  >
                    {type === 'Dine-In' ? '🪑 Dine-In (Table)' : '🛍️ Parcel / Takeaway'}
                  </button>
                ))}
              </div>

              <div className="relative flex-1 min-w-[180px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dish (e.g. Paneer, Chai)..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            {/* Table Selector when Dine-In */}
            {orderType === 'Dine-In' && (
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Select Table:</p>
                <div className="flex flex-wrap gap-2">
                  {tables.map((t) => {
                    const selected = t.id === selectedTableId;
                    return (
                      <button
                        key={t.id}
                        onClick={() => setSelectedTableId(t.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                          selected
                            ? 'text-white border-transparent shadow-xs'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                        style={selected ? { backgroundColor: theme.primary } : undefined}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${
                            t.status === 'free'
                              ? 'bg-emerald-500'
                              : t.status === 'occupied'
                              ? 'bg-orange-500'
                              : 'bg-sky-500'
                          }`}
                        />
                        {t.name}
                        {t.items.length > 0 && <span className="opacity-80">({t.items.length})</span>}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Category Pills */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {MENU_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                      active ? 'text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                    style={active ? { backgroundColor: theme.primary } : undefined}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Dish Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-[500px] overflow-y-auto pr-1">
              {filteredMenu.map((dish) => {
                const inCart = cartItems.find((i) => i.id === dish.id);
                return (
                  <button
                    key={dish.id}
                    onClick={() => addDish(dish)}
                    className="text-left p-3.5 rounded-xl border-2 border-slate-100 bg-slate-50/70 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between gap-2 cursor-pointer relative"
                    style={inCart ? { borderColor: theme.primary, backgroundColor: '#fff' } : undefined}
                  >
                    {inCart && (
                      <span
                        className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-white text-xs font-extrabold flex items-center justify-center shadow"
                        style={{ backgroundColor: theme.accent }}
                      >
                        {inCart.qty}
                      </span>
                    )}
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`w-3.5 h-3.5 rounded-xs border flex items-center justify-center shrink-0 mt-0.5 ${
                          dish.isVeg ? 'border-emerald-600' : 'border-red-600'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            dish.isVeg ? 'bg-emerald-600' : 'bg-red-600'
                          }`}
                        />
                      </span>
                      {dish.popular && (
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800">
                          Popular
                        </span>
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-900 leading-snug">{dish.name}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{dish.category}</p>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="font-extrabold text-base text-slate-900">₹{dish.price}</span>
                      <span
                        className="text-xs font-bold px-2 py-1 rounded-lg"
                        style={{ backgroundColor: theme.primaryLight, color: theme.primaryText }}
                      >
                        + Add
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Current Bill / Cart */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden sticky top-20">
            <div
              className="px-5 py-3.5 text-white flex items-center justify-between"
              style={{ backgroundColor: theme.primary }}
            >
              <div>
                <p className="text-xs opacity-90 font-medium">CURRENT ORDER</p>
                <p className="font-extrabold text-lg">
                  {orderType === 'Dine-In' ? currentTable?.name : 'Parcel / Takeaway'}
                </p>
              </div>
              <span className="text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full">
                {cartItems.reduce((s, i) => s + i.qty, 0)} Items
              </span>
            </div>

            <div className="p-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="py-10 text-center text-slate-400 space-y-2">
                  <Receipt className="w-10 h-10 mx-auto opacity-40" />
                  <p className="font-semibold text-slate-600">No dishes added yet</p>
                  <p className="text-xs">Tap any dish on the left to start billing.</p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-sm text-slate-900 truncate">{item.name}</p>
                        <p className="text-xs text-slate-500">₹{item.price} each</p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => changeQty(item.id, -1)}
                          className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-bold text-sm">{item.qty}</span>
                        <button
                          onClick={() => changeQty(item.id, 1)}
                          className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right min-w-[54px]">
                        <p className="font-extrabold text-sm text-slate-900">₹{item.price * item.qty}</p>
                      </div>

                      <button
                        onClick={() => changeQty(item.id, -item.qty)}
                        className="text-slate-400 hover:text-red-500 p-1 cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* GST & Discount */}
              <div className="border-t border-slate-200 pt-3 space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <label className="inline-flex items-center gap-2 font-medium text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeGst}
                      onChange={(e) => setIncludeGst(e.target.checked)}
                      className="rounded w-4 h-4 accent-teal-600"
                    />
                    Include 5% GST
                  </label>
                  <span className="font-semibold text-slate-700">₹{gstAmount}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-slate-600 font-medium">Quick Discount:</span>
                  <div className="flex gap-1.5">
                    {[0, 20, 50].map((d) => (
                      <button
                        key={d}
                        onClick={() => setDiscount(d)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                          discount === d
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-600 border-slate-200'
                        }`}
                      >
                        {d === 0 ? 'None' : `-₹${d}`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <span className="font-extrabold text-lg text-slate-900">Grand Total</span>
                  <span className="font-extrabold text-2xl text-slate-900">₹{finalTotal}</span>
                </div>
              </div>

              {/* Payment Mode */}
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase mb-1.5">Payment Method:</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'UPI / PhonePe', icon: QrCode },
                    { label: 'Cash', icon: Banknote },
                    { label: 'Card', icon: CreditCard },
                  ].map((pm) => {
                    const Icon = pm.icon;
                    const active = paymentMode === pm.label;
                    return (
                      <button
                        key={pm.label}
                        onClick={() => setPaymentMode(pm.label)}
                        className={`p-2 rounded-xl border text-xs font-bold flex flex-col items-center gap-1 cursor-pointer transition ${
                          active ? 'text-white border-transparent' : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                        style={active ? { backgroundColor: theme.primary } : undefined}
                      >
                        <Icon className="w-4 h-4" />
                        {pm.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  onClick={handleSendToKitchen}
                  className="py-3 px-3 rounded-xl font-bold text-sm border-2 transition cursor-pointer flex items-center justify-center gap-1.5"
                  style={{ borderColor: theme.primary, color: theme.primaryText, backgroundColor: theme.primaryLight }}
                >
                  <ChefHat className="w-4 h-4" />
                  Send to Kitchen
                </button>
                <button
                  onClick={handleCollectPayment}
                  className="py-3 px-3 rounded-xl font-bold text-sm text-white shadow-md transition cursor-pointer flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Receipt className="w-4 h-4" />
                  Print Bill (₹{finalTotal})
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: TABLES */}
      {activeTab === 'tables' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">Restaurant Tables</h2>
              <p className="text-sm text-slate-600">Tap any table to add dishes or make its final bill.</p>
            </div>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Free
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 text-orange-700">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> Occupied (Eating)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-50 text-sky-700">
                <span className="w-2.5 h-2.5 rounded-full bg-sky-500" /> Bill Ready
              </span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tables.map((t) => {
              const total = t.items.reduce((s, i) => s + i.price * i.qty, 0);
              const statusColors =
                t.status === 'free'
                  ? { bg: 'bg-emerald-50/70', border: 'border-emerald-200', badge: 'bg-emerald-100 text-emerald-800', label: 'Free' }
                  : t.status === 'occupied'
                  ? { bg: 'bg-orange-50/70', border: 'border-orange-200', badge: 'bg-orange-100 text-orange-800', label: 'Occupied' }
                  : { bg: 'bg-sky-50/70', border: 'border-sky-200', badge: 'bg-sky-100 text-sky-800', label: 'Bill Ready' };

              return (
                <div
                  key={t.id}
                  className={`p-4 rounded-2xl border-2 ${statusColors.bg} ${statusColors.border} flex flex-col justify-between gap-4`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-extrabold text-lg text-slate-900">{t.name}</h3>
                      <p className="text-xs text-slate-600 flex items-center gap-1 mt-0.5">
                        <Users className="w-3.5 h-3.5" /> {t.seats} Seats
                      </p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${statusColors.badge}`}>
                      {statusColors.label}
                    </span>
                  </div>

                  {t.items.length > 0 ? (
                    <div className="bg-white/80 rounded-xl p-2.5 text-xs space-y-1">
                      <p className="font-bold text-slate-800">{t.items.length} items ordered</p>
                      <p className="font-extrabold text-base text-slate-900">Running Bill: ₹{total}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">Ready for new guests</p>
                  )}

                  <button
                    onClick={() => {
                      setOrderType('Dine-In');
                      setSelectedTableId(t.id);
                      setActiveTab('billing');
                    }}
                    className="w-full py-2.5 rounded-xl text-white font-bold text-xs cursor-pointer"
                    style={{ backgroundColor: t.status === 'free' ? theme.primary : theme.accent }}
                  >
                    {t.status === 'free' ? '+ Start Order' : 'Open Bill / Add Items'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: KITCHEN (KOT) */}
      {activeTab === 'kitchen' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Kitchen Order Screen (KOT)</h2>
            <p className="text-sm text-slate-600">
              Cooks see all new orders here. Tap the button on each slip as food is cooked and ready.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {kots.map((kot) => {
              const nextStatus =
                kot.status === 'pending'
                  ? { label: 'Start Cooking', next: 'cooking', color: theme.accent }
                  : kot.status === 'cooking'
                  ? { label: 'Mark Ready to Serve', next: 'ready', color: theme.primary }
                  : kot.status === 'ready'
                  ? { label: 'Mark Served (Clear)', next: 'served', color: '#475569' }
                  : null;

              if (kot.status === 'served') return null;

              return (
                <div
                  key={kot.id}
                  className="rounded-2xl border-2 border-slate-200 bg-slate-50 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="px-4 py-3 bg-white border-b border-slate-200 flex items-center justify-between">
                      <div>
                        <span className="font-extrabold text-slate-900">{kot.id}</span>
                        <span className="ml-2 text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                          {kot.source}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {kot.time}
                      </span>
                    </div>

                    <ul className="p-4 space-y-2">
                      {kot.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2.5 text-sm font-bold text-slate-800">
                          <span
                            className="px-2 py-0.5 rounded-lg text-white text-xs font-extrabold"
                            style={{ backgroundColor: theme.primary }}
                          >
                            {item.qty}x
                          </span>
                          <span>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {nextStatus && (
                    <div className="p-3 bg-white border-t border-slate-200">
                      <button
                        onClick={() => {
                          setKots((prev) =>
                            prev.map((k) => (k.id === kot.id ? { ...k, status: nextStatus.next } : k))
                          );
                          showToast(`${kot.id} updated to ${nextStatus.next.toUpperCase()}`);
                        }}
                        className="w-full py-2.5 rounded-xl text-white font-bold text-sm cursor-pointer"
                        style={{ backgroundColor: nextStatus.color }}
                      >
                        {nextStatus.label}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: ONLINE ORDERS */}
      {activeTab === 'online' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Swiggy &amp; Zomato Orders</h2>
            <p className="text-sm text-slate-600">
              Accept online delivery orders directly here — accepting automatically sends a slip to the Kitchen!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {onlineOrders.map((order) => (
              <div
                key={order.id}
                className="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-extrabold text-white ${
                        order.platform === 'Zomato' ? 'bg-red-500' : 'bg-orange-500'
                      }`}
                    >
                      {order.platform}
                    </span>
                    <span className="font-extrabold text-slate-900">{order.id}</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-500">{order.time}</span>
                </div>

                <div className="text-sm">
                  <p className="font-bold text-slate-800">Customer: {order.customer}</p>
                  <ul className="mt-2 space-y-1 text-slate-700">
                    {order.items.map((i, idx) => (
                      <li key={idx} className="flex justify-between">
                        <span>
                          {i.qty} x {i.name}
                        </span>
                        <span className="font-semibold">₹{i.price * i.qty}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between font-extrabold text-slate-900 border-t border-slate-200 mt-2 pt-2">
                    <span>Order Total (Prepaid)</span>
                    <span>₹{order.total}</span>
                  </div>
                </div>

                {order.status === 'new' ? (
                  <button
                    onClick={() => {
                      setOnlineOrders((prev) =>
                        prev.map((o) => (o.id === order.id ? { ...o, status: 'preparing' } : o))
                      );
                      setKots((prev) => [
                        {
                          id: `KOT-${106 + prev.length}`,
                          source: `${order.platform} (${order.id})`,
                          type: 'Online',
                          time: 'Just now',
                          status: 'pending',
                          items: order.items.map((i) => ({ name: i.name, qty: i.qty })),
                        },
                        ...prev,
                      ]);
                      showToast(`Accepted ${order.id} & sent to Kitchen!`);
                    }}
                    className="w-full py-2.5 rounded-xl text-white font-bold text-sm cursor-pointer"
                    style={{ backgroundColor: theme.primary }}
                  >
                    Accept Order &amp; Send to Kitchen
                  </button>
                ) : order.status === 'preparing' ? (
                  <button
                    onClick={() => {
                      setOnlineOrders((prev) =>
                        prev.map((o) => (o.id === order.id ? { ...o, status: 'dispatched' } : o))
                      );
                      showToast(`${order.id} handed over to delivery rider!`);
                    }}
                    className="w-full py-2.5 rounded-xl text-white font-bold text-sm cursor-pointer"
                    style={{ backgroundColor: theme.accent }}
                  >
                    Mark Handed Over to Rider
                  </button>
                ) : (
                  <div className="text-center py-2 rounded-xl bg-emerald-100 text-emerald-800 font-bold text-xs">
                    ✓ Dispatched
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: STOCK / INVENTORY */}
      {activeTab === 'stock' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Kitchen Stock &amp; Raw Materials</h2>
            <p className="text-sm text-slate-600">
              Keep track of daily items. Orange warning shows what you need to buy soon.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                  <th className="py-3 px-3">Item Name</th>
                  <th className="py-3 px-3">Current Stock</th>
                  <th className="py-3 px-3">Status</th>
                  <th className="py-3 px-3 text-right">Quick Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {inventory.map((item) => {
                  const isLow = item.qty <= item.minQty;
                  return (
                    <tr key={item.id} className="hover:bg-slate-50">
                      <td className="py-3 px-3 font-bold text-slate-900">{item.name}</td>
                      <td className="py-3 px-3 font-extrabold text-slate-800">
                        {item.qty} {item.unit}
                      </td>
                      <td className="py-3 px-3">
                        {isLow ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800">
                            <AlertTriangle className="w-3.5 h-3.5" /> Low Stock (Min {item.minQty})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                            ✓ Good
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="inline-flex gap-1.5">
                          <button
                            onClick={() =>
                              setInventory((prev) =>
                                prev.map((i) =>
                                  i.id === item.id ? { ...i, qty: Math.max(0, +(i.qty - 1).toFixed(1)) } : i
                                )
                              )
                            }
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold text-xs cursor-pointer"
                          >
                            -1 {item.unit}
                          </button>
                          <button
                            onClick={() =>
                              setInventory((prev) =>
                                prev.map((i) => (i.id === item.id ? { ...i, qty: +(i.qty + 5).toFixed(1) } : i))
                              )
                            }
                            className="px-2.5 py-1 rounded-lg text-white font-bold text-xs cursor-pointer"
                            style={{ backgroundColor: theme.primary }}
                          >
                            +5 {item.unit}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: DAILY REPORTS */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <p className="text-xs font-bold text-slate-500 uppercase">Today&apos;s Total Sales</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">₹{totalSales}</p>
              <p className="text-xs font-semibold mt-1" style={{ color: theme.primary }}>
                From {bills.length} completed bills
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <p className="text-xs font-bold text-slate-500 uppercase">UPI / PhonePe</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">₹{upiSales}</p>
              <p className="text-xs text-slate-500 mt-1">Direct to Bank Account</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <p className="text-xs font-bold text-slate-500 uppercase">Cash in Drawer</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">₹{cashSales}</p>
              <p className="text-xs text-slate-500 mt-1">Cash counter collection</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <p className="text-xs font-bold text-slate-500 uppercase">Average Bill</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-1">
                ₹{bills.length ? Math.round(totalSales / bills.length) : 0}
              </p>
              <p className="text-xs text-slate-500 mt-1">Per customer order</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
            <h3 className="text-lg font-extrabold text-slate-900 mb-3">Today&apos;s Completed Bills</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase">
                    <th className="py-2.5 px-3">Bill No</th>
                    <th className="py-2.5 px-3">Time</th>
                    <th className="py-2.5 px-3">Order</th>
                    <th className="py-2.5 px-3">Payment</th>
                    <th className="py-2.5 px-3 text-right">Amount</th>
                    <th className="py-2.5 px-3 text-right">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {bills.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-bold text-slate-900">{b.id}</td>
                      <td className="py-2.5 px-3 text-slate-600">{b.time}</td>
                      <td className="py-2.5 px-3 font-medium text-slate-800">{b.source}</td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                          {b.paymentMode}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-extrabold text-slate-900">₹{b.total}</td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => setActiveReceipt(b)}
                          className="text-xs font-bold underline cursor-pointer"
                          style={{ color: theme.primary }}
                        >
                          View Bill
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      <ReceiptModal bill={activeReceipt} theme={theme} onClose={() => setActiveReceipt(null)} />
    </div>
  );
}
