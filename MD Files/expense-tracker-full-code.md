# Expense Tracker: full source code

A dark, neon-blue expense tracker built as an installable phone web app (PWA), with a Fuel section for mileage tracking.
React + Vite + Tailwind CSS. No backend and no login: data is stored in the browser on each device.

## Instructions (for ChatGPT or any developer)

1. Create a folder named `expense-tracker`.
2. Create every file listed below at the exact path shown, with the exact contents. Do not change, shorten or "improve" any file.
3. Run:
   ```bash
   npm install
   npm run dev
   ```
   The app opens at http://localhost:5173. (`npm run dev` and `npm run build` automatically create the PWA icons in `public/icons/` through `scripts/make-icons.mjs`, so no image files are needed.)
4. Check that `npm run build` finishes without errors.
5. Push to GitHub, then deploy on Vercel:
   ```bash
   git init
   git add .
   git commit -m "Expense tracker"
   git branch -M main
   git remote add origin https://github.com/<username>/expense-tracker.git
   git push -u origin main
   ```
   In Vercel choose **Add New, Project**, import the repository and click **Deploy**. Vercel detects Vite automatically (build command `npm run build`, output directory `dist`).
6. To install on a phone: open the Vercel link in Chrome, open the menu and choose **Install app** or **Add to Home screen**.

Notes: the data lives only in the browser of the device in use (phone and laptop are separate). The app has a Download backup and Restore from backup option under Home, then the gear icon.

## File list

```text
package.json
vite.config.js
postcss.config.js
tailwind.config.js
.gitignore
index.html
public/manifest.webmanifest
public/favicon.svg
public/sw.js
scripts/make-icons.mjs
src/main.jsx
src/index.css
src/App.jsx
src/store.jsx
src/lib/constants.js
src/lib/format.js
src/lib/stats.js
src/lib/loans.js
src/lib/fuel.js
src/lib/baseline.js
src/components/Icons.jsx
src/components/UI.jsx
src/components/EntryRow.jsx
src/components/TabBar.jsx
src/screens/Home.jsx
src/screens/Add.jsx
src/screens/History.jsx
src/screens/Loans.jsx
src/screens/LoanForm.jsx
src/screens/Fuel.jsx
src/screens/FuelForm.jsx
src/screens/Reports.jsx
src/screens/Settings.jsx
README.md
```

---

## `package.json`

````json
{
  "name": "expense-tracker",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "predev": "node scripts/make-icons.mjs",
    "dev": "vite --host",
    "prebuild": "node scripts/make-icons.mjs",
    "build": "vite build",
    "preview": "vite preview --host"
  },
  "dependencies": {
    "@fontsource/inter": "^5.1.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.17",
    "vite": "^5.4.11"
  }
}
````

---

## `vite.config.js`

````js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({ plugins: [react()] });
````

---

## `postcss.config.js`

````js
export default { plugins: { tailwindcss: {}, autoprefixer: {} } };
````

---

## `tailwind.config.js`

````js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 950: '#030818', 900: '#091747', 800: '#0D2C8E', 700: '#1746A2' },
        neon: { 500: '#3B82F6', 300: '#7DB2FF', 50: '#E6F0FF' },
      },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
      boxShadow: {
        glow: '0 0 18px rgba(59,130,246,.5), inset 0 0 12px rgba(125,178,255,.18)',
        glowlg: '0 0 28px rgba(59,130,246,.7), 0 0 4px #7DB2FF',
      },
    },
  },
  plugins: [],
};
````

---

## `.gitignore`

````
node_modules
dist
.vercel
.env
.env.*
.DS_Store
````

---

## `index.html`

````html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#091747" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="Expenses" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
    <title>Expense Tracker</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
````

---

## `public/manifest.webmanifest`

````json
{
  "name": "Expense Tracker",
  "short_name": "Expenses",
  "description": "Track income, spending, loans and fuel mileage.",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait",
  "background_color": "#030818",
  "theme_color": "#091747",
  "icons": [
    { "src": "/icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "/icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" },
    { "src": "/icons/maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
````

---

## `public/favicon.svg`

````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#091747"/><path d="M20 18h24M20 27h24M26 18c10 0 14 4 14 9s-4 9-14 9l14 12" fill="none" stroke="#3B82F6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>
````

---

## `public/sw.js`

````js
// Minimal offline support: cache the app shell and assets as they are used.
const CACHE = 'expense-tracker-v1';

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/', '/manifest.webmanifest', '/icons/icon-192.png'])));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('/', copy));
          return res;
        })
        .catch(() => caches.match('/'))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
    )
  );
});
````

---

## `scripts/make-icons.mjs`

````js
// Generates the PWA icons (no dependencies). Runs automatically before `npm run dev` and `npm run build`.
// Existing icon files are kept, so you can replace them with your own artwork.
import { deflateSync } from 'node:zlib';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';

const table = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = table[(c ^ b) & 255] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type), data]);
  const sum = Buffer.alloc(4);
  sum.writeUInt32BE(crc(body));
  return Buffer.concat([len, body, sum]);
};

// Three neon bars on a navy gradient.
function pixel(x, y, S, { rounded, scale }) {
  const t = y / S;
  let r = 9 + (3 - 9) * t;
  let g = 23 + (8 - 23) * t;
  let b = 71 + (24 - 71) * t;
  let a = 255;

  if (rounded) {
    const rad = S * 0.22;
    const cx = Math.min(Math.max(x, rad), S - rad);
    const cy = Math.min(Math.max(y, rad), S - rad);
    if ((x - cx) ** 2 + (y - cy) ** 2 > rad * rad) a = 0;
  }

  const box = S * scale;
  const x0 = (S - box) / 2;
  const y0 = (S - box) / 2;
  const bars = [
    [0.08, 0.45],
    [0.4, 0.78],
    [0.72, 0.6],
  ].map(([fx, fh]) => ({ x1: x0 + box * fx, x2: x0 + box * (fx + 0.2), y1: y0 + box * (1 - fh), y2: y0 + box }));

  let d = Infinity;
  let inside = null;
  for (const bar of bars) {
    const dx = Math.max(bar.x1 - x, 0, x - bar.x2);
    const dy = Math.max(bar.y1 - y, 0, y - bar.y2);
    const dist = Math.hypot(dx, dy);
    if (dist === 0) inside = bar;
    d = Math.min(d, dist);
  }
  const glow = Math.exp(-d / (S * 0.03)) * 0.8;
  r += (59 - r) * glow;
  g += (130 - g) * glow;
  b += (246 - b) * glow;
  if (inside) {
    const k = (y - inside.y1) / (inside.y2 - inside.y1);
    r = 125 + (59 - 125) * k;
    g = 178 + (130 - 178) * k;
    b = 255 + (246 - 255) * k;
  }
  return [r, g, b, a];
}

