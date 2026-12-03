import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import App from '../src/App';

const root = createRoot(document.getElementById('root'));
let expiryTimer;
let blocked = false;

function lock() {
  blocked = true;
  clearTimeout(expiryTimer);
  root.render(<main className="mx-auto max-w-lg p-10"><h1 className="text-2xl font-bold">Private demo unavailable</h1><p className="mt-3">Contact DineStack about access, then reload this page.</p></main>);
}

async function checkAccess() {
  try {
    const response = await fetch('/access-status', { cache: 'no-store' });
    if (!response.ok) return lock();
    const { expires } = await response.json();
    const remaining = expires - Date.now();
    if (!Number.isFinite(remaining) || remaining <= 0 || blocked) return lock();
    clearTimeout(expiryTimer);
    expiryTimer = setTimeout(remaining > 2147483647 ? checkAccess : lock, Math.min(remaining, 2147483647));
    root.render(<App />);
  } catch {
    lock();
  }
}

checkAccess();
setInterval(checkAccess, 30000);
window.addEventListener('focus', checkAccess);
