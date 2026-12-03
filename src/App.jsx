import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  LogOut,
  UtensilsCrossed,
  Volume2,
  BarChart3,
  Settings,
  TrendingUp,
} from 'lucide-react';
import { INITIAL_BILL_CONFIG } from './data/posData';
import { formatBillTitle, nowTime } from './utils/billUtils';
import { navigate, useSpaPath } from './utils/router';
import { playAlertBeep } from './utils/soundAlert';
import { usePosStore } from './store/usePosStore';

import HomePage from './components/HomePage';
import PricingPage from './components/PricingPage';
import PortalView from './components/PortalView';
import StaffLoginGate from './components/StaffLoginGate';
import CustomerQrView from './components/CustomerQrView';
import ManagerCounterView from './components/ManagerCounterView';
import KitchenView from './components/KitchenView';
import WaiterView from './components/WaiterView';
import ReportsLogsView from './components/ReportsLogsView';
import AdminAnalyticsView from './components/AdminAnalyticsView';
import OwnerSetupView from './components/OwnerSetupView';
import SiteFooter from './components/SiteFooter';
import LegalView from './components/LegalView';

function RoleShell({ title, subtitle, onLogout, rightExtra, children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8f4]">
      <header className="bg-[#124b39] text-white min-h-[70px] px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="w-10 h-10 rounded-xl bg-[#ffdfb3] text-[#184f38] grid place-items-center shrink-0 cursor-pointer"
            title="Go to Home Page"
          >
            <UtensilsCrossed className="w-5 h-5" />
          </button>
          <div>
            <div className="text-lg font-bold tracking-tight leading-none">
              Dine<span className="text-[#ffc188]">Stack</span> · {title}
            </div>
            <div className="text-[11px] text-[#dce8dd] mt-1">{subtitle}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {rightExtra}
          <button
            onClick={() => navigate('/portal')}
            className="px-3 py-1.5 rounded-lg bg-[#32634e] text-[#f1f8db] text-xs font-bold inline-flex items-center gap-1.5 hover:brightness-110 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Role Portal
          </button>
          {onLogout && (
            <button
              onClick={onLogout}
              className="px-3 py-1.5 rounded-lg bg-white/10 text-white text-xs font-bold inline-flex items-center gap-1 hover:bg-white/20 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-3 sm:px-8 py-5 sm:py-6 gc-animate-in">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  const path = useSpaPath();
  const {
    state,
    commit,
    resetDemoData,
    placeQrOrder,
    callWaiter,
    resolveWaiterCall,
    updateBillStatus,
  } = usePosStore();

  const { menu, bills, logs, waiterCalls = [], billConfig = INITIAL_BILL_CONFIG } = state;

  const isTableRoute = path === '/table' || path.startsWith('/table/') || path === '/customer';
  const urlTableFromPath = path.startsWith('/table/')
    ? decodeURIComponent(path.replace('/table/', '')) || null
    : new URLSearchParams(window.location.search).get('table');

  const [selectedTable, setSelectedTable] = useState(urlTableFromPath || 'Table 4');
  const [activeCustomerBillId, setActiveCustomerBillId] = useState(() => {
    try {
      const saved = localStorage.getItem('ds_customer_bill_id');
      return saved ? Number(saved) : 12;
    } catch {
      return 12;
    }
  });
  const [selectedManagerBillId, setSelectedManagerBillId] = useState(12);
  const [adminSubTab, setAdminSubTab] = useState('analytics'); // 'analytics' | 'operations' | 'setup'
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (urlTableFromPath) setSelectedTable(urlTableFromPath);
  }, [urlTableFromPath]);

  useEffect(() => {
    try {
      if (activeCustomerBillId) {
        localStorage.setItem('ds_customer_bill_id', String(activeCustomerBillId));
      } else {
        localStorage.removeItem('ds_customer_bill_id');
      }
    } catch {
      // Ignore
    }
  }, [activeCustomerBillId]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const prevPlacedRef = useRef(bills.filter((b) => b.status === 'Placed').length);
  const prevAcceptedRef = useRef(bills.filter((b) => b.status === 'Accepted').length);
  useEffect(() => {
    const placedNow = bills.filter((b) => b.status === 'Placed').length;
    const acceptedNow = bills.filter((b) => b.status === 'Accepted').length;
    if (path === '/manager' && placedNow > prevPlacedRef.current) playAlertBeep('order');
    if (path === '/kitchen' && acceptedNow > prevAcceptedRef.current) playAlertBeep('kitchen');
    prevPlacedRef.current = placedNow;
    prevAcceptedRef.current = acceptedNow;
  }, [bills, path]);

  const handleSimulateScenario = (type) => {
    if (type === 'fake') {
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
        items: [
          {
            uid: `f-${Date.now()}`,
            menuId: 'm3',
            name: 'Special Village Thali',
            size: 'Full',
            price: 190,
            qty: 3,
            note: '',
          },
        ],
      };
      commit((prev) => ({
        ...prev,
        bills: [fakeOrder, ...prev.bills],
        logs: [
          {
            id: `l-${Date.now()}`,
            time: nowTime(),
            user: 'System',
            severity: 'warning',
            action: `Simulated unverified QR order #${nextId} on empty Table 6`,
          },
          ...prev.logs,
        ],
      }));
      navigate('/manager');
      showToast('Unverified QR order placed on Table 6 — reject it in Manager Counter!');
    } else if (type === 'soldout') {
      commit((prev) => ({
        ...prev,
        menu: prev.menu.map((m) => (m.id === 'm1' ? { ...m, stock: 0 } : m)),
      }));
      navigate('/table/Table%204');
      showToast('Paneer Butter Masala stock set to 0 — disabled on Customer QR!');
    } else if (type === 'shared') {
      setSelectedManagerBillId(12);
      navigate('/manager');
      showToast('Table 4 has 2 separate bills (#12 Rahul & #13 Amit) — try Split or Merge!');
    }
  };

  let content = null;

  if (isTableRoute) {
    content = (
      <RoleShell
        title={`Customer QR (${selectedTable})`}
        subtitle={`${billConfig.restaurantName} · No login required`}
      >
        <CustomerQrView
          menu={menu}
          bills={bills}
          billConfig={billConfig}
          selectedTable={selectedTable}
          setSelectedTable={setSelectedTable}
          activeCustomerBillId={activeCustomerBillId}
          setActiveCustomerBillId={setActiveCustomerBillId}
          onPlaceQrOrder={(payload) => {
            const id = placeQrOrder(payload);
            setActiveCustomerBillId(id);
            showToast(`Order placed! Live bill #${id}`);
          }}
          onCancelCustomerBill={(billId) => {
            const target = bills.find((b) => b.id === billId);
            if (!target || (target.status !== 'Placed' && target.status !== 'Accepted')) {
              showToast('Kitchen already started cooking — ask staff to cancel.');
              return;
            }
            updateBillStatus(
              billId,
              'Cancelled',
              'Customer',
              `Cancelled ${formatBillTitle(target)} before cooking`,
              { closeReason: 'Cancelled by customer before cooking' },
              'warning'
            );
            showToast(`Order #${billId} cancelled.`);
          }}
          onCallWaiter={(table) => {
            callWaiter(table);
            showToast(`Waiter alerted for ${table}!`);
          }}
        />
      </RoleShell>
    );
  } else if (path === '/manager') {
    content = (
      <StaffLoginGate roleName="Manager" expectedPin="1234">
        {({ onLogout }) => (
          <RoleShell
            title="Manager Counter"
            subtitle="Accept QR orders, manual bills, split/merge, Cash & UPI, Fraud Guard"
            onLogout={onLogout}
            rightExtra={
              <button
                onClick={() => playAlertBeep('order')}
                className="px-2.5 py-1.5 rounded-lg bg-white/10 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Sound On
              </button>
            }
          >
            <ManagerCounterView
              menu={menu}
              bills={bills}
              logs={logs}
              billConfig={billConfig}
              selectedBillId={selectedManagerBillId}
              setSelectedBillId={setSelectedManagerBillId}
              onAcceptOrder={(id) => {
                updateBillStatus(id, 'Accepted', 'Manager', `Accepted Bill #${id} -> sent to Kitchen`);
                setSelectedManagerBillId(id);
                showToast(`Accepted #${id} — sent to Kitchen!`);
              }}
              onRejectOrder={(id) => {
                updateBillStatus(
                  id,
                  'Rejected',
                  'Manager',
                  `Rejected Bill #${id} as fake outside order`,
                  { closeReason: 'Rejected (fake/outside order)' },
                  'warning'
                );
                showToast(`Rejected fake order #${id}.`);
              }}
              onAddManualItem={(billId, dish, size, price) => {
                commit((prev) => ({
                  ...prev,
                  bills: prev.bills.map((b) => {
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
                  }),
                }));
              }}
              onUpdateItemQty={(billId, uid, delta) => {
                commit((prev) => ({
                  ...prev,
                  bills: prev.bills.map((b) =>
                    b.id === billId
                      ? {
                          ...b,
                          items: b.items
                            .map((i) => (i.uid === uid ? { ...i, qty: i.qty + delta } : i))
                            .filter((i) => i.qty > 0),
                        }
                      : b
                  ),
                }));
              }}
              onCreateManualBill={(table, nickname) => {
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
                commit((prev) => ({
                  ...prev,
                  bills: [newBill, ...prev.bills],
                  logs: [
                    {
                      id: `l-${Date.now()}`,
                      time: nowTime(),
                      user: 'Manager',
                      severity: 'normal',
                      action: `Created manual bill ${formatBillTitle(newBill)}`,
                    },
                    ...prev.logs,
                  ],
                }));
                setSelectedManagerBillId(nextId);
                showToast(`Created ${formatBillTitle(newBill)}.`);
              }}
              onToggleGst={(id) =>
                commit((prev) => ({
                  ...prev,
                  bills: prev.bills.map((b) => (b.id === id ? { ...b, gstEnabled: !b.gstEnabled } : b)),
                }))
              }
              onApplyDiscount={(id, amt, reason) => {
                commit((prev) => ({
                  ...prev,
                  bills: prev.bills.map((b) => (b.id === id ? { ...b, discount: amt } : b)),
                  logs: [
                    {
                      id: `l-${Date.now()}`,
                      time: nowTime(),
                      user: 'Manager',
                      severity: 'warning',
                      action: `Applied ₹${amt} discount on Bill #${id} (${reason})`,
                    },
                    ...prev.logs,
                  ],
                }));
                showToast(`Applied ₹${amt} discount.`);
              }}
              onChangeTable={(id, newTable) => {
                commit((prev) => ({
                  ...prev,
                  bills: prev.bills.map((b) => (b.id === id ? { ...b, table: newTable } : b)),
                  logs: [
                    {
                      id: `l-${Date.now()}`,
                      time: nowTime(),
                      user: 'Manager',
                      severity: 'normal',
                      action: `Moved Bill #${id} to ${newTable}`,
                    },
                    ...prev.logs,
                  ],
                }));
                showToast(`Moved Bill #${id} to ${newTable}.`);
              }}
              onRecordPayment={(billId, amount, mode) => {
                commit((prev) => ({
                  ...prev,
                  bills: prev.bills.map((b) => {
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
                  }),
                  logs: [
                    {
                      id: `l-${Date.now()}`,
                      time: nowTime(),
                      user: 'Manager',
                      severity: 'normal',
                      action: `Recorded ₹${amount} (${mode}) on Bill #${billId}`,
                    },
                    ...prev.logs,
                  ],
                }));
                showToast(`Recorded ₹${amount} (${mode}) on Bill #${billId}`);
              }}
              onMergeBills={(targetId, sourceId) => {
                const source = bills.find((b) => b.id === sourceId);
                if (!source) return;
                commit((prev) => ({
                  ...prev,
                  bills: prev.bills.map((b) => {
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
                  }),
                  logs: [
                    {
                      id: `l-${Date.now()}`,
                      time: nowTime(),
                      user: 'Manager',
                      severity: 'normal',
                      action: `Merged Bill #${sourceId} into Bill #${targetId}`,
                    },
                    ...prev.logs,
                  ],
                }));
                showToast(`Merged #${sourceId} into #${targetId}!`);
              }}
              onCloseBillWithReason={(billId, status, reason) => {
                updateBillStatus(
                  billId,
                  status,
                  'Manager',
                  `Marked Bill #${billId} as ${status} (${reason})`,
                  { closeReason: reason },
                  'alert'
                );
                showToast(`Bill #${billId} marked ${status}.`);
              }}
              onMarkServed={(id) => {
                updateBillStatus(id, 'Served', 'Manager', `Marked Bill #${id} as Served (stock updated)`);
                showToast(`Bill #${id} served!`);
              }}
            />
          </RoleShell>
        )}
      </StaffLoginGate>
    );
  } else if (path === '/kitchen') {
    content = (
      <StaffLoginGate roleName="Kitchen" expectedPin="1111">
        {({ onLogout }) => (
          <RoleShell
            title="Kitchen Display (KOT)"
            subtitle="New vs. Existing Orders, separate timers, Ready & Sold-Out controls"
            onLogout={onLogout}
            rightExtra={
              <button
                onClick={() => playAlertBeep('kitchen')}
                className="px-2.5 py-1.5 rounded-lg bg-white/10 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Test Buzzer
              </button>
            }
          >
            <KitchenView
              bills={bills}
              menu={menu}
              onStartCooking={(id) => {
                updateBillStatus(id, 'Preparing', 'Kitchen', `Started cooking Bill #${id}`);
                showToast(`Bill #${id} is now Preparing.`);
              }}
              onSetEta={(id, mins) => {
                commit((prev) => ({
                  ...prev,
                  bills: prev.bills.map((b) => (b.id === id ? { ...b, etaMinutes: mins } : b)),
                }));
                showToast(`Wait time set to ${mins} mins for #${id}.`);
              }}
              onSetNewBatchEta={(id, mins) => {
                commit((prev) => ({
                  ...prev,
                  bills: prev.bills.map((b) => (b.id === id ? { ...b, newBatchEta: mins } : b)),
                }));
                showToast(`New items timer set to ${mins} mins for #${id}.`);
              }}
              onStartNewBatch={(id) => {
                commit((prev) => ({
                  ...prev,
                  bills: prev.bills.map((b) =>
                    b.id === id
                      ? { ...b, status: 'Preparing', items: b.items.map((i) => ({ ...i, isNewBatch: false })) }
                      : b
                  ),
                  logs: [
                    {
                      id: `l-${Date.now()}`,
                      time: nowTime(),
                      user: 'Kitchen',
                      severity: 'normal',
                      action: `Started cooking newly added items for Bill #${id}`,
                    },
                    ...prev.logs,
                  ],
                }));
                showToast(`Started cooking new items for #${id}!`);
              }}
              onMarkReady={(id) => {
                updateBillStatus(id, 'Ready', 'Kitchen', `Marked Bill #${id} as Ready`);
                showToast(`Bill #${id} is Ready to serve!`);
              }}
              onMarkServed={(id) => {
                updateBillStatus(id, 'Served', 'Kitchen', `Marked Bill #${id} as Served (stock updated)`);
                showToast(`Served #${id} — stock updated!`);
              }}
              onToggleStockOut={(menuId) => {
                commit((prev) => ({
                  ...prev,
                  menu: prev.menu.map((m) => (m.id === menuId ? { ...m, stock: m.stock > 0 ? 0 : 12 } : m)),
                }));
                showToast('Updated dish stock status!');
              }}
            />
          </RoleShell>
        )}
      </StaffLoginGate>
    );
  } else if (path === '/waiter') {
    content = (
      <StaffLoginGate roleName="Waiter" expectedPin="2222">
        {({ onLogout }) => (
          <RoleShell title="Waiter Floor App" subtitle="Serve Ready dishes, answer Call Waiter & take manual orders" onLogout={onLogout}>
            <WaiterView
              bills={bills}
              menu={menu}
              waiterCalls={waiterCalls}
              onMarkServed={(id) => {
                updateBillStatus(id, 'Served', 'Waiter', `Served Bill #${id} to table (stock updated)`);
                showToast(`Bill #${id} marked Served!`);
              }}
              onResolveWaiterCall={(callId) => {
                resolveWaiterCall(callId);
                showToast('Waiter call marked attended.');
              }}
              onCreateWaiterOrder={(table, nickname, dish) => {
                const nextId = Math.max(0, ...bills.map((b) => b.id)) + 1;
                const newBill = {
                  id: nextId,
                  table,
                  nickname,
                  type: 'Dine-In',
                  source: 'Waiter',
                  status: 'Accepted',
                  etaMinutes: 15,
                  createdAt: nowTime(),
                  gstEnabled: true,
                  discount: 0,
                  payments: [],
                  items: [
                    {
                      uid: `w-${Date.now()}`,
                      menuId: dish.id,
                      name: dish.name,
                      size: 'Full',
                      price: dish.priceFull,
                      qty: 1,
                      note: '',
                    },
                  ],
                };
                commit((prev) => ({
                  ...prev,
                  bills: [newBill, ...prev.bills],
                  logs: [
                    {
                      id: `l-${Date.now()}`,
                      time: nowTime(),
                      user: 'Waiter',
                      severity: 'normal',
                      action: `Took manual order ${formatBillTitle(newBill)} -> sent to Kitchen`,
                    },
                    ...prev.logs,
                  ],
                }));
                showToast(`Sent ${dish.name} for ${table} to Kitchen!`);
              }}
            />
          </RoleShell>
        )}
      </StaffLoginGate>
    );
  } else if (path === '/admin') {
    content = (
      <StaffLoginGate roleName="Admin" expectedPin="9999">
        {({ onLogout }) => (
          <RoleShell
            title="Admin / Owner Panel"
            subtitle="Separate Analytics, Operations & Day Closing, and Customizable Bill/QR Setup"
            onLogout={onLogout}
            rightExtra={
              <div className="flex gap-1 bg-[#0e3c2d] p-1 rounded-lg flex-wrap">
                <button
                  onClick={() => setAdminSubTab('analytics')}
                  className={`px-2.5 py-1 rounded text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                    adminSubTab === 'analytics' ? 'bg-white text-[#175540]' : 'text-[#dce8dd]'
                  }`}
                >
                  <TrendingUp className="w-3.5 h-3.5" /> Analytics
                </button>
                <button
                  onClick={() => setAdminSubTab('operations')}
                  className={`px-2.5 py-1 rounded text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                    adminSubTab === 'operations' ? 'bg-white text-[#175540]' : 'text-[#dce8dd]'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" /> Operations &amp; Logs
                </button>
                <button
                  onClick={() => setAdminSubTab('setup')}
                  className={`px-2.5 py-1 rounded text-xs font-bold inline-flex items-center gap-1 cursor-pointer ${
                    adminSubTab === 'setup' ? 'bg-white text-[#175540]' : 'text-[#dce8dd]'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5" /> Menu, Bill &amp; QR
                </button>
              </div>
            }
          >
            {adminSubTab === 'analytics' ? (
              <AdminAnalyticsView bills={bills} menu={menu} />
            ) : adminSubTab === 'operations' ? (
              <ReportsLogsView
                bills={bills}
                menu={menu}
                logs={logs}
                billConfig={billConfig}
                onReopenPaidBill={(billId, reason) => {
                  updateBillStatus(
                    billId,
                    'Served',
                    'Admin',
                    `Reopened Paid Bill #${billId} (${reason})`,
                    { payments: [], closeReason: `Reopened: ${reason}` },
                    'alert'
                  );
                  showToast(`Bill #${billId} reopened.`);
                }}
                onRestockItem={(id, qty) => {
                  commit((prev) => ({
                    ...prev,
                    menu: prev.menu.map((m) => (m.id === id ? { ...m, stock: m.stock + qty } : m)),
                  }));
                  showToast(`Restocked +${qty} plates!`);
                }}
                onOpenManagerBill={(billId) => {
                  setSelectedManagerBillId(billId);
                  navigate('/manager');
                }}
              />
            ) : (
              <OwnerSetupView
                menu={menu}
                billConfig={billConfig}
                onUpdateBillConfig={(patch) => {
                  commit((prev) => ({
                    ...prev,
                    billConfig: { ...(prev.billConfig || INITIAL_BILL_CONFIG), ...patch },
                  }));
                }}
                onAddDish={({ name, category, isVeg, priceFull, priceHalf, stock, image }) => {
                  const newDish = {
                    id: `m-${Date.now()}`,
                    name,
                    category,
                    image,
                    isVeg,
                    priceFull,
                    priceHalf,
                    stock,
                    minStock: 4,
                  };
                  commit((prev) => ({
                    ...prev,
                    menu: [newDish, ...prev.menu],
                    logs: [
                      {
                        id: `l-${Date.now()}`,
                        time: nowTime(),
                        user: 'Admin',
                        severity: 'normal',
                        action: `Added dish "${name}" (₹${priceFull})`,
                      },
                      ...prev.logs,
                    ],
                  }));
                  showToast(`Added "${name}" to live menu!`);
                }}
                onUpdateDishPrice={(dishId, newPrice) => {
                  commit((prev) => ({
                    ...prev,
                    menu: prev.menu.map((m) => (m.id === dishId ? { ...m, priceFull: newPrice } : m)),
                  }));
                }}
                onDeleteDish={(dishId) => {
                  commit((prev) => ({
                    ...prev,
                    menu: prev.menu.filter((m) => m.id !== dishId),
                  }));
                  showToast('Removed dish from menu.');
                }}
                onTestTableQr={(tableId) => navigate(`/table/${encodeURIComponent(tableId)}`)}
              />
            )}
          </RoleShell>
        )}
      </StaffLoginGate>
    );
  } else if (path === '/portal') {
    content = (
      <PortalView
        bills={bills}
        onResetDemo={() => {
          resetDemoData();
          showToast('Demo data reset to fresh state!');
        }}
        onSimulateScenario={handleSimulateScenario}
      />
    );
  } else if (path === '/pricing') {
    content = <PricingPage />;
  } else if (path === '/terms') {
    content = <LegalView type="terms" />;
  } else if (path === '/privacy') {
    content = <LegalView type="privacy" />;
  } else {
    content = <HomePage />;
  }

  return (
    <>
      {content}
      {toast && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-[#173f30] text-white px-5 py-2.5 rounded-xl shadow-xl text-sm font-semibold flex items-center gap-2 gc-pop-in">
          <CheckCircle2 className="w-4 h-4 text-[#bdde7f]" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
