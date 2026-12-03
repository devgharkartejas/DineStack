import { useEffect, useState, useCallback } from 'react';
import { INITIAL_MENU, INITIAL_BILLS, INITIAL_LOGS } from '../data/posData';
import { nowTime, formatBillTitle } from '../utils/billUtils';

const STORAGE_KEY = 'gaoncounter_pos_state_v2';
const CHANNEL_NAME = 'gaoncounter_pos_sync';

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.menu) && Array.isArray(parsed.bills)) {
        return parsed;
      }
    }
  } catch {
    // Fallback to demo data
  }
  return {
    menu: INITIAL_MENU,
    bills: INITIAL_BILLS,
    logs: INITIAL_LOGS,
    waiterCalls: [],
  };
}

export function usePosStore() {
  const [state, setState] = useState(loadInitialState);

  const commit = useCallback((updater) => {
    setState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        const ch = new BroadcastChannel(CHANNEL_NAME);
        ch.postMessage({ type: 'SYNC', payload: next });
        ch.close();
      } catch {
        // Ignore storage quota / BroadcastChannel errors
      }
      return next;
    });
  }, []);

  // Listen for updates from other browser tabs (simulating Supabase Realtime)
  useEffect(() => {
    let ch;
    try {
      ch = new BroadcastChannel(CHANNEL_NAME);
      ch.onmessage = (e) => {
        if (e.data?.type === 'SYNC' && e.data.payload) {
          setState(e.data.payload);
        }
      };
    } catch {
      // Fallback to storage event
    }
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setState(JSON.parse(e.newValue));
        } catch {
          // Ignore
        }
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      if (ch) ch.close();
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const resetDemoData = () => {
    const fresh = {
      menu: INITIAL_MENU,
      bills: INITIAL_BILLS,
      logs: INITIAL_LOGS,
      waiterCalls: [],
    };
    commit(fresh);
  };

  const placeQrOrder = ({ existingBillId, table, nickname, items, deviceLocation }) => {
    let createdId = existingBillId;
    commit((prev) => {
      if (existingBillId) {
        const target = prev.bills.find((b) => b.id === existingBillId);
        const bills = prev.bills.map((b) => {
          if (b.id !== existingBillId) return b;
          const taggedNew = items.map((i) => ({ ...i, isNewBatch: true }));
          const nextStatus = b.status === 'Served' || b.status === 'Ready' ? 'Accepted' : b.status;
          return {
            ...b,
            status: nextStatus,
            hasExtraItems: true,
            newBatchEta: 15,
            deviceLocation: deviceLocation || b.deviceLocation,
            items: [...b.items, ...taggedNew],
          };
        });
        const logs = [
          {
            id: `l-${Date.now()}`,
            time: nowTime(),
            user: 'Customer',
            action: `Added ${items.length} extra item(s) to ${formatBillTitle(target)}`,
          },
          ...prev.logs,
        ];
        return { ...prev, bills, logs };
      }

      const nextId = Math.max(0, ...prev.bills.map((b) => b.id)) + 1;
      createdId = nextId;
      const newBill = {
        id: nextId,
        table,
        nickname,
        type: 'Dine-In',
        source: 'QR',
        status: 'Placed',
        etaMinutes: 15,
        createdAt: nowTime(),
        deviceLocation: deviceLocation || {
          label: 'Inside Restaurant (~7m from counter)',
          coords: '19.7645° N, 74.4762° E',
          isInside: true,
        },
        gstEnabled: true,
        discount: 0,
        payments: [],
        items,
      };
      return {
        ...prev,
        bills: [newBill, ...prev.bills],
        logs: [
          {
            id: `l-${Date.now()}`,
            time: nowTime(),
            user: 'Customer',
            action: `Placed new QR order ${formatBillTitle(newBill)}`,
          },
          ...prev.logs,
        ],
      };
    });
    return createdId;
  };

  const callWaiter = (table) => {
    commit((prev) => ({
      ...prev,
      waiterCalls: [
        { id: `wc-${Date.now()}`, table, time: nowTime(), done: false },
        ...(prev.waiterCalls || []),
      ],
      logs: [
        { id: `l-${Date.now()}`, time: nowTime(), user: 'Customer', action: `Called waiter from ${table}` },
        ...prev.logs,
      ],
    }));
  };

  const resolveWaiterCall = (callId) => {
    commit((prev) => ({
      ...prev,
      waiterCalls: (prev.waiterCalls || []).filter((c) => c.id !== callId),
    }));
  };

  const updateBillStatus = (billId, status, user, logMsg, extra = {}) => {
    commit((prev) => {
      const target = prev.bills.find((b) => b.id === billId);
      let nextMenu = prev.menu;
      if (status === 'Served' && target && target.status !== 'Served') {
        nextMenu = prev.menu.map((dish) => {
          const qty = target.items.filter((i) => i.menuId === dish.id).reduce((s, i) => s + i.qty, 0);
          return qty > 0 ? { ...dish, stock: Math.max(0, dish.stock - qty) } : dish;
        });
      }
      return {
        ...prev,
        menu: nextMenu,
        bills: prev.bills.map((b) => (b.id === billId ? { ...b, status, ...extra } : b)),
        logs: [
          { id: `l-${Date.now()}`, time: nowTime(), user, action: logMsg || `${formatBillTitle(target)} -> ${status}` },
          ...prev.logs,
        ],
      };
    });
  };

  return {
    state,
    commit,
    resetDemoData,
    placeQrOrder,
    callWaiter,
    resolveWaiterCall,
    updateBillStatus,
  };
}
