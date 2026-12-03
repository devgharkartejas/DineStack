import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';

const BASE_URL = 'https://dinestack-d7x.pages.dev';
const TABLES = ['Table 1', 'Table 2', 'Table 3', 'Table 4', 'Table 5', 'Table 6'];

const LINKS = [
  { role: 'Home Page (Animated Overview)', pin: 'Public', url: `${BASE_URL}/` },
  { role: 'Plans & Pricing Website', pin: 'Public', url: `${BASE_URL}/pricing` },
  { role: 'Role Demo Portal (All Screens)', pin: 'Public', url: `${BASE_URL}/portal` },
  { role: 'Manager Counter & Fraud Guard', pin: 'PIN: 1234', url: `${BASE_URL}/manager` },
  { role: 'Kitchen Display (KOT)', pin: 'PIN: 1111', url: `${BASE_URL}/kitchen` },
  { role: 'Waiter Floor App', pin: 'PIN: 2222', url: `${BASE_URL}/waiter` },
  { role: 'Admin / Owner (Analytics, Ops & Setup)', pin: 'PIN: 9999', url: `${BASE_URL}/admin` },
  { role: 'Terms & Conditions', pin: 'Public', url: `${BASE_URL}/terms` },
  { role: 'Privacy Policy', pin: 'Public', url: `${BASE_URL}/privacy` },
  ...TABLES.map((t) => ({
    role: `Customer QR — ${t}`,
    pin: 'No Login',
    url: `${BASE_URL}/table/${encodeURIComponent(t)}`,
  })),
];

const qrCards = [];
for (const table of TABLES) {
  const url = `${BASE_URL}/table/${encodeURIComponent(table)}`;
  const dataUrl = await QRCode.toDataURL(url, {
    width: 240,
    margin: 1,
    errorCorrectionLevel: 'H',
    color: { dark: '#124b39', light: '#ffffff' },
  });
  qrCards.push({ table, url, dataUrl });
}

