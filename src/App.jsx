import React, { useState } from 'react';
import {
  QrCode,
  Store,
  ChefHat,
  BarChart3,
  UtensilsCrossed,
  Sparkles,
  CheckCircle2,
  Settings,
} from 'lucide-react';
import { INITIAL_MENU, INITIAL_BILLS, INITIAL_LOGS, RESTAURANT_CONFIG } from './data/posData';
import { nowTime, formatBillTitle } from './utils/billUtils';
import CustomerQrView from './components/CustomerQrView';
import ManagerCounterView from './components/ManagerCounterView';
import KitchenView from './components/KitchenView';
import ReportsLogsView from './components/ReportsLogsView';
import OwnerSetupView from './components/OwnerSetupView';

export default function App() {
  const urlTable = new URLSearchParams(window.location.search).get('table');
  const [roleTab, setRoleTab] = useState('customer'); // Start on Customer QR
  const [menu, setMenu] = useState(INITIAL_MENU);
  const [bills, setBills] = useState(INITIAL_BILLS);
  const [logs, setLogs] = useState(INITIAL_LOGS);

  const [selectedTable, setSelectedTable] = useState(urlTable || 'Table 4');
  const [activeCustomerBillId, setActiveCustomerBillId] = useState(urlTable ? null : 12);
  const [selectedManagerBillId, setSelectedManagerBillId] = useState(12);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const addLog = (user, action) => {
    setLogs((prev) => [{ id: `l-${Date.now()}`, time: nowTime(), user, action }, ...prev]);
  };

  // Customer QR places or appends to an order
  const handlePlaceQrOrder = ({ existingBillId, table, nickname, items }) => {
    if (existingBillId) {
      setBills((prev) =>
        prev.map((b) => {
          if (b.id !== existingBillId) return b;
          const nextStatus = b.status === 'Served' || b.status === 'Ready' ? 'Accepted' : b.status;
          return { ...b, status: nextStatus, items: [...b.items, ...items] };
        })
      );
      addLog('Customer', `Added ${items.length} extra item(s) to ${table} – ${nickname} #${existingBillId}`);
      showToast(`Extra items added to ${table} – ${nickname} #${existingBillId}!`);
    } else {
      const nextId = Math.max(0, ...bills.map((b) => b.id)) + 1;
      const newBill = {
        id: nextId,
        table,
        nickname,
        type: 'Dine-In',
        source: 'QR',
        status: 'Placed',
        etaMinutes: 15,
        createdAt: nowTime(),
        gstEnabled: true,
        discount: 0,
        payments: [],
        items,
      };
      setBills((prev) => [newBill, ...prev]);
      setActiveCustomerBillId(nextId);
      setSelectedManagerBillId(nextId);
      addLog('Customer', `Placed new QR order ${formatBillTitle(newBill)}`);
      showToast(`Order Placed! Manager alerted for ${formatBillTitle(newBill)}.`);
    }
  };

  const handleCancelCustomerBill = (billId) => {
    const target = bills.find((b) => b.id === billId);
    if (!target) return;
    if (target.status !== 'Placed' && target.status !== 'Accepted') {
      showToast('Kitchen already started cooking — please ask staff to cancel.');
      return;
    }
    setBills((prev) =>
      prev.map((b) => (b.id === billId ? { ...b, status: 'Cancelled', closeReason: 'Cancelled by customer before cooking' } : b))
    );
    addLog('Customer', `Cancelled ${formatBillTitle(target)} before cooking started`);
    showToast(`Order #${billId} cancelled.`);
  };

  const handleAcceptOrder = (billId) => {
    const target = bills.find((b) => b.id === billId);
    setBills((prev) => prev.map((b) => (b.id === billId ? { ...b, status: 'Accepted' } : b)));
    setSelectedManagerBillId(billId);
    addLog('Manager', `Accepted ${formatBillTitle(target)} and sent to Kitchen`);
    showToast(`Accepted #${billId} — sent to Kitchen!`);
  };

  const handleRejectOrder = (billId) => {
    const target = bills.find((b) => b.id === billId);
    setBills((prev) =>
      prev.map((b) => (b.id === billId ? { ...b, status: 'Rejected', closeReason: 'Rejected (fake/outside order)' } : b))
    );
    addLog('Manager', `Rejected ${formatBillTitle(target)} as fake/outside order`);
    showToast(`Rejected fake order #${billId}.`);
  };

  const handleAddManualItem = (billId, dish, size, price) => {
    setBills((prev) =>
      prev.map((b) => {
        if (b.id !== billId) return b;
        const existing = b.items.find((i) => i.menuId === dish.id && i.size === size);
        if (existing) {
          return {
            ...b,
            items: b.items.map((i) => (i.uid === existing.uid ? { ...i, qty: i.qty + 1 } : i)),
          };
        }
        return {
          ...b,
          items: [
            ...b.items,
            {
              uid: `m-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
              menuId: dish.id,
              name: dish.name,
              size,
              price,
              qty: 1,
              note: '',
            },
          ],
        };
      })
    );
  };

  const handleUpdateItemQty = (billId, uid, delta) => {
    setBills((prev) =>
      prev.map((b) => {
        if (b.id !== billId) return b;
        const updated = b.items
          .map((i) => (i.uid === uid ? { ...i, qty: i.qty + delta } : i))
          .filter((i) => i.qty > 0);
        return { ...b, items: updated };
      })
    );
  };

  const handleCreateManualBill = (table, nickname) => {
    const nextId = Math.max(0, ...bills.map((b) => b.id)) + 1;
    const newBill = {
      id: nextId,
      table,
      nickname,
      type: table === 'Takeaway' ? 'Takeaway' : 'Dine-In',
      source: 'Manager',
      status: 'Accepted',
      etaMinutes: 15,
      createdAt: nowTime(),
      gstEnabled: true,
      discount: 0,
      payments: [],
      items: [],
    };
    setBills((prev) => [newBill, ...prev]);
    setSelectedManagerBillId(nextId);
    addLog('Manager', `Created manual bill ${formatBillTitle(newBill)}`);
    showToast(`Created ${formatBillTitle(newBill)}.`);
  };

  const handleMarkServed = (billId) => {
    const target = bills.find((b) => b.id === billId);
    if (!target) return;
    // Deduct stock when order is served (from Medium restaurant spec)
    setMenu((prevMenu) =>
      prevMenu.map((dish) => {
        const orderedQty = target.items
          .filter((i) => i.menuId === dish.id)
          .reduce((s, i) => s + i.qty, 0);
        return orderedQty > 0 ? { ...dish, stock: Math.max(0, dish.stock - orderedQty) } : dish;
      })
    );
    setBills((prev) => prev.map((b) => (b.id === billId ? { ...b, status: 'Served' } : b)));
    addLog('Kitchen', `Marked ${formatBillTitle(target)} as Served (stock updated)`);
    showToast(`Served ${formatBillTitle(target)} — stock updated!`);
  };

  const handleRecordPayment = (billId, amount, mode) => {
    setBills((prev) =>
      prev.map((b) => {
        if (b.id !== billId) return b;
        const payments = [...(b.payments || []), { mode, amount, time: nowTime() }];
        const subtotal = b.items.reduce((s, i) => s + i.price * i.qty, 0);
        const gst = b.gstEnabled ? Math.round(subtotal * 0.05) : 0;
        const total = Math.max(0, subtotal + gst - (b.discount || 0));
        const paid = payments.reduce((s, p) => s + p.amount, 0);
        const isFullyPaid = paid >= total;
        return {
          ...b,
          payments,
          status: isFullyPaid ? 'Paid' : b.status,
          closedAt: isFullyPaid ? nowTime() : undefined,
        };
      })
    );
    addLog('Manager', `Recorded ₹${amount} (${mode}) on Bill #${billId}`);
    showToast(`Recorded ₹${amount} (${mode}) on Bill #${billId}`);
  };

  const handleMergeBills = (targetId, sourceId) => {
    const source = bills.find((b) => b.id === sourceId);
    if (!source) return;
    setBills((prev) =>
      prev
        .map((b) => {
          if (b.id === targetId) {
            return {
              ...b,
              items: [...b.items, ...source.items],
              payments: [...(b.payments || []), ...(source.payments || [])],
            };
          }
          if (b.id === sourceId) {
            return { ...b, status: 'Cancelled', closeReason: `Merged into Bill #${targetId}` };
          }
          return b;
        })
    );
    addLog('Manager', `Merged Bill #${sourceId} into Bill #${targetId}`);
    showToast(`Merged #${sourceId} into #${targetId}!`);
  };

  const handleCloseBillWithReason = (billId, status, reason) => {
    const target = bills.find((b) => b.id === billId);
    setBills((prev) => prev.map((b) => (b.id === billId ? { ...b, status, closeReason: reason } : b)));
    addLog('Manager', `Marked ${formatBillTitle(target)} as ${status} (${reason})`);
    showToast(`Bill #${billId} marked ${status}.`);
  };

  const handleReopenPaidBill = (billId, reason) => {
    const target = bills.find((b) => b.id === billId);
    setBills((prev) => prev.map((b) => (b.id === billId ? { ...b, status: 'Served', payments: [], closeReason: `Reopened: ${reason}` } : b)));
    addLog('Manager', `Reopened Paid Bill #${billId} (${reason})`);
    showToast(`Bill #${billId} reopened for correction.`);
  };

  // Quick Scenario Simulator Buttons (for demonstrating every situation from POS (1).pdf)
  const runScenario = (type) => {
    if (type === 'qr') {
      setSelectedTable('Table 4');
      setRoleTab('customer');
      showToast('Opened Customer QR view for Table 4');
    } else if (type === 'fake') {
      const nextId = Math.max(0, ...bills.map((b) => b.id)) + 1;
      const fakeOrder = {
        id: nextId,
        table: 'Table 6',
        nickname: 'Unknown',
        type: 'Dine-In',
        source: 'QR',
        status: 'Placed',
        etaMinutes: 15,
        createdAt: nowTime(),
        gstEnabled: true,
        discount: 0,
        payments: [],
        items: [{ uid: `f-${Date.now()}`, menuId: 'm3', name: 'Special Village Thali', size: 'Full', price: 190, qty: 3, note: '' }],
      };
      setBills((prev) => [fakeOrder, ...prev]);
      setRoleTab('manager');
      showToast('Simulated fake QR order on empty Table 6 — click Reject Fake!');
    } else if (type === 'shared') {
      setSelectedTable('Table 4');
      setSelectedManagerBillId(12);
      setRoleTab('manager');
      showToast('Table 4 has 2 separate bills (#12 Rahul & #13 Amit) — try Merge or Split!');
    } else if (type === 'soldout') {
      setMenu((prev) => prev.map((m) => (m.id === 'm1' ? { ...m, stock: 0 } : m)));
      setRoleTab('customer');
      showToast('Paneer Butter Masala ran out (stock = 0) — disabled on Customer QR & Counter!');
    } else if (type === 'reports') {
      setRoleTab('reports');
      showToast('Check Day Closing, Unpaid/Cancelled records & Reopen Paid Bill here.');
    }
  };

  const placedCount = bills.filter((b) => b.status === 'Placed').length;
  const kitchenCount = bills.filter((b) => ['Accepted', 'Preparing', 'Ready'].includes(b.status)).length;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Deep Forest Green Header matching GaonCounter */}
      <header className="bg-[#124b39] text-white min-h-[76px] px-4 sm:px-8 flex flex-wrap items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center shrink-0">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold tracking-tight leading-none">
              Gaon<span className="text-[#ffc188]">Counter</span>
            </div>
            <div className="text-[11px] tracking-wider text-[#dce8dd] mt-1">
              QR + Restaurant POS · {RESTAURANT_CONFIG.planInfo}
            </div>
          </div>
        </div>

        {/* Role Switcher */}
        <nav className="flex flex-wrap gap-1.5">
          {[
            { id: 'customer', label: 'Customer QR', icon: QrCode },
            { id: 'manager', label: 'Manager Counter', icon: Store, badge: placedCount },
            { id: 'kitchen', label: 'Kitchen (KOT)', icon: ChefHat, badge: kitchenCount },
            { id: 'reports', label: 'Reports & Logs', icon: BarChart3 },
            { id: 'owner', label: 'Owner Setup', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = roleTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setRoleTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                  active ? 'bg-white text-[#175540]' : 'text-[#e6f0e7] hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full text-[11px] font-bold bg-[#dd651f] text-white">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden xl:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#32634e] text-[#f1f8db] text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-[#bdde7f]" />
          Interactive Demo
        </div>
      </header>

      {/* Quick Situation Simulator Bar */}
      <div className="bg-[#edf4eb] border-b border-[#d9e3d7] px-4 sm:px-8 py-2.5">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold text-[#183e31] inline-flex items-center gap-1 mr-1">
            <Sparkles className="w-3.5 h-3.5 text-[#dd651f]" /> Try Situations:
          </span>
          {[
            { id: 'qr', label: '📱 Customer Scans QR' },
            { id: 'shared', label: '👥 Shared Table / Split & Merge' },
            { id: 'fake', label: '🚫 Fake Outside Order' },
            { id: 'soldout', label: '⚠️ Dish Runs Out (0 Stock)' },
            { id: 'reports', label: '↩️ Day Closing & Reopen Paid' },
          ].map((s) => (
            <button
              key={s.id}
              onClick={() => runScenario(s.id)}
              className="px-2.5 py-1 rounded-lg bg-white border border-[#dce2da] text-[#183e31] font-semibold hover:border-[#175540] cursor-pointer"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Workspace */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-8 py-6">
        {roleTab === 'customer' && (
          <CustomerQrView
            menu={menu}
            bills={bills}
            selectedTable={selectedTable}
            setSelectedTable={setSelectedTable}
            activeCustomerBillId={activeCustomerBillId}
            setActiveCustomerBillId={setActiveCustomerBillId}
            onPlaceQrOrder={handlePlaceQrOrder}
            onCancelCustomerBill={handleCancelCustomerBill}
            onCallWaiter={(table) => {
              addLog('Customer', `Called waiter from ${table}`);
              showToast(`Waiter alerted for ${table}!`);
            }}
          />
        )}

        {roleTab === 'manager' && (
          <ManagerCounterView
            menu={menu}
            bills={bills}
            selectedBillId={selectedManagerBillId}
            setSelectedBillId={setSelectedManagerBillId}
            onAcceptOrder={handleAcceptOrder}
            onRejectOrder={handleRejectOrder}
            onAddManualItem={handleAddManualItem}
            onUpdateItemQty={handleUpdateItemQty}
            onCreateManualBill={handleCreateManualBill}
            onToggleGst={(id) =>
              setBills((prev) => prev.map((b) => (b.id === id ? { ...b, gstEnabled: !b.gstEnabled } : b)))
            }
            onApplyDiscount={(id, amt, reason) => {
              setBills((prev) => prev.map((b) => (b.id === id ? { ...b, discount: amt } : b)));
              addLog('Manager', `Applied ₹${amt} discount on Bill #${id} (${reason})`);
              showToast(`Applied ₹${amt} discount.`);
            }}
            onChangeTable={(id, newTable) => {
              setBills((prev) => prev.map((b) => (b.id === id ? { ...b, table: newTable } : b)));
              addLog('Manager', `Moved Bill #${id} to ${newTable}`);
              showToast(`Moved Bill #${id} to ${newTable}.`);
            }}
            onRecordPayment={handleRecordPayment}
            onMergeBills={handleMergeBills}
            onCloseBillWithReason={handleCloseBillWithReason}
            onMarkServed={handleMarkServed}
          />
        )}

        {roleTab === 'kitchen' && (
          <KitchenView
            bills={bills}
            menu={menu}
            onStartCooking={(id) => {
              setBills((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'Preparing' } : b)));
              addLog('Kitchen', `Started cooking Bill #${id}`);
              showToast(`Bill #${id} is now Preparing.`);
            }}
            onSetEta={(id, mins) => {
              setBills((prev) => prev.map((b) => (b.id === id ? { ...b, etaMinutes: mins } : b)));
              showToast(`Wait time set to ${mins} mins for #${id}.`);
            }}
            onMarkReady={(id) => {
              setBills((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'Ready' } : b)));
              addLog('Kitchen', `Marked Bill #${id} as Ready`);
              showToast(`Bill #${id} is Ready to serve!`);
            }}
            onMarkServed={handleMarkServed}
            onToggleStockOut={(menuId) => {
              setMenu((prev) =>
                prev.map((m) => (m.id === menuId ? { ...m, stock: m.stock > 0 ? 0 : 12 } : m))
              );
              showToast('Updated dish stock status!');
            }}
          />
        )}

        {roleTab === 'reports' && (
          <ReportsLogsView
            bills={bills}
            menu={menu}
            logs={logs}
            onReopenPaidBill={handleReopenPaidBill}
            onRestockItem={(id, qty) => {
              setMenu((prev) => prev.map((m) => (m.id === id ? { ...m, stock: m.stock + qty } : m)));
              showToast(`Restocked +${qty} plates!`);
            }}
            onOpenManagerBill={(billId) => {
              setSelectedManagerBillId(billId);
              setRoleTab('manager');
            }}
          />
        )}

        {roleTab === 'owner' && (
          <OwnerSetupView
            menu={menu}
            onAddDish={({ name, category, priceFull, priceHalf, stock, image }) => {
              const newDish = {
                id: `m-${Date.now()}`,
                name,
                category,
                image,
                isVeg: true,
                priceFull,
                priceHalf,
                stock,
                minStock: 4,
              };
              setMenu((prev) => [newDish, ...prev]);
              addLog('Admin', `Added new dish "${name}" (₹${priceFull}) to live menu`);
              showToast(`Added "${name}" to Customer QR & Manager Menu!`);
            }}
            onUpdateDishPrice={(dishId, newPrice) => {
              setMenu((prev) => prev.map((m) => (m.id === dishId ? { ...m, priceFull: newPrice } : m)));
            }}
            onDeleteDish={(dishId) => {
              setMenu((prev) => prev.filter((m) => m.id !== dishId));
              showToast('Removed dish from menu.');
            }}
            onTestTableQr={(tableId) => {
              setSelectedTable(tableId);
              setActiveCustomerBillId(null);
              setRoleTab('customer');
              showToast(`Opened Customer QR for ${tableId}!`);
            }}
          />
        )}
      </main>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-[#173f30] text-white px-5 py-2.5 rounded-xl shadow-xl text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#bdde7f]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