function png(S, opts) {
  const row = S * 4 + 1;
  const raw = Buffer.alloc(row * S);
  for (let y = 0; y < S; y++) {
    raw[y * row] = 0;
    for (let x = 0; x < S; x++) {
      const [r, g, b, a] = pixel(x, y, S, opts);
      const o = y * row + 1 + x * 4;
      raw[o] = Math.round(r);
      raw[o + 1] = Math.round(g);
      raw[o + 2] = Math.round(b);
      raw[o + 3] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(S, 0);
  ihdr.writeUInt32BE(S, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

mkdirSync('public/icons', { recursive: true });
const icons = [
  ['icon-192.png', 192, { rounded: true, scale: 0.56 }],
  ['icon-512.png', 512, { rounded: true, scale: 0.56 }],
  ['maskable-512.png', 512, { rounded: false, scale: 0.4 }],
  ['apple-touch-icon.png', 180, { rounded: false, scale: 0.56 }],
];
for (const [name, size, opts] of icons) {
  const path = `public/icons/${name}`;
  if (!existsSync(path)) writeFileSync(path, png(size, opts));
}
````

---

## `src/main.jsx`

````jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import './index.css';
import App from './App';
import { StoreProvider } from './store';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StoreProvider>
      <App />
    </StoreProvider>
  </React.StrictMode>
);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
````

---

## `src/index.css`

````css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root { color-scheme: dark; }
html, body, #root { min-height: 100%; }
body {
  margin: 0;
  background: #030818;
  color: #E6F0FF;
  font-family: 'Inter', system-ui, sans-serif;
  -webkit-tap-highlight-color: transparent;
  overscroll-behavior-y: none;
}
button { font-family: inherit; cursor: pointer; }
input, select { font-family: inherit; }
::placeholder { color: rgba(125, 178, 255, .6); }

.glass { background: rgba(13, 44, 142, .30); border: 1px solid rgba(59, 130, 246, .32); }
.lbl {
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: .08em;
  text-transform: uppercase;
  color: #7DB2FF;
}
.icon-btn {
  display: flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border-radius: 14px; padding: 0;
  color: #E6F0FF;
  background: rgba(13, 44, 142, .30); border: 1px solid rgba(59, 130, 246, .32);
}
.cats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.cat {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px;
  height: 76px; padding: 0; border-radius: 16px;
  background: rgba(13, 44, 142, .30); border: 1.5px solid rgba(59, 130, 246, .32);
  color: #BFD6FF; font-size: 12px; font-weight: 600;
}
.cat.on { background: rgba(59, 130, 246, .20); border-color: #3B82F6; color: #7DB2FF; box-shadow: 0 0 18px rgba(59,130,246,.5), inset 0 0 12px rgba(125,178,255,.18); }
.pays { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.pay {
  display: flex; align-items: center; justify-content: center; gap: 8px;
  height: 48px; padding: 0; border-radius: 14px;
  background: rgba(13, 44, 142, .30); border: 1.5px solid rgba(59, 130, 246, .32);
  color: #E6F0FF; font-size: 14px; font-weight: 600;
}
.pay i { display: block; width: 8px; height: 8px; border-radius: 50%; }
.pay.on { background: rgba(59, 130, 246, .20); border-color: #3B82F6; color: #fff; box-shadow: 0 0 18px rgba(59,130,246,.5), inset 0 0 12px rgba(125,178,255,.18); }
.btn {
  height: 56px; width: 100%; border: 0; border-radius: 18px;
  background: #3B82F6; color: #061033; font-size: 17px; font-weight: 700;
  box-shadow: 0 0 28px rgba(59,130,246,.7), 0 0 4px #7DB2FF;
}
.btn:disabled { opacity: .4; box-shadow: none; }
.btn-ghost {
  height: 44px; padding: 0 16px; border-radius: 14px; font-size: 14px; font-weight: 600;
  color: #E6F0FF; background: rgba(13, 44, 142, .30); border: 1px solid rgba(59, 130, 246, .4);
}
.btn-sm {
  height: 40px; padding: 0 16px; border-radius: 12px; border: 0; font-size: 14px; font-weight: 700;
  background: #3B82F6; color: #061033; box-shadow: 0 0 16px rgba(59,130,246,.55);
}
.btn-sm:disabled { opacity: .4; box-shadow: none; }
.field {
  width: 100%; box-sizing: border-box; height: 48px; padding: 0 16px; border-radius: 14px;
  background: rgba(13, 44, 142, .30); border: 1px solid rgba(59, 130, 246, .32);
  color: #E6F0FF; font-size: 15px; font-weight: 500; outline: none;
}
.field:focus { border-color: #3B82F6; box-shadow: 0 0 14px rgba(59,130,246,.45); }
.tab {
  display: flex; flex-direction: column; align-items: center; gap: 4px; width: 60px; padding: 0;
  color: #8FB4F5; font-size: 11px; font-weight: 500; background: none; border: 0;
}
.tab.on { color: #7DB2FF; }
.tab.on svg { filter: drop-shadow(0 0 6px rgba(59,130,246,.9)); }
.chip {
  height: 36px; padding: 0 14px; border-radius: 18px; font-size: 13px; font-weight: 600;
  color: #BFD6FF; background: rgba(13, 44, 142, .30); border: 1px solid rgba(59, 130, 246, .32);
}
.chip.on { color: #061033; background: #3B82F6; border-color: #3B82F6; box-shadow: 0 0 14px rgba(59,130,246,.6); }
````

---

## `src/App.jsx`

````jsx
import { useState } from 'react';
import { BG } from './lib/constants';
import TabBar from './components/TabBar';
import Home from './screens/Home';
import AddScreen from './screens/Add';
import History from './screens/History';
import Loans from './screens/Loans';
import Fuel from './screens/Fuel';
import Reports from './screens/Reports';
import Settings from './screens/Settings';
import LoanForm from './screens/LoanForm';
import FuelForm from './screens/FuelForm';

export default function App() {
  const [tab, setTab] = useState('home');
  const [overlay, setOverlay] = useState(null); // { type, props }
  const [toast, setToast] = useState('');

  const open = (type, props = {}) => setOverlay({ type, props });
  const close = () => setOverlay(null);
  const go = (t) => {
    setOverlay(null);
    setTab(t);
  };
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 1800);
  };

  const common = { open, close, go, showToast };

  return (
    <div className="mx-auto min-h-[100dvh] max-w-[480px]" style={{ background: BG }}>
      <main className="px-5" style={{ paddingTop: 'calc(22px + env(safe-area-inset-top))', paddingBottom: 'calc(96px + env(safe-area-inset-bottom))' }}>
        {tab === 'home' && <Home {...common} />}
        {tab === 'history' && <History {...common} />}
        {tab === 'add' && <AddScreen {...common} />}
        {tab === 'loans' && <Loans {...common} />}
        {tab === 'fuel' && <Fuel {...common} />}
      </main>
      <TabBar tab={tab} onChange={go} />

      {overlay?.type === 'reports' && <Reports {...common} />}
      {overlay?.type === 'settings' && <Settings {...common} />}
      {overlay?.type === 'loanForm' && <LoanForm {...common} />}
      {overlay?.type === 'fuelForm' && <FuelForm {...common} {...overlay.props} />}

      {toast && (
        <div
          className="fixed left-1/2 z-[60] -translate-x-1/2 rounded-full px-5 py-2.5 text-sm font-bold"
          style={{ top: 'calc(16px + env(safe-area-inset-top))', background: '#3B82F6', color: '#061033', boxShadow: '0 0 24px rgba(59,130,246,.8)' }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}
````

---

## `src/store.jsx`

````jsx
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { todayStr, uid } from './lib/format';

const KEY = 'expense-tracker:v1';
const empty = () => ({ entries: [], loans: [], fuel: [], settings: { fuelPrice: '' } });

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
}

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const [data, setData] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* storage full or blocked: ignore */
    }
  }, [data]);

  const addEntry = useCallback((e) => {
    setData((d) => ({ ...d, entries: [{ id: uid(), ...e }, ...d.entries] }));
  }, []);

  const deleteEntry = useCallback((id) => {
    setData((d) => {
      const e = d.entries.find((x) => x.id === id);
      return {
        ...d,
        entries: d.entries.filter((x) => x.id !== id),
        fuel: e?.fuelId ? d.fuel.filter((f) => f.id !== e.fuelId) : d.fuel,
      };
    });
  }, []);

  const addLoan = useCallback((l) => {
    setData((d) => ({ ...d, loans: [...d.loans, { id: uid(), ...l }] }));
  }, []);

  const deleteLoan = useCallback((id) => {
    setData((d) => ({
      ...d,
      loans: d.loans.filter((l) => l.id !== id),
      entries: d.entries.map((e) => (e.loanId === id ? { ...e, loanId: undefined } : e)),
    }));
  }, []);

  const payEmi = useCallback((loan, amount, date = todayStr()) => {
    setData((d) => ({
      ...d,
      entries: [
        {
          id: uid(),
          type: 'out',
          amount,
          category: 'Loan EMI',
          mode: loan.mode || 'Bank',
          note: `EMI – ${loan.lender}`,
          date,
          loanId: loan.id,
        },
        ...d.entries,
      ],
    }));
  }, []);

  const addFuel = useCallback((f) => {
    const fuelId = uid();
    const isRefill = f.kind !== 'reading';
    setData((d) => ({
      ...d,
      settings: { ...d.settings, fuelPrice: f.rate > 0 ? String(+Number(f.rate).toFixed(2)) : d.settings.fuelPrice },
      fuel: [...d.fuel, { id: fuelId, ...f }],
      entries: isRefill
        ? [
            {
              id: uid(),
              type: 'out',
              amount: f.amount,
              category: 'Petrol',
              mode: f.mode,
              note: 'Fuel',
              date: f.date,
              fuelId,
            },
            ...d.entries,
          ]
        : d.entries,
    }));
  }, []);

  const deleteFuel = useCallback((id) => {
    setData((d) => ({
      ...d,
      fuel: d.fuel.filter((f) => f.id !== id),
      entries: d.entries.filter((e) => e.fuelId !== id),
    }));
  }, []);

  const importData = useCallback((obj) => {
    setData({ ...empty(), ...obj });
  }, []);

  const resetData = useCallback(() => setData(empty()), []);

  return (
    <Ctx.Provider
      value={{ data, addEntry, deleteEntry, addLoan, deleteLoan, payEmi, addFuel, deleteFuel, importData, resetData }}
    >
      {children}
    </Ctx.Provider>
  );
}
````

---

## `src/lib/constants.js`

````js
export const OUT_CATS = ['Food', 'Petrol', 'Rent', 'Loan EMI', 'Shopping', 'Bills', 'Travel', 'Other'];
export const IN_CATS = ['Salary', 'Freelance', 'Other'];
export const OUT_MODES = ['GPay', 'PhonePe', 'Paytm', 'BHIM', 'Cash', 'Card'];
export const IN_MODES = ['GPay', 'PhonePe', 'Paytm', 'BHIM', 'Cash', 'Bank'];
export const LOAN_MODES = ['GPay', 'PhonePe', 'Paytm', 'BHIM', 'Cash', 'Bank'];

export const MODE_COLOR = {
  GPay: '#4C8DF6',
  PhonePe: '#8B5CF6',
  Paytm: '#38BDF8',
  BHIM: '#F59E0B',
  Cash: '#34D399',
  Card: '#E6F0FF',
  Bank: '#E6F0FF',
};

export const BG = 'linear-gradient(180deg,#091747 0%,#050C2B 48%,#030818 100%)';

// Shown on the Fuel screen. Change this to your own vehicle name.
export const VEHICLE = 'Yamaha Ray ZR Street Rally';
````

---

## `src/lib/format.js`

````js
export const num = (n, d = 0) =>
  Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: d, minimumFractionDigits: 0 });
export const inr = (n, d = 0) => '₹' + num(n, d);

const pad = (n) => String(n).padStart(2, '0');
export const toStr = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayStr = () => toStr(new Date());
export const parseStr = (s) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
export const monthKey = (s) => s.slice(0, 7);
export const monthLabel = (k) =>
  new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
export const shortMonth = (k) =>
  new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, 1).toLocaleDateString('en-IN', { month: 'short' });
export const addMonths = (k, n) => {
  const d = new Date(+k.slice(0, 4), +k.slice(5, 7) - 1 + n, 1);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
};
export const addDays = (s, n) => {
  const d = parseStr(s);
  d.setDate(d.getDate() + n);
  return toStr(d);
};
// Monday-based week start
export const weekStart = (s) => {
  const d = parseStr(s);
  const wd = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - wd);
  return toStr(d);
};
export const shortDate = (s) => parseStr(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
export const dayLabel = (s) => {
  const t = todayStr();
  if (s === t) return 'Today, ' + shortDate(s);
  if (s === addDays(t, -1)) return 'Yesterday, ' + shortDate(s);
  return parseStr(s).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
};
export const uid = () => Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
````

---

## `src/lib/stats.js`

````js
import { addMonths } from './format';

export const inMonth = (entries, k) => entries.filter((e) => e.date.startsWith(k));

export function totals(list) {
  let income = 0;
  let spent = 0;
  for (const e of list) (e.type === 'in' ? (income += e.amount) : (spent += e.amount));
  return { income, spent, balance: income - spent };
}

export function groupSum(list, keyFn) {
  const m = {};
  for (const e of list) {
    const k = keyFn(e);
    m[k] = (m[k] || 0) + e.amount;
  }
  return Object.entries(m)
    .map(([k, v]) => ({ k, v }))
    .sort((a, b) => b.v - a.v);
}

export function lastMonths(entries, endKey, n = 6) {
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    const k = addMonths(endKey, -i);
    out.push({ key: k, ...totals(inMonth(entries, k)) });
  }
  return out;
}
````

---

## `src/lib/loans.js`

````js
import { todayStr } from './format';

export function loanState(loan, entries) {
  const paidEntries = entries.filter((e) => e.loanId === loan.id);
  const paid = (Number(loan.alreadyPaid) || 0) + paidEntries.reduce((s, e) => s + e.amount, 0);
  const remaining = Math.max(0, loan.total - paid);
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const key = todayStr().slice(0, 7);
  const paidThisMonth = paidEntries.some((e) => e.date.startsWith(key));
  const clamp = (yy, mm, d) => Math.min(d, new Date(yy, mm + 1, 0).getDate());
  let due = new Date(y, m, clamp(y, m, loan.dueDay));
  if (paidThisMonth) due = new Date(y, m + 1, clamp(y, m + 1, loan.dueDay));
  const days = Math.round((due - new Date(y, m, now.getDate())) / 86400000);
  return {
    paid,
    remaining,
    pct: loan.total ? Math.min(100, (paid / loan.total) * 100) : 0,
    due,
    days,
    paidThisMonth,
    cleared: remaining <= 0,
  };
}

export const dueText = (days) =>
  days < 0 ? `Overdue by ${-days} day${days === -1 ? '' : 's'}` : days === 0 ? 'Due today' : `Due in ${days} day${days === 1 ? '' : 's'}`;
````

---

## `src/lib/fuel.js`

````js
import { addDays, addMonths, monthKey, shortDate, shortMonth, todayStr, weekStart } from './format';

/*
 * Fuel logic follows the full-tank-to-full-tank method:
 *  - A refill that ends at automatic cut-off (f.full) is a full-tank reference.
 *  - Mileage = (ODO now - ODO at previous full-tank reference) / litres added since,
 *    including partial refills in between and the current refill.
 *  - ODO is the main distance. Trip 1 / Trip 2 are only stored and cross-checked, never summed.
 *  - A reading lower than an earlier ODO is flagged as a conflict and left out of calculations.
 */
export function analyse(fuel) {
  const list = fuel
    .map((f, i) => ({ f, i }))
    .sort((a, b) => a.f.date.localeCompare(b.f.date) || a.i - b.i)
    .map((x) => x.f);

  let maxOdo = -Infinity;
  let ref = null; // last good reading (odometer + last known trips)
  let lastFull = null;
  let litresSince = 0;
  let costSince = 0;
  let missing = false;
  let estSince = false;
  let partials = 0;
  const rows = [];

  for (const f of list) {
    const row = { ...f, conflict: false, kmSincePrev: null, resets: [], seg: null, segIssue: null };
    if (f.odometer < maxOdo) {
      row.conflict = true;
      rows.push(row);
      continue;
    }
    maxOdo = f.odometer;
    if (ref) {
      row.kmSincePrev = f.odometer - ref.odometer;
      ['trip1', 'trip2'].forEach((k, i) => {
        if (f[k] != null && ref[k] != null && f[k] < ref[k]) row.resets.push(`Trip ${i + 1}`);
      });
    }
    ref = {
      odometer: f.odometer,
      trip1: f.trip1 != null ? f.trip1 : ref?.trip1 ?? null,
      trip2: f.trip2 != null ? f.trip2 : ref?.trip2 ?? null,
    };

    if (f.kind !== 'reading') {
      const litres = Number(f.litres) || 0;
      const amount = Number(f.amount) || 0;
      if (f.full) {
        if (lastFull) {
          const km = f.odometer - lastFull.odometer;
          const lit = litresSince + litres;
          const cost = costSince + amount;
          if (km > 0 && litres > 0 && !missing) {
            row.seg = {
              km,
              litres: lit,
              cost,
              mileage: km / lit,
              costPerKm: cost / km,
              estimated: estSince || !!f.litresEst,
              partials,
              fromOdo: lastFull.odometer,
              fromDate: lastFull.date,
            };
          } else if (km > 0) {
            row.segIssue = 'Litres missing, so mileage was not calculated for this interval';
          }
        }
        lastFull = { odometer: f.odometer, date: f.date, rate: f.rate };
        litresSince = 0;
        costSince = 0;
        missing = false;
        estSince = false;
        partials = 0;
      } else {
        litresSince += litres;
        costSince += amount;
        if (!litres) missing = true;
        if (f.litresEst) estSince = true;
        partials += 1;
      }
    }
    rows.push(row);
  }

  const good = rows.filter((r) => !r.conflict);
  const latest = good[good.length - 1] || null;
  const open = lastFull
    ? {
        fromOdo: lastFull.odometer,
        fromDate: lastFull.date,
        partials,
        litres: litresSince,
        cost: costSince,
        kmSoFar: latest ? latest.odometer - lastFull.odometer : 0,
      }
    : null;
  return { rows, latest, lastFull, open, tripsLatest: ref };
}

export function overall(rows) {
  const segs = rows.filter((r) => r.seg).map((r) => r.seg);
  const km = segs.reduce((s, x) => s + x.km, 0);
  const lit = segs.reduce((s, x) => s + x.litres, 0);
  const cost = segs.reduce((s, x) => s + x.cost, 0);
  const refills = rows.filter((r) => r.kind !== 'reading');
  return {
    avgMileage: lit ? km / lit : null,
    lastMileage: segs.length ? segs[segs.length - 1].mileage : null,
    costPerKm: km ? cost / km : null,
    segCount: segs.length,
    totalSpent: refills.reduce((s, r) => s + (Number(r.amount) || 0), 0),
    totalLitres: refills.reduce((s, r) => s + (Number(r.litres) || 0), 0),
  };
}

function bucket(rows, keyFn, keys, labelFn) {
  return keys.map((key) => {
    const r = rows.filter((x) => !x.conflict && keyFn(x.date) === key);
    const refills = r.filter((x) => x.kind !== 'reading');
    const segs = r.filter((x) => x.seg).map((x) => x.seg);
    const sk = segs.reduce((s, x) => s + x.km, 0);
    const sl = segs.reduce((s, x) => s + x.litres, 0);
    const sc = segs.reduce((s, x) => s + x.cost, 0);
    return {
      key,
      label: labelFn(key),
      fills: refills.length,
      spent: refills.reduce((s, x) => s + (Number(x.amount) || 0), 0),
      litres: refills.reduce((s, x) => s + (Number(x.litres) || 0), 0),
      km: r.reduce((s, x) => s + (x.kmSincePrev || 0), 0),
      mileage: sl ? sk / sl : null,
      costPerKm: sk ? sc / sk : null,
    };
  });
}

export function weekly(rows, n = 8) {
  const start = weekStart(todayStr());
  const keys = Array.from({ length: n }, (_, i) => addDays(start, -7 * (n - 1 - i)));
  return bucket(rows, weekStart, keys, (k) => shortDate(k));
}

export function monthly(rows, n = 6) {
  const end = monthKey(todayStr());
  const keys = Array.from({ length: n }, (_, i) => addMonths(end, -(n - 1 - i)));
  return bucket(rows, monthKey, keys, (k) => shortMonth(k));
}

// Monthly report as described in the tracking plan.
export function monthReport(rows, key) {
  const inM = rows.filter((r) => r.date.startsWith(key));
  const good = inM.filter((r) => !r.conflict);
  const before = rows.filter((r) => r.date < key + '-01' && !r.conflict);
  const opening = before.length ? before[before.length - 1].odometer : good[0]?.odometer ?? null;
  const closingRow = good[good.length - 1] || null;
  const closing = closingRow ? closingRow.odometer : null;
  const refills = inM.filter((r) => r.kind !== 'reading');
  const intervals = inM.filter((r) => r.seg).map((r) => ({ date: r.date, ...r.seg }));
  const iKm = intervals.reduce((s, x) => s + x.km, 0);
  const iLit = intervals.reduce((s, x) => s + x.litres, 0);

  const notes = [];
  for (const r of inM) {
    const d = shortDate(r.date);
    if (r.notes) notes.push(`${d}: ${r.notes}`);
    if (r.conflict) notes.push(`${d}: ODO ${r.odometer} km is lower than an earlier reading. Not used in calculations; please check it.`);
    r.resets.forEach((t) => notes.push(`${d}: ${t} was reset`));
    if (r.kind !== 'reading' && !r.full) notes.push(`${d}: partial refill (no automatic cut-off)`);
    if (r.kind !== 'reading' && r.litresEst) notes.push(`${d}: litres estimated from amount and rate`);
    if (r.segIssue) notes.push(`${d}: ${r.segIssue}`);
  }

  let nextRef = null;
  for (const r of rows) {
    if (r.date > key + '-31') break;
    if (r.kind !== 'reading' && r.full && !r.conflict) nextRef = { odometer: r.odometer, date: r.date };
  }

  return {
    opening,
    closing,
    distance: opening != null && closing != null ? closing - opening : null,
    refills,
    spent: refills.reduce((s, r) => s + (Number(r.amount) || 0), 0),
    litresConfirmed: refills.filter((r) => !r.litresEst).reduce((s, r) => s + (Number(r.litres) || 0), 0),
    litresEstimated: refills.filter((r) => r.litresEst).reduce((s, r) => s + (Number(r.litres) || 0), 0),
    intervals,
    avgMileage: iLit ? iKm / iLit : null,
    latest: closingRow,
    nextRef,
    notes,
  };
}
````

---

## `src/lib/baseline.js`

````js
// Starting fill-up from the fuel tracking plan (2 Dec 2026). Used by the
// "Start from my 2 Dec fill-up" button on an empty Fuel screen. Safe to delete.
export const BASELINE = {
  kind: 'refill',
  date: '2026-12-02',
  odo: '709',
  trip1: '205.9',
  trip2: '709.2',
  litres: '4.03',
  amount: '447.04',
  rate: '110.90',
  cutoff: 'yes',
  notes: 'Baseline full-tank reference',
};
````

---

## `src/components/Icons.jsx`

````jsx
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const mk = (d) =>
  function Icon({ size = 22, ...p }) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} {...base} {...p}>
        {d}
      </svg>
    );
  };