const portalQr = await QRCode.toDataURL(`${BASE_URL}/portal`, {
  width: 180,
  margin: 1,
  errorCorrectionLevel: 'H',
  color: { dark: '#124b39', light: '#ffffff' },
});

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>DineStack — Complete Website & QR Report</title>
  <style>
    @page { size: A4; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: "Segoe UI", Arial, sans-serif;
      color: #202e26;
      background: #ffffff;
      font-size: 12px;
      line-height: 1.45;
    }
    .page-break { page-break-before: always; }
    .hero {
      background: #124b39;
      color: #ffffff;
      padding: 20px 24px;
      border-radius: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }
    .hero h1 { margin: 0; font-size: 26px; letter-spacing: -0.5px; }
    .hero h1 span { color: #ffc188; }
    .hero p { margin: 4px 0 0; color: #dce8dd; font-size: 12px; }
    .pill {
      background: #dd651f;
      color: #ffffff;
      padding: 6px 12px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 11px;
    }
    h2 {
      color: #124b39;
      font-size: 16px;
      margin: 18px 0 8px;
      padding-bottom: 4px;
      border-bottom: 2px solid #edf4eb;
    }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    .card {
      border: 1px solid #dce2da;
      background: #f7f8f4;
      border-radius: 10px;
      padding: 12px;
    }
    .card h3 { margin: 0 0 4px; font-size: 13px; color: #183e31; }
    .card p, .card li { margin: 0; font-size: 11px; color: #4b5850; }
    .card ul { margin: 6px 0 0; padding-left: 16px; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 8px;
      font-size: 11px;
    }
    th {
      background: #124b39;
      color: #ffffff;
      text-align: left;
      padding: 8px 10px;
    }
    td {
      border-bottom: 1px solid #dce2da;
      padding: 7px 10px;
      vertical-align: top;
    }
    tr:nth-child(even) td { background: #f7f8f4; }
    .url { color: #175540; font-weight: 600; word-break: break-all; }
    .pin {
      display: inline-block;
      background: #fff6ec;
      color: #a44513;
      border: 1px solid #eebd96;
      padding: 2px 7px;
      border-radius: 999px;
      font-weight: 700;
      font-size: 10px;
      white-space: nowrap;
    }
    .qr-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
      margin-top: 12px;
    }
    .qr-card {
      border: 1.5px solid #dce2da;
      border-radius: 14px;
      background: #f7f8f4;
      overflow: hidden;
      text-align: center;
      padding-bottom: 12px;
    }
    .qr-head {
      background: #124b39;
      color: #ffffff;
      padding: 8px;
      font-weight: 800;
      font-size: 14px;
    }
    .qr-head span { color: #ffc188; }
    .qr-table-pill {
      display: inline-block;
      background: #dd651f;
      color: #ffffff;
      font-weight: 800;
      font-size: 12px;
      padding: 3px 14px;
      border-radius: 999px;
      margin: 10px 0 8px;
    }
    .qr-box {
      position: relative;
      display: inline-block;
      background: #ffffff;
      padding: 8px;
      border-radius: 10px;
      border: 1px solid #dce2da;
    }
    .qr-box img { display: block; width: 135px; height: 135px; }
    .qr-logo {
      position: absolute;
      top: 50%; left: 50%;
      transform: translate(-50%, -50%);
      width: 28px; height: 28px;
      border-radius: 7px;
      background: #124b39;
      color: #ffc188;
      border: 2px solid #ffffff;
      font-weight: 900;
      font-size: 11px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .qr-url {
      font-size: 9px;
      color: #526057;
      margin-top: 6px;
      padding: 0 8px;
      word-break: break-all;
    }
    .footer-note {
      margin-top: 18px;
      padding: 10px 14px;
      background: #edf4eb;
      border: 1px solid #d9e3d7;
      border-radius: 10px;
      font-size: 11px;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <!-- PAGE 1: OVERVIEW & DETAILS -->
  <div class="hero">
    <div>
      <h1>Dine<span>Stack</span> — Complete Website &amp; QR Report</h1>
      <p>Smart QR Table Ordering, Kitchen KOT, Waiter, Manager Fraud Guard &amp; Owner Analytics</p>
    </div>
    <div class="pill">Live: dinestack-d7x.pages.dev</div>
  </div>

  <h2>1. Website Architecture &amp; Key Features</h2>
  <div class="grid2">
    <div class="card">
      <h3>Separate End-User Screens</h3>
      <ul>
        <li><strong>Home Page (/):</strong> Animated workflow walkthrough, device showcase, security highlights.</li>
        <li><strong>Pricing Page (/pricing):</strong> Separate transparent pricing (1-month free trial, ₹499/mo, ₹4,999/yr, ₹1,500–₹2,000 setup).</li>
        <li><strong>Customer QR (/table/Table%20X):</strong> No login required. Veg/Non-Veg/Beverage filters, Half/Full, visible Cart, live status &amp; UPI QR.</li>
        <li><strong>Manager Counter (/manager):</strong> Accept/Reject orders, Split/Merge bills, Cash+UPI partial payments, Logs &amp; Fraud Guard.</li>
        <li><strong>Kitchen KOT (/kitchen):</strong> Classifies New Orders vs. Existing Cooking Orders, separate timers for new foods, Sold-Out control.</li>
        <li><strong>Waiter (/waiter) &amp; Admin (/admin):</strong> Ready-to-serve alerts, Call Waiter, Analytics charts, Operations, Customizable Bill &amp; QR Setup.</li>
      </ul>
    </div>
    <div class="card">
      <h3>Security, Anti-Fraud &amp; Customization</h3>
      <ul>
        <li><strong>Role PIN Protection:</strong> Manager (1234), Kitchen (1111), Waiter (2222), Admin (9999).</li>
        <li><strong>No Permanent Deletion:</strong> Cancelled, unpaid, and rejected bills remain permanently in audit logs.</li>
        <li><strong>Fraud Guard:</strong> Counter discounts capped at ₹50 with mandatory reason; reopened paid bills are flagged.</li>
        <li><strong>Customizable Billing:</strong> Restaurant name, GSTIN, UPI ID, footer note, and optional UPI QR on printed bills.</li>
        <li><strong>Device-Adaptive Layouts:</strong> Mobile sticky Cart drawer, Tablet KOT split-view, Desktop Analytics dashboard.</li>
      </ul>
    </div>
  </div>

  <h2>2. Support Contact &amp; Portal Quick Scan</h2>
  <div class="grid2">
    <div class="card">
      <h3>Sales &amp; Support Contact Details</h3>
      <p><strong>Phone / WhatsApp:</strong> 8010174426 / 8767304332</p>
      <p style="margin-top:4px;"><strong>Email:</strong> devgharkartejas32@gmail.com</p>
      <p style="margin-top:4px;"><strong>Support Hours:</strong> 10:00 AM – 10:00 PM</p>
      <p style="margin-top:4px;"><strong>Live Base URL:</strong> <span class="url">${BASE_URL}</span></p>
    </div>
    <div class="card" style="display:flex;align-items:center;gap:14px;">
      <img src="${portalQr}" width="84" height="84" style="border:1px solid #dce2da;border-radius:8px;background:#fff;padding:4px;" />
      <div>
        <h3>Scan to Open Demo Portal</h3>
        <p>Scan this QR to open the central Role Launcher (<span class="url">/portal</span>) on any phone or tablet.</p>
      </div>
    </div>
  </div>

  <!-- PAGE 2: ALL LINKS SEPARATELY LISTED -->
  <div class="page-break"></div>
  <h2>3. All Website Links to Visit (Roles, Pages &amp; Tables)</h2>
  <table>
    <thead>
      <tr>
        <th style="width:34%;">Screen / Role</th>
        <th style="width:16%;">Access / PIN</th>
        <th style="width:50%;">Direct URL</th>
      </tr>
    </thead>
    <tbody>
      ${LINKS.map(
        (l) => `
      <tr>
        <td><strong>${l.role}</strong></td>
        <td><span class="pin">${l.pin}</span></td>
        <td class="url">${l.url}</td>
      </tr>`
      ).join('')}
    </tbody>
  </table>

  <!-- PAGE 3: ALL TABLE QR CODES -->
  <div class="page-break"></div>
  <h2>4. Custom Printable Table QR Codes (DineStack)</h2>
  <p style="color:#526057;margin:0 0 6px;">Scan any QR code below with a mobile camera to open that table&apos;s live Customer Ordering screen.</p>
  <div class="qr-grid">
    ${qrCards
      .map(
        (c) => `
    <div class="qr-card">
      <div class="qr-head">Dine<span>Stack</span></div>
      <div class="qr-table-pill">${c.table}</div>
      <br/>
      <div class="qr-box">
        <img src="${c.dataUrl}" alt="${c.table} QR" />
        <div class="qr-logo">DS</div>
      </div>
      <div style="font-weight:700;font-size:11px;margin-top:6px;color:#183e31;">Scan to View Menu &amp; Order</div>
      <div class="qr-url">${c.url}</div>
    </div>`
      )
      .join('')}
  </div>

  <div class="footer-note">
    <span>© ${new Date().getFullYear()} DineStack POS. All rights reserved.</span>
    <span>Contact: 8010174426 / 8767304332 · devgharkartejas32@gmail.com</span>
  </div>
</body>
</html>`;

const outHtml = path.resolve('DineStack_Report.html');
fs.writeFileSync(outHtml, html, 'utf8');
console.log('Generated HTML:', outHtml);
