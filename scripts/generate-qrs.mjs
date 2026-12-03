import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';

const TABLES = ['Table 1', 'Table 2', 'Table 3', 'Table 4', 'Table 5', 'Table 6'];
if (!process.env.DEMO_ORIGIN) throw new Error('Set DEMO_ORIGIN to the private client demo URL.');
const BASE_URL = new URL(process.env.DEMO_ORIGIN).origin;
const OUT_DIR = path.resolve('qr-codes');

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const table of TABLES) {
  const url = `${BASE_URL}/table/${encodeURIComponent(table)}`;
  const qrSvg = await QRCode.toString(url, {
    type: 'svg',
    errorCorrectionLevel: 'H',
    margin: 1,
    width: 200,
    color: {
      dark: '#124b39',
      light: '#ffffff',
    },
  });

  // Extract inner SVG path/content
  const innerMatch = qrSvg.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
  const viewBoxMatch = qrSvg.match(/viewBox="([^"]+)"/i);
  const inner = innerMatch ? innerMatch[1] : '';
  const vb = viewBoxMatch ? viewBoxMatch[1] : '0 0 37 37';

  const posterSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="410" viewBox="0 0 320 410">
  <rect width="320" height="410" rx="20" fill="#f7f8f4" stroke="#dce2da" stroke-width="2"/>
  <!-- Brand Header -->
  <rect x="0" y="0" width="320" height="72" rx="20" fill="#124b39"/>
  <rect x="0" y="52" width="320" height="20" fill="#124b39"/>
  <text x="160" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="800" fill="#ffffff">
    Dine<tspan fill="#ffc188">Stack</tspan>
  </text>
  <text x="160" y="55" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#dce8dd">
    Smart Restaurant QR Ordering
  </text>

  <!-- Table Number Pill -->
  <rect x="95" y="88" width="130" height="32" rx="16" fill="#dd651f"/>
  <text x="160" y="109" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="800" fill="#ffffff">
    ${table}
  </text>

  <!-- QR Frame -->
  <rect x="50" y="136" width="220" height="220" rx="16" fill="#ffffff" stroke="#dce2da" stroke-width="2"/>
  <svg x="60" y="146" width="200" height="200" viewBox="${vb}">
    ${inner}
  </svg>

  <!-- Center Logo Badge -->
  <rect x="142" y="228" width="36" height="36" rx="9" fill="#124b39" stroke="#ffffff" stroke-width="3"/>
  <text x="160" y="251" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="900" fill="#ffc188">DS</text>

  <!-- Footer -->
  <text x="160" y="382" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#183e31">
    Scan to View Menu &amp; Order
  </text>
  <text x="160" y="398" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#66726b">
    No App Download · Instant Kitchen Slip
  </text>
</svg>`;

  const fileName = `${table.replace(/\s+/g, '-')}.svg`;
  fs.writeFileSync(path.join(OUT_DIR, fileName), posterSvg, 'utf8');
}

console.log(`Generated ${TABLES.length} custom QR cards in ${OUT_DIR}`);