export const I = {
  Food: mk(<path d="M5 3v7a2 2 0 0 0 2 2v9M9 3v7M7 3v4M16 21V3c-2 1-3.5 4-3.5 7 0 2 1.5 3 3.5 3" />),
  Petrol: mk(<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M6 8h6M14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3" />),
  Rent: mk(<path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6" />),
  Loan: mk(<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18" />),
  Shopping: mk(<path d="M5 8h14l-1 12H6L5 8zM9 8a3 3 0 0 1 6 0" />),
  Bills: mk(<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3zM9 8h6M9 12h6" />),
  Travel: mk(<path d="M3 13l2-5h14l2 5v5h-3v-2H6v2H3v-5zM3 13h18M7 15.5h.01M17 15.5h.01" />),
  Other: mk(
    <>
      <circle cx="6" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="18" cy="12" r="1" />
    </>
  ),
  Salary: mk(<path d="M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zM3 7l12-3v3M16 13.5h.01" />),
  Freelance: mk(
    <>
      <rect x="4" y="5" width="16" height="11" rx="2" />
      <path d="M2 20h20" />
    </>
  ),
  Home: mk(<path d="M3 11l9-8 9 8M5 10v10h14V10" />),
  List: mk(<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />),
  Plus: mk(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  Add: mk(<path d="M12 5v14M5 12h14" />),
  Chart: mk(<path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />),
  Back: mk(<path d="M15 5l-7 7 7 7" />),
  ChevL: mk(<path d="M15 5l-7 7 7 7" />),
  ChevR: mk(<path d="M9 5l7 7-7 7" />),
  Trash: mk(<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />),
  Gear: mk(
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </>
  ),
  Search: mk(
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </>
  ),
  Calendar: mk(
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  Check: mk(<path d="M5 12.5l4.5 4.5L19 7" />),
  Download: mk(<path d="M12 4v11M7 11l5 5 5-5M5 20h14" />),
  Upload: mk(<path d="M12 16V5M7 9l5-5 5 5M5 20h14" />),
};

const CAT = {
  Food: I.Food, Petrol: I.Petrol, Rent: I.Rent, 'Loan EMI': I.Loan, Shopping: I.Shopping,
  Bills: I.Bills, Travel: I.Travel, Other: I.Other, Salary: I.Salary, Freelance: I.Freelance,
};
export const CatIcon = ({ cat, size = 22 }) => {
  const C = CAT[cat] || I.Other;
  return <C size={size} />;
};
````

---

## `src/components/UI.jsx`

````jsx
import { BG } from '../lib/constants';
import { I } from './Icons';

export function Screen({ title, onBack, right, children }) {
  return (
    <div className="fixed inset-0 z-40 overflow-y-auto" style={{ background: BG }}>
      <div
        className="mx-auto max-w-[480px] px-5 pb-12"
        style={{ paddingTop: 'calc(18px + env(safe-area-inset-top))' }}
      >
        <div className="mb-5 flex items-center gap-3">
          <button aria-label="Back" onClick={onBack} className="icon-btn">
            <I.Back />
          </button>
          <h1 className="m-0 flex-1 text-[22px] font-bold tracking-tight">{title}</h1>
          {right}
        </div>
        {children}
      </div>
    </div>
  );
}

export function Sheet({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60" onClick={onClose}>
      <div
        className="max-h-[88dvh] w-full max-w-[480px] overflow-y-auto rounded-t-3xl p-5"
        style={{
          background: '#0A1544',
          border: '1px solid rgba(59,130,246,.4)',
          paddingBottom: 'calc(20px + env(safe-area-inset-bottom))',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {title && <h2 className="mb-4 mt-0 text-lg font-bold">{title}</h2>}
        {children}
      </div>
    </div>
  );
}

export function Seg({ value, options, onChange }) {
  return (
    <div className="glass grid gap-1.5 rounded-[18px] p-[5px]" style={{ gridTemplateColumns: `repeat(${options.length},1fr)` }}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className="h-[46px] rounded-[13px] border-0 text-base font-bold"
            style={{
              background: on ? o.color || '#3B82F6' : 'transparent',
              color: on ? '#061033' : '#7DB2FF',
              boxShadow: on ? `0 0 22px ${o.glow || 'rgba(59,130,246,.65)'}` : 'none',
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Modes({ modes, value, onChange }) {
  const colors = { GPay: '#4C8DF6', PhonePe: '#8B5CF6', Paytm: '#38BDF8', BHIM: '#F59E0B', Cash: '#34D399', Card: '#E6F0FF', Bank: '#E6F0FF' };
  return (
    <div className="pays">
      {modes.map((m) => (
        <button key={m} className={'pay' + (m === value ? ' on' : '')} onClick={() => onChange(m)}>
          <i style={{ background: colors[m] }} />
          {m}
        </button>
      ))}
    </div>
  );
}

export function Progress({ pct }) {
  return (
    <div className="h-2.5 overflow-hidden rounded-full" style={{ background: 'rgba(59,130,246,.18)' }}>
      <div
        className="h-full rounded-full"
        style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#1746A2,#3B82F6,#7DB2FF)', boxShadow: '0 0 12px rgba(59,130,246,.8)' }}
      />
    </div>
  );
}

export function BarChart({ items, format }) {
  const max = Math.max(...items.map((i) => i.value || 0), 0);
  return (
    <div className="flex h-44 items-end gap-2">
      {items.map((it) => {
        const h = max && it.value ? Math.max(6, (it.value / max) * 100) : 0;
        return (
          <div key={it.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
            <span className="text-[10px] font-semibold text-neon-300">{it.value ? format(it.value) : ''}</span>
            <div
              className="w-full rounded-t-lg"
              style={{
                height: `${h}%`,
                background: it.value ? 'linear-gradient(180deg,#7DB2FF,#3B82F6 45%,#1746A2)' : 'rgba(59,130,246,.15)',
                minHeight: it.value ? 6 : 3,
                boxShadow: it.value ? '0 0 14px rgba(59,130,246,.55)' : 'none',
              }}
            />
            <span className="text-[10px] text-[#8FB4F5]">{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function HBars({ rows, total, format }) {
  return (
    <div className="flex flex-col gap-3.5">
      {rows.map((r) => (
        <div key={r.k}>
          <div className="mb-1.5 flex justify-between text-[13px]">
            <span className="font-semibold">{r.k}</span>
            <span className="text-neon-300">
              {format(r.v)} · {total ? Math.round((r.v / total) * 100) : 0}%
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full" style={{ background: 'rgba(59,130,246,.18)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${total ? (r.v / total) * 100 : 0}%`,
                background: 'linear-gradient(90deg,#1746A2,#3B82F6,#7DB2FF)',
                boxShadow: '0 0 10px rgba(59,130,246,.7)',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export const Empty = ({ children }) => (
  <div className="glass rounded-2xl p-6 text-center text-sm text-neon-300">{children}</div>
);

export const Stat = ({ label, value, sub }) => (
  <div className="glass rounded-2xl p-4">
    <div className="text-[11px] font-semibold uppercase tracking-wider text-neon-300">{label}</div>
    <div className="mt-1.5 text-2xl font-extrabold tracking-tight">{value}</div>
    {sub && <div className="mt-0.5 text-xs text-[#8FB4F5]">{sub}</div>}
  </div>
);
````

---

## `src/components/EntryRow.jsx`

````jsx
import { CatIcon } from './Icons';
import { inr, shortDate } from '../lib/format';

export default function EntryRow({ e, onClick, showDate }) {
  const isIn = e.type === 'in';
  return (
    <button onClick={onClick} className="glass flex w-full items-center gap-3 rounded-2xl p-3 text-left text-neon-50">
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-neon-300"
        style={{ background: 'rgba(59,130,246,.18)' }}
      >
        <CatIcon cat={e.category} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-semibold">{e.category}</span>
        <span className="block truncate text-xs text-[#8FB4F5]">
          {[e.note, e.mode, showDate ? shortDate(e.date) : null].filter(Boolean).join(' · ')}
        </span>
      </span>
      <span className="text-[15px] font-bold" style={{ color: isIn ? '#7DB2FF' : '#E6F0FF' }}>
        {isIn ? '+' : '−'}
        {inr(e.amount, e.amount % 1 ? 2 : 0)}
      </span>
    </button>
  );
}
````

---

## `src/components/TabBar.jsx`

````jsx
import { I } from './Icons';

const TABS = [
  ['home', 'Home', I.Home],
  ['history', 'History', I.List],
  ['add', 'Add', I.Plus],
  ['loans', 'Loans', I.Loan],
  ['fuel', 'Fuel', I.Petrol],
];

export default function TabBar({ tab, onChange }) {
  return (
    <nav
      className="fixed bottom-0 left-1/2 z-30 flex w-full max-w-[480px] -translate-x-1/2 items-start justify-around pt-2.5 backdrop-blur"
      style={{
        background: 'rgba(5,12,43,.88)',
        borderTop: '1px solid #1746A2',
        paddingBottom: 'calc(12px + env(safe-area-inset-bottom))',
        height: 'calc(66px + env(safe-area-inset-bottom))',
        boxSizing: 'border-box',
      }}
    >
      {TABS.map(([id, label, Icon]) => (
        <button key={id} className={'tab' + (tab === id ? ' on' : '')} onClick={() => onChange(id)}>
          <Icon size={24} strokeWidth={id === 'add' ? 2.2 : 1.8} />
          {label}
        </button>
      ))}
    </nav>
  );
}
````

---

## `src/screens/Home.jsx`

````jsx
import { useStore } from '../store';
import { I } from '../components/Icons';
import EntryRow from '../components/EntryRow';
import { HBars, Empty } from '../components/UI';
import { inr, monthKey, monthLabel, todayStr, num } from '../lib/format';
import { inMonth, totals, groupSum } from '../lib/stats';
import { loanState, dueText } from '../lib/loans';
import { analyse, overall } from '../lib/fuel';

export default function Home({ open, go }) {
  const { data } = useStore();
  const key = monthKey(todayStr());
  const list = inMonth(data.entries, key);
  const t = totals(list);
  const cats = groupSum(list.filter((e) => e.type === 'out'), (e) => e.category).slice(0, 4);
  const recent = data.entries.slice(0, 5);
  const due = data.loans
    .map((l) => ({ l, s: loanState(l, data.entries) }))
    .filter((x) => !x.s.cleared && x.s.days <= 5)
    .sort((a, b) => a.s.days - b.s.days);
  const fuel = overall(analyse(data.fuel).rows);

  return (
    <div className="flex flex-col gap-[18px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="m-0 text-2xl font-bold tracking-tight">Overview</h1>
          <p className="m-0 mt-0.5 text-[13px] text-neon-300">{monthLabel(key)}</p>
        </div>
        <button className="icon-btn" aria-label="Settings" onClick={() => open('settings')}>
          <I.Gear />
        </button>
      </div>

      <div
        className="rounded-3xl p-5"
        style={{
          background: 'linear-gradient(160deg, rgba(23,70,162,.75), rgba(13,44,142,.45))',
          border: '1px solid rgba(125,178,255,.4)',
          boxShadow: '0 0 30px rgba(59,130,246,.35)',
        }}
      >
        <div className="text-xs font-semibold uppercase tracking-wider text-neon-300">Balance this month</div>
        <div className="mt-1.5 text-[42px] font-extrabold leading-none tracking-tight" style={{ textShadow: '0 0 22px rgba(59,130,246,.85)' }}>
          {t.balance < 0 ? '−' : ''}
          {inr(Math.abs(t.balance))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl p-3" style={{ background: 'rgba(3,8,24,.45)' }}>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-neon-300">Income</div>
            <div className="mt-1 text-lg font-bold">{inr(t.income)}</div>
          </div>
          <div className="rounded-2xl p-3" style={{ background: 'rgba(3,8,24,.45)' }}>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-neon-300">Spent</div>
            <div className="mt-1 text-lg font-bold">{inr(t.spent)}</div>
          </div>
        </div>
      </div>

      {due.map(({ l, s }) => (
        <button
          key={l.id}
          onClick={() => go('loans')}
          className="flex items-center gap-3 rounded-2xl p-3.5 text-left text-neon-50"
          style={{ background: 'rgba(59,130,246,.18)', border: '1.5px solid #3B82F6', boxShadow: '0 0 16px rgba(59,130,246,.4)' }}
        >
          <I.Loan />
          <span className="flex-1">
            <span className="block text-sm font-bold">
              {l.lender} EMI · {inr(l.emi)}
            </span>
            <span className="block text-xs text-neon-300">{dueText(s.days)}</span>
          </span>
          <I.ChevR size={18} />
        </button>
      ))}

      <button
        onClick={() => open('reports')}
        className="glass flex items-center gap-3 rounded-2xl p-3.5 text-left text-neon-50"
      >
        <I.Chart />
        <span className="flex-1 text-sm font-semibold">Reports &amp; trends</span>
        <I.ChevR size={18} />
      </button>

      {fuel.avgMileage && (
        <button onClick={() => go('fuel')} className="glass flex items-center gap-3 rounded-2xl p-3.5 text-left text-neon-50">
          <I.Petrol />
          <span className="flex-1">
            <span className="block text-sm font-semibold">Average mileage</span>
            <span className="block text-xs text-neon-300">{num(fuel.avgMileage, 1)} km/l</span>
          </span>
          <I.ChevR size={18} />
        </button>
      )}

      <section>
        <p className="lbl">Where it went</p>
        {cats.length ? (
          <div className="glass rounded-2xl p-4">
            <HBars rows={cats} total={t.spent} format={(v) => inr(v)} />
          </div>
        ) : (
          <Empty>No spending yet this month. Tap Add to log your first entry.</Empty>
        )}
      </section>

      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <p className="lbl m-0">Recent</p>
          {data.entries.length > 5 && (
            <button className="border-0 bg-transparent p-0 text-[13px] font-semibold text-neon-300" onClick={() => go('history')}>
              See all
            </button>
          )}
        </div>
        <div className="flex flex-col gap-2.5">
          {recent.map((e) => (
            <EntryRow key={e.id} e={e} showDate onClick={() => go('history')} />
          ))}
          {!recent.length && <Empty>Nothing here yet.</Empty>}
        </div>
      </section>
    </div>
  );
}
````

---

## `src/screens/Add.jsx`

````jsx
import { useState } from 'react';
import { useStore } from '../store';
import { I, CatIcon } from '../components/Icons';
import { Seg, Modes } from '../components/UI';
import { IN_CATS, OUT_CATS, IN_MODES, OUT_MODES } from '../lib/constants';
import { dayLabel, todayStr } from '../lib/format';

export default function AddScreen({ open, showToast }) {
  const { data, addEntry } = useStore();
  const [type, setType] = useState('out');
  const [amount, setAmount] = useState('');
  const [cat, setCat] = useState({ out: 'Food', in: 'Salary' });
  const [mode, setMode] = useState({ out: 'GPay', in: 'Bank' });
  const [note, setNote] = useState('');
  const [date, setDate] = useState(todayStr());
  const [loanId, setLoanId] = useState('');

  const isOut = type === 'out';
  const cats = isOut ? OUT_CATS : IN_CATS;
  const modes = isOut ? OUT_MODES : IN_MODES;
  const amt = parseFloat(amount) || 0;
  const activeLoans = data.loans;

  const save = () => {
    if (amt <= 0) return;
    const entry = { type, amount: amt, category: cat[type], mode: mode[type], note: note.trim(), date };
    if (isOut && cat.out === 'Loan EMI' && loanId) entry.loanId = loanId;
    addEntry(entry);
    setAmount('');
    setNote('');
    showToast(isOut ? 'Expense saved' : 'Income saved');
  };

  return (
    <div className="flex min-h-[calc(100dvh-22px-96px-env(safe-area-inset-top)-env(safe-area-inset-bottom))] flex-col gap-[18px]">
      <div className="flex items-center justify-between">
        <h1 className="m-0 text-2xl font-bold tracking-tight">Add entry</h1>
        <label className="glass relative flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold">
          <I.Calendar size={16} />
          {dayLabel(date)}
          <input
            type="date"
            value={date}
            max={todayStr()}
            onChange={(e) => e.target.value && setDate(e.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            aria-label="Date"
          />
        </label>
      </div>

      <Seg
        value={type}
        onChange={setType}
        options={[
          { value: 'in', label: 'In', color: '#7DB2FF', glow: 'rgba(125,178,255,.6)' },
          { value: 'out', label: 'Out' },
        ]}
      />

      <div className="pt-1.5">
        <p className="lbl mb-1">Amount</p>
        <div className="flex items-center gap-2">
          <span className="text-[34px] font-semibold text-neon-300">₹</span>
          <input
            inputMode="decimal"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
            placeholder="0"
            aria-label="Amount"
            className="w-full min-w-0 border-0 bg-transparent p-0 text-[60px] font-extrabold leading-none tracking-tight outline-none"
            style={{ color: '#E6F0FF', caretColor: '#3B82F6', textShadow: '0 0 24px rgba(59,130,246,.85)' }}
          />
        </div>
      </div>

      <div>
        <p className="lbl">{isOut ? 'Spent on' : 'Income type'}</p>
        <div className="cats" style={isOut ? undefined : { gridTemplateColumns: 'repeat(3,1fr)' }}>
          {cats.map((c) => (
            <button key={c} className={'cat' + (cat[type] === c ? ' on' : '')} onClick={() => setCat({ ...cat, [type]: c })}>
              <CatIcon cat={c} />
              {c}
            </button>
          ))}
        </div>
      </div>

      {isOut && cat.out === 'Petrol' && (
        <button
          className="glass flex items-center gap-3 rounded-2xl p-3.5 text-left text-neon-50"
          onClick={() => open('fuelForm', { prefillAmount: amount })}
        >
          <I.Petrol />
          <span className="flex-1 text-sm font-semibold">Add odometer &amp; mileage details</span>
          <I.ChevR size={18} />
        </button>
      )}

      {isOut && cat.out === 'Loan EMI' && activeLoans.length > 0 && (
        <div>
          <p className="lbl">Which loan?</p>
          <select className="field" value={loanId} onChange={(e) => setLoanId(e.target.value)}>
            <option value="">Not linked</option>
            {activeLoans.map((l) => (
              <option key={l.id} value={l.id}>
                {l.lender}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <p className="lbl">{isOut ? 'Paid via' : 'Received via'}</p>
        <Modes modes={modes} value={mode[type]} onChange={(m) => setMode({ ...mode, [type]: m })} />
      </div>

      <input
        className="field"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder={isOut ? 'Add a note (optional)' : cat.in === 'Freelance' ? 'Client name (optional)' : 'Add a note (optional)'}
        aria-label="Note"
      />

      <button className="btn mt-auto" disabled={amt <= 0} onClick={save}>
        {isOut ? 'Save expense' : 'Save income'}
      </button>
    </div>
  );
}
````

---

## `src/screens/History.jsx`

````jsx
import { useState } from 'react';
import { useStore } from '../store';
import { I } from '../components/Icons';
import EntryRow from '../components/EntryRow';
import { Sheet, Empty } from '../components/UI';
import { addMonths, dayLabel, inr, monthKey, monthLabel, todayStr } from '../lib/format';
import { totals } from '../lib/stats';

export default function History() {
  const { data, deleteEntry } = useStore();
  const [month, setMonth] = useState(monthKey(todayStr()));
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(null);

  let list = data.entries.filter((e) => e.date.startsWith(month));
  if (filter !== 'all') list = list.filter((e) => e.type === filter);
  const term = q.trim().toLowerCase();
  if (term) list = list.filter((e) => [e.category, e.note, e.mode].join(' ').toLowerCase().includes(term));
  list = [...list].sort((a, b) => b.date.localeCompare(a.date));
  const t = totals(list);

  const groups = [];
  for (const e of list) {
    const g = groups[groups.length - 1];
    if (g && g.date === e.date) g.items.push(e);
    else groups.push({ date: e.date, items: [e] });
  }

  const isCurrent = month >= monthKey(todayStr());

  return (
    <div className="flex flex-col gap-4">
      <h1 className="m-0 text-2xl font-bold tracking-tight">History</h1>

      <div className="flex items-center justify-between">
        <button className="icon-btn" aria-label="Previous month" onClick={() => setMonth(addMonths(month, -1))}>
          <I.ChevL />
        </button>
        <span className="text-base font-bold">{monthLabel(month)}</span>
        <button
          className="icon-btn"
          aria-label="Next month"
          disabled={isCurrent}
          style={{ opacity: isCurrent ? 0.35 : 1 }}
          onClick={() => setMonth(addMonths(month, 1))}
        >
          <I.ChevR />
        </button>
      </div>

      <div className="relative">
        <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neon-300">
          <I.Search size={18} />
        </span>
        <input
          className="field"
          style={{ paddingLeft: 42 }}
          placeholder="Search category, note or mode"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Search"
        />
      </div>

      <div className="flex gap-2">
        {[
          ['all', 'All'],
          ['in', 'Income'],
          ['out', 'Spent'],
        ].map(([v, l]) => (
          <button key={v} className={'chip' + (filter === v ? ' on' : '')} onClick={() => setFilter(v)}>
            {l}
          </button>
        ))}
        <span className="ml-auto self-center text-xs text-neon-300">
          {filter !== 'out' && `+${inr(t.income)}`} {filter === 'all' && ' '} {filter !== 'in' && `−${inr(t.spent)}`}
        </span>
      </div>

      {groups.length === 0 && <Empty>No entries for this view.</Empty>}
      {groups.map((g) => (
        <section key={g.date}>
          <p className="lbl">{dayLabel(g.date)}</p>
          <div className="flex flex-col gap-2.5">
            {g.items.map((e) => (
              <EntryRow key={e.id} e={e} onClick={() => setSel(e)} />
            ))}
          </div>
        </section>
      ))}

      <Sheet open={!!sel} onClose={() => setSel(null)} title={sel ? sel.category : ''}>
        {sel && (
          <div className="flex flex-col gap-3">
            <div className="text-3xl font-extrabold">
              {sel.type === 'in' ? '+' : '−'}
              {inr(sel.amount, sel.amount % 1 ? 2 : 0)}
            </div>
            <div className="text-sm text-neon-300">
              {dayLabel(sel.date)} · {sel.mode}
              {sel.note ? ` · ${sel.note}` : ''}
            </div>
            {sel.fuelId && <div className="text-xs text-[#8FB4F5]">Linked to a fill-up in the Fuel tab. Deleting removes both.</div>}
            <button
              className="btn-ghost mt-2 flex items-center justify-center gap-2"
              onClick={() => {
                deleteEntry(sel.id);
                setSel(null);
              }}
            >
              <I.Trash size={18} /> Delete entry
            </button>
          </div>
        )}
      </Sheet>
    </div>
  );
}
````

---

## `src/screens/Loans.jsx`

````jsx
import { useState } from 'react';
import { useStore } from '../store';
import { I } from '../components/Icons';
import { Empty, Progress, Sheet, Stat } from '../components/UI';
import { inr, todayStr } from '../lib/format';
import { dueText, loanState } from '../lib/loans';

const ord = (n) => n + (['th', 'st', 'nd', 'rd'][(n % 100 > 10 && n % 100 < 14) || n % 10 > 3 ? 0 : n % 10] || 'th');

export default function Loans({ open, showToast }) {
  const { data, payEmi, deleteLoan } = useStore();
  const [pay, setPay] = useState(null); // loan
  const [payAmt, setPayAmt] = useState('');
  const [del, setDel] = useState(null);

  const states = data.loans.map((l) => ({ l, s: loanState(l, data.entries) }));
  const remaining = states.reduce((s, x) => s + x.s.remaining, 0);
  const monthly = states.filter((x) => !x.s.cleared).reduce((s, x) => s + x.l.emi, 0);

  return (
    <div className="flex flex-col gap-[18px]">
      <div className="flex items-center justify-between">
        <h1 className="m-0 text-2xl font-bold tracking-tight">Loans</h1>
        <button className="btn-sm flex items-center gap-1.5" onClick={() => open('loanForm')}>
          <I.Add size={18} /> Add
        </button>
      </div>

      {states.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Remaining" value={inr(remaining)} />
          <Stat label="Monthly EMIs" value={inr(monthly)} />
        </div>
      )}

      {states.length === 0 && <Empty>No loans yet. Add one to track EMIs, who you owe, and how you pay.</Empty>}

      {states.map(({ l, s }) => (
        <div key={l.id} className="glass rounded-3xl p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-lg font-bold">{l.lender}</div>
              <div className="text-xs text-neon-300">
                Pay via {l.mode} · EMI {inr(l.emi)} · {ord(l.dueDay)} of every month
              </div>
            </div>
            <button className="icon-btn shrink-0" aria-label={`Delete ${l.lender}`} onClick={() => setDel(l)}>
              <I.Trash size={18} />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neon-300">Total</div>
              <div className="mt-0.5 text-[15px] font-bold">{inr(l.total)}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neon-300">Paid</div>
              <div className="mt-0.5 text-[15px] font-bold">{inr(s.paid)}</div>
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neon-300">Left</div>
              <div className="mt-0.5 text-[15px] font-bold">{inr(s.remaining)}</div>
            </div>
          </div>

          <div className="mt-3">
            <Progress pct={s.pct} />
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="text-[13px] font-semibold text-neon-300">
              {s.cleared ? 'Loan cleared' : s.paidThisMonth ? 'Paid this month · next ' + dueText(s.days).toLowerCase() : dueText(s.days)}
            </span>
            {!s.cleared && (
              <button
                className="btn-sm"
                onClick={() => {
                  setPay(l);
                  setPayAmt(String(Math.min(l.emi, s.remaining)));
                }}
              >
                Mark EMI paid
              </button>
            )}
          </div>
        </div>
      ))}

      <Sheet open={!!pay} onClose={() => setPay(null)} title={pay ? `EMI · ${pay.lender}` : ''}>
        {pay && (
          <div className="flex flex-col gap-4">
            <div>
              <p className="lbl">Amount paid</p>
              <input
                className="field"
                inputMode="decimal"
                value={payAmt}
                onChange={(e) => setPayAmt(e.target.value.replace(/[^0-9.]/g, ''))}
                aria-label="Amount paid"
              />
              <p className="m-0 mt-1.5 text-xs text-[#8FB4F5]">Saved as a Loan EMI expense via {pay.mode}.</p>
            </div>
            <button
              className="btn"
              disabled={!(parseFloat(payAmt) > 0)}
              onClick={() => {
                payEmi(pay, parseFloat(payAmt), todayStr());
                setPay(null);
                showToast('EMI logged');
              }}
            >
              Confirm payment
            </button>
          </div>
        )}
      </Sheet>

      <Sheet open={!!del} onClose={() => setDel(null)} title={del ? `Delete ${del.lender}?` : ''}>
        {del && (
          <div className="flex flex-col gap-3">
            <p className="m-0 text-sm text-neon-300">
              The loan card is removed. Past EMI payments stay in your history as expenses.
            </p>
            <button
              className="btn-ghost flex items-center justify-center gap-2"
              onClick={() => {
                deleteLoan(del.id);
                setDel(null);
              }}
            >
              <I.Trash size={18} /> Delete loan
            </button>
          </div>
        )}
      </Sheet>
    </div>
  );
}
````

---

## `src/screens/LoanForm.jsx`

````jsx
import { useState } from 'react';
import { useStore } from '../store';
import { Screen, Modes } from '../components/UI';
import { LOAN_MODES } from '../lib/constants';

const clean = (v) => v.replace(/[^0-9.]/g, '');

export default function LoanForm({ close, showToast }) {
  const { addLoan } = useStore();
  const [lender, setLender] = useState('');
  const [total, setTotal] = useState('');
  const [emi, setEmi] = useState('');
  const [dueDay, setDueDay] = useState('');
  const [already, setAlready] = useState('');
  const [mode, setMode] = useState('GPay');

  const day = parseInt(dueDay, 10);
  const can = lender.trim() && parseFloat(total) > 0 && parseFloat(emi) > 0 && day >= 1 && day <= 31;

  const save = () => {
    addLoan({
      lender: lender.trim(),
      total: parseFloat(total),
      emi: parseFloat(emi),
      dueDay: day,
      alreadyPaid: parseFloat(already) || 0,
      mode,
    });
    showToast('Loan added');
    close();
  };

  const F = ({ label, children }) => (
    <div>
      <p className="lbl">{label}</p>
      {children}
    </div>
  );

  return (
    <Screen title="Add loan" onBack={close}>
      <div className="flex flex-col gap-5">
        <F label="Paid to (lender)">
          <input className="field" value={lender} onChange={(e) => setLender(e.target.value)} placeholder="Bank, person or app" aria-label="Lender" />
        </F>
        <F label="Total loan amount">
          <input className="field" inputMode="decimal" value={total} onChange={(e) => setTotal(clean(e.target.value))} placeholder="₹ 0" aria-label="Total loan amount" />
        </F>
        <div className="grid grid-cols-2 gap-3">
          <F label="EMI per month">
            <input className="field" inputMode="decimal" value={emi} onChange={(e) => setEmi(clean(e.target.value))} placeholder="₹ 0" aria-label="EMI per month" />
          </F>
          <F label="Due day (1–31)">
            <input className="field" inputMode="numeric" value={dueDay} onChange={(e) => setDueDay(e.target.value.replace(/\D/g, '').slice(0, 2))} placeholder="5" aria-label="Due day of month" />
          </F>
        </div>
        <F label="Already paid before using this app (optional)">
          <input className="field" inputMode="decimal" value={already} onChange={(e) => setAlready(clean(e.target.value))} placeholder="₹ 0" aria-label="Already paid" />
        </F>
        <F label="How you pay it">
          <Modes modes={LOAN_MODES} value={mode} onChange={setMode} />
        </F>
        <button className="btn" disabled={!can} onClick={save}>
          Save loan
        </button>
      </div>
    </Screen>
  );
}
````

---

## `src/screens/Fuel.jsx`

````jsx
import { useMemo, useState } from 'react';
import { useStore } from '../store';
import { I } from '../components/Icons';
import { BarChart, Empty, Seg, Sheet, Stat } from '../components/UI';
import { VEHICLE } from '../lib/constants';
import { BASELINE } from '../lib/baseline';
import { addMonths, dayLabel, inr, monthKey, monthLabel, num, shortDate, todayStr } from '../lib/format';
import { analyse, monthReport, monthly, overall, weekly } from '../lib/fuel';

const METRICS = {
  spent: { label: 'Spent', fmt: (v) => inr(v) },
  km: { label: 'Distance', fmt: (v) => num(v, 0) },
  litres: { label: 'Litres', fmt: (v) => num(v, 1) },
  mileage: { label: 'Mileage', fmt: (v) => num(v, 1) },
};

function Chips({ value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {Object.entries(METRICS).map(([k, m]) => (
        <button key={k} className={'chip' + (value === k ? ' on' : '')} onClick={() => onChange(k)}>
          {m.label}
        </button>
      ))}
    </div>
  );
}

function Row({ k, v }) {
  return (
    <div className="flex justify-between gap-3 py-1.5 text-sm">
      <span className="text-neon-300">{k}</span>
      <span className="text-right font-semibold">{v}</span>
    </div>
  );
}

export default function Fuel({ open }) {
  const { data, deleteFuel } = useStore();
  const a = useMemo(() => analyse(data.fuel), [data.fuel]);
  const ov = overall(a.rows);
  const [view, setView] = useState('log');
  const [metric, setMetric] = useState('spent');
  const [month, setMonth] = useState(monthKey(todayStr()));
  const [sel, setSel] = useState(null);

  const weeks = weekly(a.rows);
  const months = monthly(a.rows);
  const rep = useMemo(() => monthReport(a.rows, month), [a.rows, month]);
  const isCurrent = month >= monthKey(todayStr());

  if (!data.fuel.length) {
    return (
      <div className="flex flex-col gap-[18px]">
        <div>
          <h1 className="m-0 text-2xl font-bold tracking-tight">Fuel</h1>
          <p className="m-0 mt-0.5 text-[13px] text-neon-300">{VEHICLE}</p>
        </div>
        <Empty>
          Log each fill-up with ODO and trip readings. Mileage appears once you have two full-tank (automatic cut-off) refills.
        </Empty>
        <button className="btn" onClick={() => open('fuelForm')}>
          Add fill-up
        </button>
        <button className="btn-ghost" onClick={() => open('fuelForm', { prefill: BASELINE })}>
          Start from my 2 Dec 2026 fill-up
        </button>
      </div>
    );
  }

  const t = a.tripsLatest;
  const list = [...a.rows].reverse();

  return (
    <div className="flex flex-col gap-[18px]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="m-0 text-2xl font-bold tracking-tight">Fuel</h1>
          <p className="m-0 mt-0.5 text-[13px] text-neon-300">{VEHICLE}</p>
        </div>
        <button className="btn-sm flex items-center gap-1.5" onClick={() => open('fuelForm')}>
          <I.Add size={18} /> Add
        </button>
      </div>

      <div
        className="rounded-3xl p-5"
        style={{
          background: 'linear-gradient(160deg, rgba(23,70,162,.75), rgba(13,44,142,.45))',
          border: '1px solid rgba(125,178,255,.4)',
          boxShadow: '0 0 30px rgba(59,130,246,.35)',
        }}
      >
        <div className="text-xs font-semibold uppercase tracking-wider text-neon-300">Latest ODO{a.latest ? ` · ${shortDate(a.latest.date)}` : ''}</div>
        <div className="mt-1.5 text-[42px] font-extrabold leading-none tracking-tight" style={{ textShadow: '0 0 22px rgba(59,130,246,.85)' }}>
          {a.latest ? num(a.latest.odometer, 1) : '—'} <span className="text-lg font-semibold text-neon-300">km</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl p-3" style={{ background: 'rgba(3,8,24,.45)' }}>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-neon-300">Trip 1</div>
            <div className="mt-1 text-lg font-bold">{t?.trip1 != null ? `${num(t.trip1, 1)} km` : '—'}</div>
          </div>
          <div className="rounded-2xl p-3" style={{ background: 'rgba(3,8,24,.45)' }}>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-neon-300">Trip 2</div>
            <div className="mt-1 text-lg font-bold">{t?.trip2 != null ? `${num(t.trip2, 1)} km` : '—'}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Stat label="Avg mileage" value={ov.avgMileage ? `${num(ov.avgMileage, 1)}` : '—'} sub={ov.avgMileage ? `km/L · ${ov.segCount} interval${ov.segCount === 1 ? '' : 's'}` : 'Needs 2 full-tank refills'} />
        <Stat label="Last interval" value={ov.lastMileage ? `${num(ov.lastMileage, 1)}` : '—'} sub={ov.lastMileage ? 'km/L' : undefined} />
        <Stat label="Cost per km" value={ov.costPerKm ? inr(ov.costPerKm, 2) : '—'} />
        <Stat label="Fuel total" value={inr(ov.totalSpent)} sub={`${num(ov.totalLitres, 2)} L recorded`} />
      </div>

      {a.lastFull && (
        <div className="glass rounded-2xl p-4 text-sm">
          <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-neon-300">Next reference point</div>
          Full tank at <b>{num(a.lastFull.odometer, 1)} km</b> on {shortDate(a.lastFull.date)}.
          {a.open && (
            <span className="text-neon-300">
              {' '}
              {num(a.open.kmSoFar, 1)} km since
              {a.open.partials > 0 ? ` · ${a.open.partials} partial refill${a.open.partials === 1 ? '' : 's'} (${num(a.open.litres, 2)} L)` : ''}.
            </span>
          )}
        </div>
      )}

      <Seg
        value={view}
        onChange={setView}
        options={[
          { value: 'log', label: 'Log' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' },
        ]}
      />

      {view === 'log' && (
        <div className="flex flex-col gap-2.5">
          {list.map((r) => {
            const refill = r.kind !== 'reading';
            const flags = [];
            if (r.conflict) flags.push('ODO conflict, not used');
            r.resets.forEach((x) => flags.push(`${x} reset`));
            if (refill && !r.full) flags.push('Partial refill');
            if (refill && r.litresEst) flags.push('Litres estimated');
            if (r.segIssue) flags.push(r.segIssue);
            return (
              <button key={r.id} onClick={() => setSel(r)} className="glass rounded-2xl p-3.5 text-left text-neon-50">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-neon-300">
                    {dayLabel(r.date)} · {refill ? 'Refill' : 'Reading'}
                  </span>
                  {r.seg && (
                    <span className="rounded-full px-2.5 py-0.5 text-xs font-bold" style={{ background: '#3B82F6', color: '#061033' }}>
                      {num(r.seg.mileage, 1)} km/L{r.seg.estimated ? ' (est.)' : ''}
                    </span>
                  )}
                </div>
                <div className="mt-1.5 text-lg font-bold">
                  {num(r.odometer, 1)} km
                  {r.kmSincePrev != null && <span className="ml-2 text-xs font-medium text-neon-300">+{num(r.kmSincePrev, 1)} km</span>}
                </div>
                <div className="text-xs text-[#8FB4F5]">
                  Trip 1: {r.trip1 != null ? num(r.trip1, 1) : '—'} · Trip 2: {r.trip2 != null ? num(r.trip2, 1) : '—'}
                </div>
                {refill && (
                  <div className="mt-2 text-sm">
                    {inr(r.amount, r.amount % 1 ? 2 : 0)} · {r.litres ? `${num(r.litres, 2)} L` : 'litres n/a'}
                    {r.rate ? ` · ${inr(r.rate, 2)}/L` : ''} · cut-off {r.full ? 'yes' : 'no'}
                  </div>
                )}
                {flags.length > 0 && <div className="mt-1.5 text-xs text-neon-300">{flags.join(' · ')}</div>}
                {r.notes && <div className="mt-1 text-xs text-[#8FB4F5]">{r.notes}</div>}
              </button>
            );
          })}
        </div>
      )}

      {view === 'weekly' && (
        <div className="flex flex-col gap-4">
          <Chips value={metric} onChange={setMetric} />
          <div className="glass rounded-2xl p-4">
            <BarChart
              items={weeks.map((w) => ({ label: w.label, value: w[metric] || 0 }))}
              format={METRICS[metric].fmt}
            />
            <p className="m-0 mt-3 text-center text-[11px] text-[#8FB4F5]">Weeks start on Monday. Mileage shows for weeks with a completed interval.</p>
          </div>
          <div className="flex flex-col gap-2.5">
            {[...weeks].reverse().map((w) => (
              <div key={w.key} className="glass rounded-2xl p-3.5 text-sm">
                <div className="mb-1 font-bold">Week of {w.label}</div>
                <Row k="Fuel spent" v={`${inr(w.spent)} · ${num(w.litres, 2)} L`} />
                <Row k="Distance (ODO)" v={`${num(w.km, 1)} km`} />
                <Row k="Mileage" v={w.mileage ? `${num(w.mileage, 1)} km/L` : '—'} />
              </div>
            ))}
          </div>
        </div>
      )}

      {view === 'monthly' && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <button className="icon-btn" aria-label="Previous month" onClick={() => setMonth(addMonths(month, -1))}>
              <I.ChevL />
            </button>
            <span className="text-base font-bold">{monthLabel(month)}</span>
            <button className="icon-btn" aria-label="Next month" disabled={isCurrent} style={{ opacity: isCurrent ? 0.35 : 1 }} onClick={() => setMonth(addMonths(month, 1))}>
              <I.ChevR />
            </button>
          </div>

          <div className="glass rounded-2xl p-4">
            <Row k="Opening ODO" v={rep.opening != null ? `${num(rep.opening, 1)} km` : '—'} />
            <Row k="Closing ODO" v={rep.closing != null ? `${num(rep.closing, 1)} km` : '—'} />
            <Row k="Distance this month" v={rep.distance != null ? `${num(rep.distance, 1)} km` : '—'} />
            <Row k="Fuel spent (confirmed)" v={inr(rep.spent, rep.spent % 1 ? 2 : 0)} />
            <Row k="Litres (confirmed)" v={`${num(rep.litresConfirmed, 2)} L`} />
            {rep.litresEstimated > 0 && <Row k="Litres (estimated)" v={`${num(rep.litresEstimated, 2)} L`} />}
            <Row k="Average mileage" v={rep.avgMileage ? `${num(rep.avgMileage, 1)} km/L` : '—'} />
            <Row k="Trip 1 / Trip 2 (month end)" v={rep.latest ? `${rep.latest.trip1 != null ? num(rep.latest.trip1, 1) : '—'} / ${rep.latest.trip2 != null ? num(rep.latest.trip2, 1) : '—'}` : '—'} />
          </div>

          <section>
            <p className="lbl">Refills</p>
            {rep.refills.length ? (
              <div className="flex flex-col gap-2.5">
                {rep.refills.map((r) => (
                  <div key={r.id} className="glass rounded-2xl p-3.5 text-sm">
                    <div className="font-bold">{dayLabel(r.date)}</div>
                    <div className="text-neon-300">
                      {inr(r.amount, r.amount % 1 ? 2 : 0)} · {r.litres ? `${num(r.litres, 2)} L` : 'litres n/a'}
                      {r.rate ? ` · ${inr(r.rate, 2)}/L` : ''} · cut-off {r.full ? 'yes' : 'no'}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Empty>No refills this month.</Empty>
            )}
          </section>

          <section>
            <p className="lbl">Completed mileage intervals</p>
            {rep.intervals.length ? (
              <div className="glass rounded-2xl p-4">
                {rep.intervals.map((x) => (
                  <Row key={x.date + x.fromOdo} k={`${num(x.fromOdo, 1)} → ${num(x.fromOdo + x.km, 1)} km`} v={`${num(x.mileage, 1)} km/L${x.estimated ? ' (est.)' : ''}`} />
                ))}
              </div>
            ) : (
              <Empty>No completed full-tank interval this month.</Empty>
            )}
          </section>

          {rep.nextRef && (
            <div className="glass rounded-2xl p-4 text-sm">
              <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-neon-300">Next interval starts from</div>
              Full tank at <b>{num(rep.nextRef.odometer, 1)} km</b> on {shortDate(rep.nextRef.date)}
            </div>
          )}

          {rep.notes.length > 0 && (
            <section>
              <p className="lbl">Notes</p>
              <div className="glass flex flex-col gap-1.5 rounded-2xl p-4 text-[13px]">
                {rep.notes.map((n) => (
                  <div key={n}>{n}</div>
                ))}
              </div>
            </section>
          )}

          <section>
            <p className="lbl">Last 6 months</p>
            <Chips value={metric} onChange={setMetric} />
            <div className="glass mt-3 rounded-2xl p-4">
              <BarChart items={months.map((m) => ({ label: m.label, value: m[metric] || 0 }))} format={METRICS[metric].fmt} />
            </div>
          </section>
        </div>
      )}

      <Sheet open={!!sel} onClose={() => setSel(null)} title={sel ? `${dayLabel(sel.date)} · ${sel.kind === 'reading' ? 'Reading' : 'Refill'}` : ''}>
        {sel && (
          <div className="flex flex-col gap-3 text-sm">
            <div className="text-neon-300">
              ODO {num(sel.odometer, 1)} km · Trip 1 {sel.trip1 != null ? num(sel.trip1, 1) : '—'} · Trip 2 {sel.trip2 != null ? num(sel.trip2, 1) : '—'}
            </div>
            {sel.kind !== 'reading' && <div className="text-xs text-[#8FB4F5]">Deleting this fill-up also removes its Petrol expense.</div>}
            <button
              className="btn-ghost flex items-center justify-center gap-2"
              onClick={() => {
                deleteFuel(sel.id);
                setSel(null);
              }}
            >
              <I.Trash size={18} /> Delete {sel.kind === 'reading' ? 'reading' : 'fill-up'}
            </button>
          </div>
        )}
      </Sheet>
    </div>
  );
}
````

---

## `src/screens/FuelForm.jsx`

````jsx
import { useState } from 'react';
import { useStore } from '../store';
import { I } from '../components/Icons';
import { Screen, Seg, Modes } from '../components/UI';
import { OUT_MODES } from '../lib/constants';
import { dayLabel, inr, num, todayStr } from '../lib/format';
import { analyse } from '../lib/fuel';

const clean = (v) => v.replace(/[^0-9.]/g, '');

function Num({ label, value, onChange, placeholder, suffix }) {
  return (
    <div>
      <p className="lbl">{label}</p>
      <div className="relative">
        <input
          className="field"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(clean(e.target.value))}
          placeholder={placeholder || '0'}
          aria-label={label}
        />
        {suffix && <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neon-300">{suffix}</span>}
      </div>
    </div>
  );
}

export default function FuelForm({ close, showToast, prefill = {}, prefillAmount }) {
  const { data, addFuel } = useStore();
  const { latest } = analyse(data.fuel);

  const [kind, setKind] = useState(prefill.kind || 'refill');
  const [date, setDate] = useState(prefill.date || todayStr());
  const [odo, setOdo] = useState(prefill.odo || '');
  const [trip1, setTrip1] = useState(prefill.trip1 || '');
  const [trip2, setTrip2] = useState(prefill.trip2 || '');
  const [litres, setLitres] = useState(prefill.litres || '');
  const [amount, setAmount] = useState(prefill.amount || prefillAmount || '');
  const [rate, setRate] = useState(prefill.rate || '');
  const [cutoff, setCutoff] = useState(prefill.cutoff || 'yes');
  const [mode, setMode] = useState('GPay');
  const [notes, setNotes] = useState(prefill.notes || '');

  const isRefill = kind === 'refill';
  const odoN = parseFloat(odo);
  const amt = parseFloat(amount) || 0;
  const l = parseFloat(litres) || 0;
  const r = parseFloat(rate) || 0;

  const rateUsed = r > 0 ? r : amt > 0 && l > 0 ? amt / l : 0;
  const litresFinal = l > 0 ? l : amt > 0 && r > 0 ? amt / r : 0;
  const litresEst = !(l > 0) && litresFinal > 0;

  const conflict = latest && odo !== '' && odoN < latest.odometer;
  const can = odo !== '' && !isNaN(odoN) && (!isRefill || amt > 0);

  const checks = [];
  if (latest && odo !== '' && !isNaN(odoN) && !conflict) {
    const dOdo = odoN - latest.odometer;
    [['Trip 1', trip1, 'trip1'], ['Trip 2', trip2, 'trip2']].forEach(([name, v, k]) => {
      const prev = latest[k] ?? data.fuel.filter((f) => f[k] != null).slice(-1)[0]?.[k];
      if (v === '' || prev == null) return;
      const t = parseFloat(v);
      if (t < prev) checks.push(`${name} looks reset (it was ${num(prev, 1)}). Mention it in notes.`);
      else if (Math.abs(t - prev - dOdo) > 2) checks.push(`${name} moved ${num(t - prev, 1)} km but ODO moved ${num(dOdo, 1)} km.`);
    });
  }

  const save = () => {
    if (!can) return;
    const rec = {
      kind,
      date,
      odometer: odoN,
      trip1: trip1 === '' ? null : parseFloat(trip1),
      trip2: trip2 === '' ? null : parseFloat(trip2),
      notes: notes.trim(),
    };
    if (isRefill) {
      Object.assign(rec, {
        amount: amt,
        litres: litresFinal ? +litresFinal.toFixed(2) : null,
        litresEst,
        rate: rateUsed ? +rateUsed.toFixed(2) : null,
        full: cutoff === 'yes',
        mode,
      });
    }
    addFuel(rec);
    showToast(isRefill ? 'Fill-up saved' : 'Reading saved');
    close();
  };

  return (
    <Screen title={isRefill ? 'Add fill-up' : 'Log reading'} onBack={close}>
      <div className="flex flex-col gap-5">
        <Seg
          value={kind}
          onChange={setKind}
          options={[
            { value: 'refill', label: 'Refill' },
            { value: 'reading', label: 'Reading only' },
          ]}
        />

        <div>
          <p className="lbl">Date</p>
          <label className="field relative flex cursor-pointer items-center gap-2">
            <I.Calendar size={18} />
            {dayLabel(date)}
            <input
              type="date"
              value={date}
              max={todayStr()}
              onChange={(e) => e.target.value && setDate(e.target.value)}
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              aria-label="Date"
            />
          </label>
        </div>

        <div>
          <Num label="ODO (total km)" value={odo} onChange={setOdo} suffix="km" />
          {latest && (
            <p className="m-0 mt-1.5 text-xs text-[#8FB4F5]">
              Last reading: {num(latest.odometer, 1)} km on {dayLabel(latest.date)}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Num label="Trip 1" value={trip1} onChange={setTrip1} suffix="km" />
          <Num label="Trip 2" value={trip2} onChange={setTrip2} suffix="km" />
        </div>
        <p className="m-0 -mt-3 text-xs text-[#8FB4F5]">Trip readings are saved as supporting readings and are never added together.</p>

        {conflict && (
          <div className="rounded-2xl p-3.5 text-sm" style={{ background: 'rgba(59,130,246,.18)', border: '1.5px solid #3B82F6' }}>
            This ODO is lower than the last reading ({num(latest.odometer, 1)} km). Please double-check it. If you save it anyway, it is
            flagged and left out of mileage and distance.
          </div>
        )}
        {checks.map((c) => (
          <div key={c} className="rounded-2xl p-3 text-[13px] text-neon-300" style={{ background: 'rgba(59,130,246,.12)', border: '1px solid rgba(59,130,246,.4)' }}>
            {c}
          </div>
        ))}

        {isRefill && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Num label="Amount paid" value={amount} onChange={setAmount} suffix="₹" />
              <Num label="Fuel filled" value={litres} onChange={setLitres} suffix="L" />
            </div>
            <Num label="Rate per litre (optional)" value={rate} onChange={setRate} suffix="₹/L" placeholder={data.settings.fuelPrice ? `Last: ${data.settings.fuelPrice}` : '0'} />
            {(rateUsed > 0 || litresFinal > 0) && (
              <p className="m-0 -mt-3 text-xs text-neon-300">
                {litresFinal > 0 && `${num(litresFinal, 2)} L${litresEst ? ' (estimated from amount and rate)' : ''}`}
                {litresFinal > 0 && rateUsed > 0 && ' · '}
                {rateUsed > 0 && `${inr(rateUsed, 2)}/L${r > 0 ? '' : ' (amount ÷ litres)'}`}
              </p>
            )}

            <div>
              <p className="lbl">Filling stopped at automatic cut-off?</p>
              <Seg
                value={cutoff}
                onChange={setCutoff}
                options={[
                  { value: 'yes', label: 'Yes' },
                  { value: 'no', label: 'No' },
                ]}
              />
              <p className="m-0 mt-1.5 text-xs text-[#8FB4F5]">
                Only a cut-off refill counts as a full tank. Mileage is calculated between two full-tank refills.
              </p>
            </div>

            <div>
              <p className="lbl">Paid via</p>
              <Modes modes={OUT_MODES} value={mode} onChange={setMode} />
            </div>
          </>
        )}

        <div>
          <p className="lbl">Notes (optional)</p>
          <input className="field" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Reset, correction, anything else" aria-label="Notes" />
        </div>

        <button className="btn" disabled={!can} onClick={save}>
          {conflict ? 'Save anyway (flagged)' : isRefill ? 'Save fill-up' : 'Save reading'}
        </button>
      </div>
    </Screen>
  );
}
````

---

## `src/screens/Reports.jsx`

````jsx
import { useState } from 'react';
import { useStore } from '../store';
import { I } from '../components/Icons';
import { Screen, HBars, Empty } from '../components/UI';
import { addMonths, inr, monthKey, monthLabel, shortMonth, todayStr } from '../lib/format';
import { groupSum, inMonth, lastMonths, totals } from '../lib/stats';

export default function Reports({ close }) {
  const { data } = useStore();
  const [month, setMonth] = useState(monthKey(todayStr()));
  const list = inMonth(data.entries, month);
  const t = totals(list);
  const out = list.filter((e) => e.type === 'out');
  const cats = groupSum(out, (e) => e.category);
  const modes = groupSum(out, (e) => e.mode);
  const trend = lastMonths(data.entries, month, 6);
  const max = Math.max(...trend.flatMap((m) => [m.income, m.spent]), 1);
  const isCurrent = month >= monthKey(todayStr());

  return (
    <Screen title="Reports" onBack={close}>
      <div className="flex flex-col gap-5">
        <div className="flex items-center justify-between">
          <button className="icon-btn" aria-label="Previous month" onClick={() => setMonth(addMonths(month, -1))}>
            <I.ChevL />
          </button>
          <span className="text-base font-bold">{monthLabel(month)}</span>
          <button className="icon-btn" aria-label="Next month" disabled={isCurrent} style={{ opacity: isCurrent ? 0.35 : 1 }} onClick={() => setMonth(addMonths(month, 1))}>
            <I.ChevR />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          {[
            ['Income', inr(t.income)],
            ['Spent', inr(t.spent)],
            ['Saved', (t.balance < 0 ? '−' : '') + inr(Math.abs(t.balance))],
          ].map(([k, v]) => (
            <div key={k} className="glass rounded-2xl p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-neon-300">{k}</div>
              <div className="mt-1 text-[15px] font-bold">{v}</div>
            </div>
          ))}
        </div>

        <section>
          <p className="lbl">Spending by category</p>
          {cats.length ? (
            <div className="glass rounded-2xl p-4">
              <HBars rows={cats} total={t.spent} format={(v) => inr(v)} />
            </div>
          ) : (
            <Empty>No spending this month.</Empty>
          )}
        </section>

        <section>
          <p className="lbl">Spending by payment mode</p>
          {modes.length ? (
            <div className="glass rounded-2xl p-4">
              <HBars rows={modes} total={t.spent} format={(v) => inr(v)} />
            </div>
          ) : (
            <Empty>Nothing to show yet.</Empty>
          )}
        </section>

        <section>
          <p className="lbl">Income vs spent · 6 months</p>
          <div className="glass rounded-2xl p-4">
            <div className="flex h-40 items-end gap-3">
              {trend.map((m) => (
                <div key={m.key} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1.5">
                  <div className="flex h-full w-full items-end justify-center gap-1">
                    <div className="w-1/2 rounded-t-md" style={{ height: `${(m.income / max) * 100}%`, minHeight: m.income ? 4 : 2, background: '#7DB2FF', boxShadow: '0 0 10px rgba(125,178,255,.6)' }} />
                    <div className="w-1/2 rounded-t-md" style={{ height: `${(m.spent / max) * 100}%`, minHeight: m.spent ? 4 : 2, background: '#1746A2', border: '1px solid #3B82F6', boxShadow: '0 0 10px rgba(59,130,246,.6)' }} />
                  </div>
                  <span className="text-[10px] text-[#8FB4F5]">{shortMonth(m.key)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex justify-center gap-5 text-[11px] text-neon-300">
              <span className="flex items-center gap-1.5"><i className="block h-2 w-2 rounded-sm" style={{ background: '#7DB2FF' }} />Income</span>
              <span className="flex items-center gap-1.5"><i className="block h-2 w-2 rounded-sm" style={{ background: '#1746A2', border: '1px solid #3B82F6' }} />Spent</span>
            </div>
          </div>
        </section>
      </div>
    </Screen>
  );
}
````

---

## `src/screens/Settings.jsx`

````jsx
import { useEffect, useRef, useState } from 'react';
import { useStore } from '../store';
import { I } from '../components/Icons';
import { Screen, Sheet } from '../components/UI';
import { todayStr } from '../lib/format';

let deferredPrompt = null;
if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });
}

export default function Settings({ close, showToast }) {
  const { data, importData, resetData } = useStore();
  const fileRef = useRef(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [canInstall, setCanInstall] = useState(!!deferredPrompt);

  useEffect(() => setCanInstall(!!deferredPrompt), []);

  const exportData = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-tracker-backup-${todayStr()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup downloaded');
  };

  const onFile = async (e) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    try {
      const obj = JSON.parse(await f.text());
      if (!Array.isArray(obj.entries)) throw new Error('bad');
      importData(obj);
      showToast('Backup restored');
    } catch {
      showToast('Not a valid backup file');
    }
  };

  const install = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    setCanInstall(false);
  };

  const Row = ({ icon, label, sub, onClick }) => (
    <button onClick={onClick} className="glass flex w-full items-center gap-3 rounded-2xl p-4 text-left text-neon-50">
      <span className="text-neon-300">{icon}</span>
      <span className="flex-1">
        <span className="block text-[15px] font-semibold">{label}</span>
        {sub && <span className="block text-xs text-[#8FB4F5]">{sub}</span>}
      </span>
    </button>
  );

  return (
    <Screen title="Settings" onBack={close}>
      <div className="flex flex-col gap-3">
        <p className="lbl">Your data</p>
        <p className="m-0 mb-1 text-[13px] text-[#8FB4F5]">
          Everything is stored only on this device. Download a backup now and then, and before switching phones.
        </p>
        <Row icon={<I.Download />} label="Download backup" sub="Saves a .json file" onClick={exportData} />
        <Row icon={<I.Upload />} label="Restore from backup" sub="Replaces the data on this device" onClick={() => fileRef.current?.click()} />
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={onFile} />

        {canInstall && (
          <>
            <p className="lbl mt-3">App</p>
            <Row icon={<I.Home />} label="Install app" sub="Add it to your home screen" onClick={install} />
          </>
        )}

        <p className="lbl mt-3">Danger zone</p>
        <Row icon={<I.Trash />} label="Erase all data" sub="Entries, loans and fuel logs" onClick={() => setConfirmReset(true)} />
      </div>

      <Sheet open={confirmReset} onClose={() => setConfirmReset(false)} title="Erase all data?">
        <div className="flex flex-col gap-3">
          <p className="m-0 text-sm text-neon-300">This cannot be undone. Download a backup first if you might need it.</p>
          <button
            className="btn-ghost"
            onClick={() => {
              resetData();
              setConfirmReset(false);
              showToast('All data erased');
            }}
          >
            Yes, erase everything
          </button>
        </div>
      </Sheet>
    </Screen>
  );
}
````

---

## `README.md`

````md
# Expense Tracker

A dark, neon-blue expense tracker built as an installable phone web app (PWA).
Income and spending, payment modes (GPay, PhonePe, Paytm, BHIM, Cash, Card, Bank),
loan EMIs, and a Fuel section with mileage tracking. React + Vite + Tailwind.
No backend and no login: data is stored on the device you use.

## Run on your laptop

```bash
npm install
npm run dev
```

Open the local address it prints (usually http://localhost:5173). `npm run dev` also
shows a Network address, so you can open the same app on your phone over Wi-Fi to try it.

## Put it on GitHub and Vercel

```bash
git init
git add .
git commit -m "Expense tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/expense-tracker.git
git push -u origin main
```

Then in Vercel: **Add New → Project → import the repo → Deploy**.
Vercel detects Vite automatically (build command `npm run build`, output `dist`).

## Install on your phone

Open your Vercel link in Chrome, tap the menu (⋮) and choose **Install app** / **Add to Home screen**.
It then opens like a normal app and works offline.

## Your data

- Stored in the browser on each device. The phone and the laptop each have their own data.
- Clearing Chrome's site data erases it. Use **Home → ⚙ Settings → Download backup** regularly,
  and **Restore from backup** to move data to another device.

## What is inside

| Tab | What it does |
| --- | --- |
| Home | Month balance, income, spent, EMI due alerts, top categories, recent entries, Reports link |
| History | Month by month, filter In / Out, search, tap an entry to delete |
| Add | In / Out toggle, amount, category, payment mode, date, note |
| Loans | Lender, total, EMI, due day, how you pay, progress, "Mark EMI paid" (also logs an expense) |
| Fuel | Fill-ups and readings, mileage, weekly and monthly reports |

## Fuel rules (from the Yamaha Ray ZR tracking plan)

- Mileage uses the full-tank-to-full-tank method. A refill that ends at automatic cut-off is a full-tank reference.
- Mileage = ODO difference between two full-tank refills ÷ litres added since (partial refills in between are included).
- ODO is the main distance. Trip 1 and Trip 2 are stored as supporting readings and are never added together.
- Rate per litre is the pump rate if you enter it, otherwise amount ÷ litres. Litres estimated from amount and rate are labelled "est.".
- An ODO lower than an earlier reading is flagged and left out of the calculations, not silently corrected.
- Trip meter resets are detected and flagged.
- The monthly report shows opening and closing ODO, distance, every refill, confirmed spend, litres,
  each completed interval, average mileage (total distance ÷ total litres), latest trips, the next reference point and notes.

The vehicle name shown on the Fuel screen is in `src/lib/constants.js` (`VEHICLE`).
The one-tap "Start from my 2 Dec 2026 fill-up" button uses `src/lib/baseline.js` and can be deleted.

## Project layout

```
src/
  App.jsx            screens, tab bar, overlays
  store.jsx          data + localStorage
  lib/               formatting, stats, loans, fuel logic
  components/        icons, tab bar, shared UI
  screens/           Home, Add, History, Loans, Fuel, Reports, Settings, forms
public/              manifest, service worker, icons
```

## Ideas for later

Cloud sync (e.g. Supabase) so phone and laptop share data, recurring entries (rent, EMI),
per-category monthly budgets, custom categories.
````
