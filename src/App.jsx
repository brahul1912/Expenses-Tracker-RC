import { useCallback, useEffect, useMemo, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import Cropper from 'react-easy-crop';
import { Bike, Briefcase, Bus, CalendarDays, Car, ChevronLeft, ChevronRight, Download, Ellipsis, Fuel, Gift, HeartPulse, House, Laptop, LayoutGrid, LogOut, Plus, Receipt, Search, Settings, Shield, ShoppingBag, UserRound, Users, Utensils, Banknote, ChartNoAxesColumn, CirclePlus, List, X } from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;
const money = (n) => { const v = Number(n || 0); const a = Math.abs(v); const s = '₹' + a.toLocaleString('en-IN', { minimumFractionDigits: a % 1 ? 2 : 0, maximumFractionDigits: 2 }); return v < 0 ? '−' + s : s; };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const monthKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
const niceMonth = (key) => new Date(`${key}-01T12:00:00`).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
const toBase64 = (file) => new Promise((resolve, reject) => { const r = new FileReader(); r.onload = () => resolve(r.result); r.onerror = reject; r.readAsDataURL(file); });
const xml = (value) => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
const column = (n) => { let out = ''; for (; n; n = Math.floor((n - 1) / 26)) out = String.fromCharCode(65 + (n - 1) % 26) + out; return out; };
function sheetXml(rows) {
  const body = rows.map((row, ri) => `<row r="${ri + 1}">${row.map((value, ci) => {
    const ref = `${column(ci + 1)}${ri + 1}`;
    return typeof value === 'number' && Number.isFinite(value) ? `<c r="${ref}"><v>${value}</v></c>` : `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xml(value)}</t></is></c>`;
  }).join('')}</row>`).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetData>${body}</sheetData></worksheet>`;
}
function zipStore(files) {
  const enc = new TextEncoder(); const local = []; const central = []; let offset = 0;
  const crc32 = (bytes) => { let c = 0xffffffff; for (const b of bytes) { c ^= b; for (let k = 0; k < 8; k++) c = (c & 1) ? (c >>> 1) ^ 0xedb88320 : c >>> 1; } return (c ^ 0xffffffff) >>> 0; };
  const header = (size, fn) => { const a = new Uint8Array(size); const v = new DataView(a.buffer); fn(v); return a; };
  for (const [path, value] of files) {
    const name = enc.encode(path); const data = enc.encode(value); const crc = crc32(data);
    const lh = header(30, v => { v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0,true);v.setUint16(8,0,true);v.setUint32(14,crc,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,name.length,true);v.setUint16(28,0,true); });
    local.push(lh,name,data);
    const ch = header(46, v => { v.setUint32(0,0x02014b50,true);v.setUint16(4,20,true);v.setUint16(6,20,true);v.setUint16(8,0,true);v.setUint16(10,0,true);v.setUint32(16,crc,true);v.setUint32(20,data.length,true);v.setUint32(24,data.length,true);v.setUint16(28,name.length,true);v.setUint16(30,0,true);v.setUint16(32,0,true);v.setUint16(34,0,true);v.setUint16(36,0,true);v.setUint32(38,0,true);v.setUint32(42,offset,true); });
    central.push(ch,name); offset += lh.length + name.length + data.length;
  }
  const centralSize = central.reduce((sum, part) => sum + part.length, 0); const count = files.length;
  const end = header(22, v => { v.setUint32(0,0x06054b50,true);v.setUint16(4,0,true);v.setUint16(6,0,true);v.setUint16(8,count,true);v.setUint16(10,count,true);v.setUint32(12,centralSize,true);v.setUint32(16,offset,true);v.setUint16(20,0,true); });
  return new Blob([...local,...central,end], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
async function cropImage(imageSrc, crop) {
  const img = new Image(); img.src = imageSrc; await new Promise((resolve, reject) => { img.onload = resolve; img.onerror = reject; });
  const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 512;
  canvas.getContext('2d').drawImage(img, crop.x, crop.y, crop.width, crop.height, 0, 0, 512, 512);
  return new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.88));
}
async function adminRequest(session, body, method = 'POST') {
  const res = await fetch('/api/admin/users', { method, headers: { 'content-type': 'application/json', authorization: `Bearer ${session.access_token}` }, ...(method === 'GET' ? {} : { body: JSON.stringify(body) }) });
  const data = await res.json(); if (!res.ok) throw new Error(data.error || 'Request failed'); return data;
}


export default function App() {
  const [session, setSession] = useState(null); const [booting, setBooting] = useState(true); const [profile, setProfile] = useState(null);
  const [section, setSection] = useState('add'); const [month, setMonth] = useState(monthKey()); const [entries, setEntries] = useState([]); const [vehicle, setVehicle] = useState(null); const [fuel, setFuel] = useState([]);
  const [modal, setModal] = useState(''); const [notice, setNotice] = useState(''); const [busy, setBusy] = useState(false); const [screen, setScreen] = useState(''); const [selected, setSelected] = useState(null);
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [authMode, setAuthMode] = useState('signin'); const [loginError, setLoginError] = useState('');

  useEffect(() => {
    if (!supabase) { setBooting(false); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setBooting(false); });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  const load = useCallback(async () => {
    if (!supabase || !session) return;
    const [p, e, v] = await Promise.all([
      supabase.from('profiles').select('id,display_name,avatar_path,role').eq('id', session.user.id).single(),
      supabase.from('expenses').select('*').eq('user_id', session.user.id).order('occurred_on', { ascending: false }),
      supabase.from('vehicles').select('*').eq('user_id', session.user.id).maybeSingle(),
    ]);
    if (p.data) {
      let nextProfile = p.data;
      if (session.user.email?.toLowerCase() === (import.meta.env.VITE_INITIAL_ADMIN_EMAIL || '').toLowerCase()) {
        try { const status = await adminRequest(session, { action: 'bootstrap' }); nextProfile = { ...nextProfile, role: status.role }; } catch { /* already initialized, or admin endpoint awaits deployment config */ }
      }
      setProfile(nextProfile);
    }
    setEntries(e.data || []); setVehicle(v.data || null);
    const { data: fuelRows } = await supabase.from('fuel_logs').select('*').eq('user_id', session.user.id).order('occurred_on', { ascending: false }); setFuel(fuelRows || []);
  }, [session]);
  useEffect(() => { load(); }, [load]);

  const list = useMemo(() => entries.filter((e) => e.occurred_on?.startsWith(month)), [entries, month]);
  const income = list.filter((e) => e.kind === 'income').reduce((s, e) => s + Number(e.amount), 0);
  const spent = list.filter((e) => e.kind === 'expense').reduce((s, e) => s + Number(e.amount), 0);
  const categories = useMemo(() => Object.entries(list.filter((e) => e.kind === 'expense').reduce((m, e) => { m[e.category] = (m[e.category] || 0) + Number(e.amount); return m; }, {})).sort((a, b) => b[1] - a[1]), [list]);
  const toast = (msg) => { setNotice(msg); setTimeout(() => setNotice(''), 1800); };

  async function signIn(e) {
    e.preventDefault(); setBusy(true); setLoginError('');
    const result = authMode === 'signin'
      ? await supabase.auth.signInWithPassword({ email, password })
      : authMode === 'signup'
        ? await supabase.auth.signUp({ email, password, options: { data: { display_name: email.split('@')[0] } } })
        : await supabase.auth.resetPasswordForEmail(email);
    setBusy(false);
    if (result.error) setLoginError(result.error.message);
    else if (authMode === 'reset') setLoginError('Password reset link sent. Check your inbox.');
    else if (authMode === 'signup') setLoginError('Admin account created. Check your inbox to confirm the email, then sign in.');
  }
  async function addEntry(entry) {
    const { data, error } = await supabase.from('expenses').insert({ ...entry, user_id: session.user.id }).select().single();
    if (error) throw error; setEntries((all) => [data, ...all]); toast('Saved to your private account');
  }
  async function removeEntry(id) { const { error } = await supabase.from('expenses').delete().eq('id', id); if (error) return toast(error.message); setEntries((all) => all.filter((x) => x.id !== id)); toast('Entry deleted'); }
  function exportMonth() {
    const transactions = [['Date','Type','Category','Amount (INR)','Payment method','Note'], ...list.map((e) => [e.occurred_on,e.kind,e.category,Number(e.amount),e.payment_method,e.note])];
    const summary = [['Monthly summary',niceMonth(month)],['Income (INR)',income],['Expenses (INR)',spent],['Net (INR)',income-spent],[],['Category','Spent (INR)'],...categories];
    const files = [
      ['[Content_Types].xml','<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>'],
      ['_rels/.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml','<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Transactions" sheetId="1" r:id="rId1"/><sheet name="Monthly summary" sheetId="2" r:id="rId2"/></sheets></workbook>'],
      ['xl/_rels/workbook.xml.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/></Relationships>'],
      ['xl/worksheets/sheet1.xml',sheetXml(transactions)],['xl/worksheets/sheet2.xml',sheetXml(summary)],
    ];
    const blob=zipStore(files);const link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download=`expenses-${month}.xlsx`;link.click();URL.revokeObjectURL(link.href);
  }

  if (booting) return <div className="loading"><div className="loading-logo"><img src="/expenso-icon.svg" alt="Expenso" /></div><div className="spinner" aria-hidden="true" /><span>Opening your private workspace…</span></div>;
  if (!supabase) return <SetupScreen />;
  if (!session) return <AuthScreen {...{ email, setEmail, password, setPassword, authMode, setAuthMode, loginError, setLoginError, busy, signIn }} />;

  const admin = profile?.role === 'admin';
  const go = (id) => { setSection(id); setScreen(''); window.scrollTo(0, 0); };
  const sameMonth = (m) => entries.filter((e) => e.occurred_on?.startsWith(m));

  return <div className="app authed">
    {section === 'home' && <Home month={month} income={income} spent={spent} categories={categories} entries={list} onSettings={() => setScreen('settings')} onReports={() => go('reports')} onHistory={() => go('history')} onSelect={setSelected} />}
    {section === 'history' && <History month={month} setMonth={setMonth} entries={list} income={income} spent={spent} onPickMonth={() => setModal('month')} onSelect={setSelected} />}
    {section === 'add' && <AddEntry onSave={addEntry} />}
    {section === 'reports' && <Reports month={month} setMonth={setMonth} entries={entries} exportMonth={exportMonth} />}
    {section === 'fuel' && <FuelPanel vehicle={vehicle} fuel={fuel} session={session} setVehicle={setVehicle} reload={load} toast={toast} onEditVehicle={() => setScreen('profile')} />}

    <nav className="tabbar" aria-label="Main">
      <div className="side-brand"><Brand /></div>
      {[['home', 'Home', LayoutGrid], ['history', 'History', List], ['add', 'Add', CirclePlus], ['reports', 'Reports', ChartNoAxesColumn], ['fuel', 'Fuel', Fuel]].map(([id, label, Icon]) =>
        <button key={id} className={'tab' + (section === id ? ' on' : '')} onClick={() => go(id)} aria-current={section === id ? 'page' : undefined}>
          <Icon size={24} strokeWidth={id === 'add' ? 2.2 : 1.8} />{label}
        </button>)}
    </nav>

    {screen === 'settings' && <Screen title="Settings" onBack={() => setScreen('')}>
      <div className="glass row card" style={{ gap: 14 }}>
        <Avatar profile={profile} size={52} />
        <div className="grow"><div style={{ fontSize: 17, fontWeight: 700 }}>{profile?.display_name || session.user.email?.split('@')[0]}</div><div className="cap">{admin ? 'Administrator' : 'Personal account'} · {session.user.email}</div></div>
      </div>
      <div className="stack">
        <ActionRow icon={<UserRound size={22} />} title="Profile & vehicle" caption="Name, photo, vehicle, password" onClick={() => setScreen('profile')} />
        <ActionRow icon={<Download size={22} />} title="Export to Excel" caption={`${niceMonth(month)} · transactions and summary`} onClick={exportMonth} />
        {admin && <ActionRow icon={<Users size={22} />} title="Team accounts" caption="Invite and manage members" onClick={() => setScreen('team')} />}
        <ActionRow icon={<LogOut size={22} />} title="Sign out" caption="You can sign back in anytime" onClick={() => supabase.auth.signOut()} />
      </div>
      <div className="note"><Shield size={15} /> Your account is yours. Other members can’t see your transactions.</div>
    </Screen>}
    {screen === 'profile' && <ProfileScreen profile={profile} vehicle={vehicle} session={session} onClose={() => setScreen('')} onSaved={load} onSignOut={() => supabase.auth.signOut()} />}
    {screen === 'team' && admin && <TeamScreen session={session} toast={toast} onBack={() => setScreen('settings')} />}

    <Sheet open={!!selected} onClose={() => setSelected(null)}>
      {selected && <>
        <div className="row"><span className="tile-lg"><CatIcon cat={selected.category} /></span><div className="grow"><div style={{ fontSize: 17, fontWeight: 700 }}>{selected.category}</div><div className="cap">{selected.kind === 'income' ? 'Income' : 'Expense'}</div></div></div>
        <div className="big" style={{ margin: 0, color: selected.kind === 'income' ? '#FFFFFF' : '#FF5C6C' }}>{selected.kind === 'income' ? '+' : '−'}{money(selected.amount)}</div>
        <div className="cap" style={{ fontSize: 14 }}>{[fullDate(selected.occurred_on), selected.payment_method, selected.note].filter(Boolean).join(' · ')}</div>
        <button className="btn-ghost block" onClick={async () => { await removeEntry(selected.id); setSelected(null); }}>Delete entry</button>
      </>}
    </Sheet>
    <Sheet open={modal === 'month'} onClose={() => setModal('')} title="Choose a month"><MonthPicker value={month} onSelect={(m) => { setMonth(m); setModal(''); }} /></Sheet>
    {notice && <div className="toast" role="status">{notice}</div>}
  </div>;
}

/* ---------- shared bits ---------- */
const fullDate = (d) => d ? new Date(`${d}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const shortDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
const compact = (v) => v >= 100000 ? `₹${(v / 100000).toFixed(1).replace('.0', '')}L` : v >= 1000 ? `₹${(v / 1000).toFixed(1).replace('.0', '')}k` : `₹${Math.round(v)}`;

const CAT = { Food: Utensils, Transport: Bus, Fuel: Fuel, Home: House, Shopping: ShoppingBag, Bills: Receipt, Health: HeartPulse, Travel: Car, Salary: Banknote, Loan: Banknote, Freelance: Laptop, Business: Briefcase, Gift: Gift, Other: Ellipsis };
function CatIcon({ cat, size = 22 }) { const C = CAT[cat] || Ellipsis; return <C size={size} strokeWidth={1.8} />; }

function Brand() { return <div className="brand"><img className="brand-mark" src="/expenso-icon.svg" alt="" /><span>Expenso</span></div>; }
function Seg({ value, options, onChange, small }) {
  return <div className={'glass seg' + (small ? ' small' : '')} style={{ gridTemplateColumns: `repeat(${options.length},1fr)` }}>
    {options.map((o) => <button key={String(o.value)} type="button" className={(o.value === value ? 'on' : '') + (o.white ? ' white' : '')} onClick={() => onChange(o.value)}>{o.label}</button>)}
  </div>;
}
function Modes({ modes, value, onChange }) {
  return <div className="pays">{modes.map((m) => <button type="button" key={m.value} className={'pay' + (m.value === value ? ' on' : '')} onClick={() => onChange(m.value)}><i />{m.label}</button>)}</div>;
}
function Screen({ title, onBack, right, children }) {
  return <div className="screen"><div className="wrap"><div className="screen-head"><button className="icon-btn" aria-label="Back" onClick={onBack}><ChevronLeft size={20} /></button><h1>{title}</h1>{right}</div>{children}</div></div>;
}
function Sheet({ open, onClose, title, children }) {
  if (!open) return null;
  return <div className="backdrop" onClick={onClose}><div className="sheet" role="dialog" onClick={(e) => e.stopPropagation()}>{title && <h2>{title}</h2>}{children}</div></div>;
}
function ActionRow({ icon, title, caption, onClick }) {
  return <button className="glass link-row" onClick={onClick}><span className="ico">{icon}</span><span className="grow">{title}<small>{caption}</small></span><span className="chev"><ChevronRight size={18} /></span></button>;
}
function Empty({ title, children }) { return <div className="glass empty">{title && <b>{title}</b>}{children}</div>; }
function Stat({ label, value, sub, small }) { return <div className={'glass stat' + (small ? ' sm' : '')}><div className="k">{label}</div><div className="v">{value}</div>{sub && <div className="c">{sub}</div>}</div>; }
function HBars({ rows, total }) {
  return <div className="stack" style={{ gap: 14 }}>{rows.map(([k, v]) => <div className="hbar" key={k}><div className="top"><b>{k}</b><span>{money(v)} · {total ? Math.round(v / total * 100) : 0}%</span></div><div className="track"><i style={{ width: `${total ? v / total * 100 : 0}%` }} /></div></div>)}</div>;
}
function BarChart({ items }) {
  const max = Math.max(...items.map((i) => i.value), 0);
  return <div className="bars">{items.map((it) => { const h = max && it.value ? Math.max(6, it.value / max * 100) : 0; return <div className="col" key={it.label}><span className="val">{it.value ? compact(it.value) : ''}</span><div className={'bar' + (it.value ? '' : ' empty-bar')} style={it.value ? { height: `${h}%` } : undefined} /><span className="x">{it.label}</span></div>; })}</div>;
}
function EntryRow({ e, onClick, showDate = true }) {
  const isIn = e.kind === 'income';
  const body = <>
    <span className="tile"><CatIcon cat={e.category} /></span>
    <span className="mid"><span className="t" style={{ display: 'block' }}>{e.category}</span><span className="s" style={{ display: 'block' }}>{[e.note, e.payment_method, showDate ? shortDate(e.occurred_on) : null].filter(Boolean).join(' · ')}</span></span>
    <span className={'amt ' + (isIn ? 'in' : 'out')}>{isIn ? '+' : '−'}{money(e.amount)}</span>
  </>;
  return onClick ? <button className="glass entry" onClick={onClick}>{body}</button> : <div className="glass entry">{body}</div>;
}
function Avatar({ profile, size = 36 }) {
  const [url, setUrl] = useState('');
  useEffect(() => { let live = true; if (supabase && profile?.avatar_path) supabase.storage.from('avatars').createSignedUrl(profile.avatar_path, 1800).then(({ data }) => { if (live) setUrl(data?.signedUrl || ''); }); return () => { live = false; }; }, [profile?.avatar_path]);
  return url ? <img className="avatar" width={size} height={size} src={url} alt="Profile" /> : <span className="avatar avatar-fallback" style={{ width: size, height: size, fontSize: size * 0.4 }}>{(profile?.display_name || 'U').trim().slice(0, 1).toUpperCase()}</span>;
}
function MonthPicker({ value, onSelect }) {
  const [year, setYear] = useState(Number(value.slice(0, 4)));
  return <><div className="year-picker"><button className="icon-btn" aria-label="Previous year" onClick={() => setYear(year - 1)}><ChevronLeft size={18} /></button><b>{year}</b><button className="icon-btn" aria-label="Next year" onClick={() => setYear(year + 1)}><ChevronRight size={18} /></button></div>
    <div className="month-grid">{Array.from({ length: 12 }, (_, i) => `${year}-${String(i + 1).padStart(2, '0')}`).map((m) => <button key={m} className={'pay' + (m === value ? ' on' : '')} onClick={() => onSelect(m)}>{new Date(`${m}-01T12:00:00`).toLocaleDateString('en-IN', { month: 'short' })}</button>)}</div></>;
}
function Field({ label, children }) { return <label className="field-label"><span>{label}</span>{children}</label>; }

/* ---------- signed-out screens ---------- */
function SetupScreen() {
  return <div className="app"><div className="wrap center-page"><Brand />
    <div className="glass auth-card"><div className="lbl" style={{ margin: 0 }}>One-time setup</div><h2>Connect your Supabase project</h2>
      <p className="cap" style={{ fontSize: 14, lineHeight: 1.6 }}>Add the project URL and public anon key to a local <code>.env.local</code> file, then restart the dev server.</p>
      <p className="cap" style={{ fontSize: 14 }}>1 · Copy <code>.env.example</code> to <code>.env.local</code>.</p>
      <p className="cap" style={{ fontSize: 14 }}>2 · Set <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code>.</p>
      <p className="cap" style={{ fontSize: 14 }}>3 · Run the SQL migration in your Supabase project.</p>
      <div className="note"><Shield size={15} /> Never put a Supabase secret key in a <code>VITE_</code> variable.</div></div></div></div>;
}
function AuthScreen({ email, setEmail, password, setPassword, authMode, setAuthMode, loginError, setLoginError, busy, signIn }) {
  return <div className="app"><div className="wrap center-page" style={{ gap: 28 }}>
    <Brand />
    <form className="glass auth-card" onSubmit={signIn}>
      <div><div className="lbl" style={{ margin: '0 0 6px' }}>Welcome back</div><h2>{authMode === 'reset' ? 'Reset your password' : 'Sign in to Expenso'}</h2><p className="cap" style={{ marginTop: 6, fontSize: 13 }}>{authMode === 'reset' ? 'We’ll email you a secure reset link.' : 'Your finances are private to your account.'}</p></div>
      <Field label="Email address"><input className="field" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" /></Field>
      {authMode === 'signin' && <Field label="Password"><input className="field" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="Enter your password" /></Field>}
      {loginError && <div className="form-message">{loginError}</div>}
      <button className="btn" disabled={busy}>{busy ? 'Please wait…' : authMode === 'reset' ? 'Send reset link' : 'Sign in'}</button>
      <button type="button" className="text-btn" onClick={() => { setAuthMode(authMode === 'signin' ? 'reset' : 'signin'); setLoginError(''); }}>{authMode === 'signin' ? 'Forgot password?' : 'Back to sign in'}</button>
      <div className="note"><Shield size={15} /> Other members can’t see your transactions.</div>
    </form></div></div>;
}

/* ---------- main tabs ---------- */
function Home({ month, income, spent, categories, entries, onSettings, onReports, onHistory, onSelect }) {
  const recent = entries.slice(0, 5);
  return <div className="wrap wide">
    <div className="head"><div><h1 className="title">Overview</h1><div className="sub">{niceMonth(month)}</div></div><button className="icon-btn" aria-label="Settings" onClick={onSettings}><Settings size={20} /></button></div>
    <div className="cols"><div className="col">
    <div className="hero"><div className="lbl" style={{ margin: 0 }}>Balance this month</div><div className="big">{money(income - spent)}</div>
      <div className="inner-grid"><div className="inner"><div className="lbl" style={{ margin: 0, fontSize: 11 }}>Income</div><div className="v in">+{money(income)}</div></div><div className="inner"><div className="lbl" style={{ margin: 0, fontSize: 11 }}>Spent</div><div className="v out">−{money(spent)}</div></div></div></div>
    <button className="glass link-row" onClick={onReports}><span className="ico"><ChartNoAxesColumn size={22} strokeWidth={1.8} /></span><span className="grow">Reports &amp; trends</span><span className="chev"><ChevronRight size={18} /></span></button>
    <div><div className="lbl">Where it went</div>{categories.length ? <div className="glass card"><HBars rows={categories.slice(0, 4)} total={spent} /></div> : <Empty>Add an expense and your categories will appear here.</Empty>}</div>
    </div><div className="col">
    <div><div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}><div className="lbl" style={{ margin: 0 }}>Recent</div><button className="red-link" onClick={onHistory}>See all</button></div>
      {recent.length ? <div className="stack">{recent.map((e) => <EntryRow key={e.id} e={e} onClick={() => onSelect(e)} />)}</div> : <Empty title="No entries yet">Tap Add to record your first one.</Empty>}</div>
    </div></div>
  </div>;
}

function History({ month, setMonth, entries, income, spent, onPickMonth, onSelect }) {
  const [q, setQ] = useState(''); const [f, setF] = useState('all');
  const move = (d) => { const [y, m] = month.split('-').map(Number); setMonth(monthKey(new Date(y, m - 1 + d, 1, 12))); };
  const shown = entries.filter((e) => (f === 'all' || (f === 'income' ? e.kind === 'income' : e.kind === 'expense')) && (!q || `${e.category} ${e.note || ''} ${e.payment_method || ''}`.toLowerCase().includes(q.toLowerCase())));
  const days = Object.entries(shown.reduce((m, e) => { (m[e.occurred_on] ||= []).push(e); return m; }, {})).sort((a, b) => b[0].localeCompare(a[0]));
  return <div className="wrap">
    <h1 className="title">History</h1>
    <div className="month-switch"><button className="icon-btn" aria-label="Previous month" onClick={() => move(-1)}><ChevronLeft size={20} /></button><button className="name" onClick={onPickMonth}>{niceMonth(month)}</button><button className="icon-btn" aria-label="Next month" onClick={() => move(1)}><ChevronRight size={20} /></button></div>
    <div className="search"><Search size={18} /><input className="field" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search category, note, payment" /></div>
    <div className="row" style={{ gap: 8 }}>
      {[['all', 'All'], ['income', 'Income'], ['expense', 'Spent']].map(([v, l]) => <button key={v} className={'chip' + (f === v ? ' on' : '')} onClick={() => setF(v)}>{l}</button>)}
      <span className="cap grow" style={{ textAlign: 'right', lineHeight: 1.4 }}>+{money(income)}<br />−{money(spent)}</span>
    </div>
    {days.length ? days.map(([d, rows]) => <div className="stack" key={d}><div className="day-label">{new Date(`${d}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</div>{rows.map((e) => <EntryRow key={e.id} e={e} showDate={false} onClick={() => onSelect(e)} />)}</div>) : <Empty title="Nothing here">No entries match for {niceMonth(month)}.</Empty>}
  </div>;
}

const OUT_CATS = ['Food', 'Transport', 'Fuel', 'Home', 'Shopping', 'Bills', 'Health', 'Travel', 'Loan', 'Other'];
const IN_CATS = ['Salary', 'Freelance', 'Business', 'Gift', 'Loan', 'Other'];
const OUT_MODES = [{ value: 'GPay', label: 'GPay' }, { value: 'PhonePe', label: 'PhonePe' }, { value: 'BHIM', label: 'BHIM' }, { value: 'Paytm', label: 'Paytm' }, { value: 'Cash', label: 'Cash' }, { value: 'Other', label: 'Other' }];
const FUEL_MODES = [{ value: 'GPay', label: 'GPay' }, { value: 'PhonePe', label: 'PhonePe' }, { value: 'BHIM', label: 'BHIM' }, { value: 'Paytm', label: 'Paytm' }, { value: 'Cash', label: 'Cash' }];

function AddEntry({ onSave }) {
  const [kind, setKind] = useState('expense'); const [amount, setAmount] = useState(''); const [category, setCategory] = useState('Food'); const [date, setDate] = useState(today());
  const [method, setMethod] = useState('GPay'); const [note, setNote] = useState(''); const [error, setError] = useState(''); const [saving, setSaving] = useState(false);
  const isIn = kind === 'income'; const cats = isIn ? IN_CATS : OUT_CATS;
  const dateLabel = date === today() ? `Today, ${shortDate(date)}` : shortDate(date);
  async function submit(e) {
    e.preventDefault(); setError(''); setSaving(true);
    try { await onSave({ kind, amount: Number(amount), category, payment_method: method, occurred_on: date, note }); setAmount(''); setNote(''); }
    catch (ex) { setError(ex.message); } finally { setSaving(false); }
  }
  return <form className="wrap add-entry" onSubmit={submit}>
    <div className="head"><h1 className="title">Add entry</h1><label className="glass date-chip"><CalendarDays size={16} />{dateLabel}<input type="date" value={date} onChange={(e) => e.target.value && setDate(e.target.value)} aria-label="Date" /></label></div>
    <Seg value={kind} onChange={(k) => { setKind(k); setCategory(k === 'income' ? 'Salary' : 'Food'); }} options={[{ value: 'expense', label: 'Out' }, { value: 'income', label: 'In', white: true }]} />
    <div><div className="lbl">Amount</div><div className="amount"><span className="cur">₹</span><input inputMode="decimal" value={amount} onChange={(e) => { const v = e.target.value; if (/^\d*\.?\d{0,2}$/.test(v)) setAmount(v); }} placeholder="0" aria-label="Amount" /></div></div>
    <div><div className="lbl">{isIn ? 'Income type' : 'Spent on'}</div><div className={'cats' + (isIn ? ' three' : '')}>{cats.map((c) => <button type="button" key={c} className={'cat' + (c === category ? ' on' : '')} onClick={() => setCategory(c)}><CatIcon cat={c} />{c}</button>)}</div></div>
    <div><div className="lbl">{isIn ? 'Received via' : 'Paid via'}</div><Modes modes={OUT_MODES} value={method} onChange={setMethod} /></div>
    <input className="field" value={note} onChange={(e) => setNote(e.target.value)} placeholder={category === 'Freelance' ? 'Client name (optional)' : 'Add a note (optional)'} aria-label="Note" />
    {error && <div className="form-message">{error}</div>}
    <button className="btn" disabled={saving || !(Number(amount) > 0)}>{saving ? 'Saving…' : isIn ? 'Save income' : 'Save expense'}</button>
  </form>;
}

function Reports({ month, setMonth, entries, exportMonth }) {
  const [period, setPeriod] = useState('day');
  const [anchor, setAnchor] = useState(today());
  const recentMonths = Array.from({ length: 6 }, (_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - (5 - i)); return monthKey(d); });
  const monthParts = month.split('-').map(Number);
  const start = period === 'month' ? new Date(monthParts[0], monthParts[1] - 1, 1, 12) : new Date(`${anchor}T12:00:00`);
  if (period === 'week') start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  const end = new Date(start);
  if (period === 'week') end.setDate(start.getDate() + 6);
  if (period === 'month') end.setDate(new Date(monthParts[0], monthParts[1], 0).getDate());
  const dateKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const firstDay = dateKey(start), lastDay = dateKey(end);
  const dayCount = period === 'day' ? 1 : period === 'week' ? 7 : end.getDate();
  const filtered = (entries || []).filter((e) => e.occurred_on >= firstDay && e.occurred_on <= lastDay);
  const expenses = filtered.filter((e) => e.kind === 'expense').sort((a, b) => b.occurred_on.localeCompare(a.occurred_on) || String(b.created_at || '').localeCompare(String(a.created_at || '')));
  const total = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
  const average = dayCount ? total / dayCount : 0;
  const grouped = Object.entries(expenses.reduce((o, e) => { o[e.category] = (o[e.category] || 0) + Number(e.amount || 0); return o; }, {})).sort((a, b) => b[1] - a[1]);
  const days = Array.from({ length: dayCount }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); const key = dateKey(d); return { key, date: d, total: expenses.filter((e) => e.occurred_on === key).reduce((s, e) => s + Number(e.amount || 0), 0) }; });
  const rangeTitle = period === 'day' ? start.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : period === 'week' ? `${start.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} – ${end.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}` : niceMonth(month);
  function moveRange(dir) { if (period === 'month') { setMonth(monthKey(new Date(monthParts[0], monthParts[1] - 1 + dir, 1, 12))); return; } const d = new Date(`${anchor}T12:00:00`); d.setDate(d.getDate() + dir * (period === 'week' ? 7 : 1)); setAnchor(dateKey(d)); }
  return <div className="wrap">
    <div className="head"><div><h1 className="title">Reports</h1><div className="sub">Where your money went</div></div><button className="btn-sm" onClick={exportMonth}><Download size={16} /> Excel</button></div>
    <Seg small value={period} onChange={setPeriod} options={[{ value: 'day', label: 'Daily' }, { value: 'week', label: 'Weekly' }, { value: 'month', label: 'Monthly' }]} />
    <div className="month-switch"><button className="icon-btn" aria-label="Previous period" onClick={() => moveRange(-1)}><ChevronLeft size={20} /></button>
      <input className="field" style={{ flex: 1, textAlign: 'center' }} type={period === 'month' ? 'month' : 'date'} value={period === 'month' ? month : anchor} onChange={(e) => e.target.value && (period === 'month' ? setMonth(e.target.value) : setAnchor(e.target.value))} aria-label={period === 'month' ? 'Month' : 'Date'} />
      <button className="icon-btn" aria-label="Next period" onClick={() => moveRange(1)}><ChevronRight size={20} /></button></div>
    {period === 'month' && <div className="scroll-row">{recentMonths.map((m) => <button key={m} className={'chip' + (m === month ? ' on' : '')} onClick={() => setMonth(m)}>{new Date(`${m}-01T12:00:00`).toLocaleDateString('en-IN', { month: 'short' })}</button>)}</div>}
    <div><div className="lbl" style={{ marginBottom: 4 }}>{period === 'day' ? 'Daily spending' : period === 'week' ? 'Weekly spending' : 'Monthly spending'}</div><div style={{ fontSize: 17, fontWeight: 700 }}>{rangeTitle}</div></div>
    <div className="stat-grid three"><Stat small label="Total" value={money(total)} /><Stat small label="Expenses" value={String(expenses.length)} /><Stat small label="Daily avg" value={money(Math.round(average))} /></div>
    {period === 'week' && <div><div className="lbl">Day by day</div><div className="glass card"><BarChart items={days.map((d) => ({ label: d.date.toLocaleDateString('en-IN', { weekday: 'short' }), value: d.total }))} /></div></div>}
    {period === 'month' && <div><div className="lbl">Spending by category</div>{grouped.length ? <div className="glass card"><HBars rows={grouped} total={total} /></div> : <Empty title="No spending to chart">Choose another month or add an expense.</Empty>}</div>}
    <div><div className="lbl">{period === 'day' ? 'What you spent on' : period === 'week' ? 'Expenses this week' : 'Expenses this month'}</div>
      {expenses.length ? <div className="stack">{expenses.map((e) => <EntryRow key={e.id} e={e} showDate={period !== 'day'} />)}</div> : <Empty title="No expenses in this period">Add an expense for these dates and it will appear here.</Empty>}</div>
  </div>;
}

function tripFromNote(note, trip) { const match = String(note || '').match(new RegExp(`Trip\\s+${trip}:?\\s*([0-9]+(?:\\.[0-9]+)?)\\s*km`, 'i')); return match ? Number(match[1]) : null; }

function analyseFuel(fuel) {
  const list = [...(fuel || [])].sort((a, b) => a.occurred_on.localeCompare(b.occurred_on) || String(a.created_at || '').localeCompare(String(b.created_at || '')));
  let maxOdo = -Infinity; let previous = null; let lastFull = null; let litresSince = 0; let costSince = 0; let partials = 0;
  const rows = [];
  for (const item of list) {
    const row = { ...item, trip1: item.trip1 ?? tripFromNote(item.note, 1), trip2: item.trip2 ?? tripFromNote(item.note, 2), entry_type: item.entry_type || 'refill', is_estimated: Boolean(item.is_estimated) || String(item.note || '').startsWith('ESTIMATE:'), conflict: false, kmSincePrev: null, resets: [], interval: null };
    const odo = Number(item.odometer || 0);
    if (odo < maxOdo) { row.conflict = true; rows.push(row); continue; }
    if (previous) {
      row.kmSincePrev = odo - Number(previous.odometer);
      for (const field of ['trip1', 'trip2']) if (row[field] != null && previous[field] != null && Number(row[field]) < Number(previous[field])) row.resets.push(field === 'trip1' ? 'Trip 1 reset' : 'Trip 2 reset');
    }
    maxOdo = odo; previous = item;
    if (row.entry_type !== 'reading') {
      const litres = row.is_estimated ? 0 : Number(item.litres || 0); const amount = row.is_estimated ? 0 : Number(item.amount || 0);
      if (item.is_full) {
        if (lastFull) {
          const km = Number(lastFull.odometer) === 0 && Number(lastFull.trip1 || 0) === 0 && Number(row.trip1) > 0 ? Number(row.trip1) : odo - Number(lastFull.odometer); const totalLitres = litresSince + litres; const cost = costSince + amount;
          if (km > 0 && totalLitres > 0) row.interval = { km, litres: totalLitres, cost, mileage: km / totalLitres, costPerKm: cost / km, fromOdo: Number(lastFull.odometer), partials };
        }
        lastFull = item; litresSince = 0; costSince = 0; partials = 0;
      } else { litresSince += litres; costSince += amount; partials += 1; }
    }
    rows.push(row);
  }
  const valid = rows.filter((r) => !r.conflict); const latest = valid[valid.length - 1] || null; const intervals = valid.filter((r) => r.interval).map((r) => r.interval);
  const km = intervals.reduce((s, r) => s + r.km, 0); const litres = intervals.reduce((s, r) => s + r.litres, 0); const cost = intervals.reduce((s, r) => s + r.cost, 0);
  const open = lastFull ? { km: latest ? Number(latest.odometer) - Number(lastFull.odometer) : 0, from: lastFull, partials, litres: litresSince, cost: costSince } : null;
  return { rows, latest, lastFull, open, intervals, avgMileage: litres ? km / litres : null, lastMileage: intervals.at(-1)?.mileage ?? null, costPerKm: km ? cost / km : null };
}

const fuelDateKey = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
const fuelWeekKey = (key) => { const d = new Date(`${key}T12:00:00`); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return fuelDateKey(d); };
function FuelPanel({ vehicle, fuel, session, setVehicle, reload, toast, onEditVehicle }) {
  const [show, setShow] = useState(false); const [entryType, setEntryType] = useState('refill'); const [period, setPeriod] = useState('log'); const [fuelMonth, setFuelMonth] = useState(monthKey());
  const [amount, setAmount] = useState(''); const [litres, setLitres] = useState(''); const [rate, setRate] = useState(''); const [odo, setOdo] = useState(''); const [trip1, setTrip1] = useState(''); const [trip2, setTrip2] = useState(''); const [date, setDate] = useState(today()); const [full, setFull] = useState(true); const [payment, setPayment] = useState('Cash'); const [note, setNote] = useState(''); const [err, setErr] = useState(''); const [saving, setSaving] = useState(false);
  const report = useMemo(() => analyseFuel(fuel), [fuel]);
  const refills = fuel.filter((r) => (r.entry_type || 'refill') === 'refill'); const actualRefills = refills.filter((r) => !r.is_estimated && !String(r.note || '').startsWith('ESTIMATE:')); const estimatedRefills = refills.filter((r) => r.is_estimated || String(r.note || '').startsWith('ESTIMATE:')); const total = actualRefills.reduce((s, x) => s + Number(x.amount || 0), 0); const estimatedTotal = estimatedRefills.reduce((s, x) => s + Number(x.amount || 0), 0); const totalLitres = actualRefills.reduce((s, x) => s + Number(x.litres || 0), 0);
  const weekKeys = useMemo(() => { const thisWeek = fuelWeekKey(today()); return Array.from({ length: 8 }, (_, i) => { const d = new Date(`${thisWeek}T12:00:00`); d.setDate(d.getDate() + i * 7 - 49); return fuelDateKey(d); }); }, []);
  const weekly = weekKeys.map((key) => { const end = new Date(`${key}T12:00:00`); end.setDate(end.getDate() + 6); const endKey = fuelDateKey(end); const rows = report.rows.filter((r) => r.occurred_on >= key && r.occurred_on <= endKey && !r.conflict); const fills = rows.filter((r) => r.entry_type !== 'reading'); return { key, label: new Date(`${key}T12:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), rows, fills, spend: fills.filter((r) => !r.is_estimated).reduce((s, r) => s + Number(r.amount || 0), 0), litres: fills.filter((r) => !r.is_estimated).reduce((s, r) => s + Number(r.litres || 0), 0), km: rows.reduce((s, r) => s + Number(r.kmSincePrev || 0), 0), mileage: rows.reduce((s, r) => s + (r.interval?.km || 0), 0) && fills.filter((r) => !r.is_estimated).reduce((s, r) => s + Number(r.litres || 0), 0) ? rows.reduce((s, r) => s + (r.interval?.km || 0), 0) / fills.filter((r) => !r.is_estimated).reduce((s, r) => s + Number(r.litres || 0), 0) : null }; });
  const months = Array.from({ length: 6 }, (_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 5 + i); const key = monthKey(d); const rows = report.rows.filter((r) => r.occurred_on.startsWith(key) && !r.conflict); const fills = rows.filter((r) => r.entry_type !== 'reading'); const intervals = rows.filter((r) => r.interval); const km = intervals.reduce((s, r) => s + r.interval.km, 0); const L = intervals.reduce((s, r) => s + r.interval.litres, 0); return { key, label: d.toLocaleDateString('en-IN', { month: 'short' }), rows, fills, intervals, spend: fills.filter((r) => !r.is_estimated).reduce((s, r) => s + Number(r.amount || 0), 0), litres: fills.reduce((s, r) => s + Number(r.litres || 0), 0), km, mileage: L ? km / L : null }; });
  const monthRows = report.rows.filter((r) => r.occurred_on.startsWith(fuelMonth)); const monthGood = monthRows.filter((r) => !r.conflict); const monthFills = monthGood.filter((r) => r.entry_type !== 'reading'); const monthIntervals = monthGood.filter((r) => r.interval);
  const beforeMonth = report.rows.filter((r) => r.occurred_on < `${fuelMonth}-01` && !r.conflict); const opening = beforeMonth.at(-1)?.odometer ?? monthGood[0]?.odometer ?? null; const closing = monthGood.at(-1)?.odometer ?? null;
  function moveFuelMonth(delta) { const [year, mon] = fuelMonth.split('-').map(Number); const d = new Date(year, mon - 1 + delta, 1, 12); setFuelMonth(monthKey(d)); }
  function openForm(type = 'refill') { setEntryType(type); setErr(''); setShow(true); }
  async function add(e) {
    e.preventDefault(); setErr(''); setSaving(true);
    try {
      if (entryType === 'refill' && !Number(amount) && !(Number(litres) > 0 && Number(rate) > 0)) throw new Error('Enter the amount paid, or enter litres and a rate.');
      if (entryType === 'refill' && Number(litres) <= 0) throw new Error('Enter the litres filled.');
      let v = vehicle;
      if (!v?.id) { const result = await supabase.from('vehicles').upsert({ user_id: session.user.id, name: vehicle?.name || 'My vehicle', model: vehicle?.model || '' }, { onConflict: 'user_id' }).select().single(); if (result.error) throw result.error; v = result.data; setVehicle(v); }
      const litresValue = entryType === 'refill' ? Number(litres) : 0; const amountValue = entryType === 'refill' ? Number(amount) || litresValue * Number(rate || 0) : 0;
      const rateValue = entryType === 'refill' ? Number(rate) || (litresValue ? amountValue / litresValue : null) : null;
      const { error } = await supabase.from('fuel_logs').insert({ user_id: session.user.id, vehicle_id: v.id, entry_type: entryType, occurred_on: date, odometer: Number(odo), trip1: trip1 === '' ? null : Number(trip1), trip2: trip2 === '' ? null : Number(trip2), litres: litresValue, amount: amountValue, rate: rateValue, payment_method: entryType === 'refill' ? payment : null, is_full: entryType === 'refill' && full, is_estimated: false, note });
      if (error) throw error;
      setShow(false); setAmount(''); setLitres(''); setRate(''); setOdo(''); setTrip1(''); setTrip2(''); setNote(''); await reload(); toast(entryType === 'reading' ? 'Odometer reading saved' : 'Fuel refill saved');
    } catch (ex) { setErr(ex.message || 'Could not save fuel entry.'); } finally { setSaving(false); }
  }
  const latest = report.latest; const latestTrips = latest ? `${latest.trip1 == null ? '—' : Number(latest.trip1).toLocaleString('en-IN')} / ${latest.trip2 == null ? '—' : Number(latest.trip2).toLocaleString('en-IN')}` : '— / —';
  const notes = monthRows.flatMap((r) => [r.note ? `${shortDate(r.occurred_on)}: ${r.note}` : '', r.conflict ? `${shortDate(r.occurred_on)}: ODO ${Number(r.odometer).toLocaleString('en-IN')} km is below an earlier reading; excluded from mileage.` : '', ...r.resets.map((x) => `${shortDate(r.occurred_on)}: ${x}.`), r.entry_type !== 'reading' && !r.is_full ? `${shortDate(r.occurred_on)}: partial refill; mileage interval remains open.` : ''].filter(Boolean));
  return <div className="wrap">
    <div className="head"><div><h1 className="title">Fuel</h1><div className="sub">{vehicle?.name || 'My vehicle'} · {vehicle?.model || 'Add your vehicle model'}</div></div><div className="row"><button className="btn-ghost" onClick={onEditVehicle}>Vehicle</button><button className="btn-sm" onClick={() => openForm('refill')}><Plus size={16} /> Add</button></div></div>
    <div className="hero"><div className="lbl" style={{ margin: 0 }}>Latest ODO</div><div className="big">{latest ? Number(latest.odometer).toLocaleString('en-IN') : '—'}<span style={{ fontSize: 18, fontWeight: 600, color: 'var(--mute)', textShadow: 'none' }}> km</span></div><div className="inner-grid"><div className="inner"><div className="lbl" style={{ margin: 0, fontSize: 11 }}>Trip 1 / Trip 2</div><div className="v">{latestTrips}</div></div><div className="inner"><div className="lbl" style={{ margin: 0, fontSize: 11 }}>Fuel total</div><div className="v">{money(total)}</div></div></div></div>
    <div className="stat-grid"><Stat small label="Avg mileage" value={report.avgMileage == null ? '—' : `${report.avgMileage.toFixed(1)} km/L`} /><Stat small label="Last interval" value={report.lastMileage == null ? '—' : `${report.lastMileage.toFixed(1)} km/L`} /><Stat small label="Cost per km" value={report.costPerKm == null ? '—' : money(report.costPerKm)} /><Stat small label="Fuel total" value={money(total)} sub={`${totalLitres.toFixed(2)} L`} /></div>
    {estimatedTotal > 0 && <div className="cap">Estimated starting fuel: {money(estimatedTotal)} · excluded from actual fuel spend and monthly expense totals.</div>}
    {report.open && <div className="glass card"><div className="lbl">Next reference point</div><div className="row" style={{ justifyContent: 'space-between' }}><b>{Number(report.open.km).toLocaleString('en-IN')} km since last full tank</b><span className="cap">{report.open.partials} partial refill{report.open.partials === 1 ? '' : 's'}</span></div><div className="cap" style={{ marginTop: 7 }}>Mileage closes at the next full-tank refill; partial refills are included in that interval.</div></div>}
    <div><div className="lbl">Fuel report</div><Seg value={period} onChange={setPeriod} options={[{ value: 'log', label: 'Log' }, { value: 'mileage', label: 'Mileage' }, { value: 'week', label: 'Weekly' }, { value: 'month', label: 'Monthly' }]} /></div>
    {period === 'log' && <div className="stack"><div className="row" style={{ justifyContent: 'space-between' }}><div className="lbl" style={{ margin: 0 }}>Fuel records · {fuel.length}</div><button className="red-link" onClick={() => openForm('reading')}>Add ODO only</button></div>{report.rows.length ? [...report.rows].reverse().map((r) => <div className="glass entry" key={r.id}><span className="tile"><Fuel size={21} /></span><span className="mid"><span className="t" style={{ display: 'block' }}>{r.entry_type === 'reading' ? 'Odometer reading' : r.is_estimated ? 'Estimated starting fill' : r.is_full ? 'Full tank' : 'Partial refill'}{r.entry_type !== 'reading' ? ` · ${Number(r.litres).toFixed(2)} L` : ''}</span><span className="s" style={{ display: 'block' }}>ODO {Number(r.odometer).toLocaleString('en-IN')} km · {shortDate(r.occurred_on)}{r.trip1 != null || r.trip2 != null ? ` · T1 ${r.trip1 ?? '—'} / T2 ${r.trip2 ?? '—'}` : ''}{r.conflict ? ' · CHECK ODO' : r.interval ? ` · ${r.interval.mileage.toFixed(1)} km/L` : ''}</span></span>{r.entry_type === 'reading' ? <span className="amt">—</span> : <span className="amt out">−{money(r.amount)}</span>}</div>) : <Empty title="No fuel records yet">Add the baseline reading or log your next refill.</Empty>}</div>}
    {period === 'mileage' && <div className="stack"><div className="glass card"><div className="lbl">Automatic mileage</div><div className="cap">Calculated from odometer distance between full-tank refills. Partial refills in between are included. Trip 1 and Trip 2 are shown as separate reference readings.</div></div>{report.rows.some((r) => r.interval) ? report.rows.filter((r) => r.interval).slice().reverse().map((r) => <div className="glass card" key={r.id}><div className="row" style={{ justifyContent: 'space-between' }}><b>{r.interval.mileage.toFixed(2)} km/L</b><span className="cap">{shortDate(r.occurred_on)}</span></div><div className="cap" style={{ marginTop: 6 }}>{Number(r.interval.fromOdo).toLocaleString('en-IN')} → {Number(r.odometer).toLocaleString('en-IN')} km · {r.interval.km.toFixed(1)} km · {r.interval.litres.toFixed(2)} L · {r.interval.partials} partial refill(s)</div></div>) : <Empty title="No completed mileage interval">Add full-tank fuel entries; mileage will calculate when the next full tank is recorded.</Empty>}</div>}
    {period === 'week' && <div className="stack"><div><div className="lbl">Weekly fuel spend · last 8 weeks</div><div className="glass card"><BarChart items={weekly.map((w) => ({ label: w.label, value: w.spend }))} /></div></div>{weekly.slice().reverse().map((w) => <div className="glass card" key={w.key}><div className="row" style={{ justifyContent: 'space-between' }}><b>Week of {shortDate(w.key)}</b><b>{money(w.spend)}</b></div><div className="cap" style={{ marginTop: 6 }}>{w.fills.length} refill{w.fills.length === 1 ? '' : 's'} · {w.litres.toFixed(2)} L · {w.km.toFixed(1)} km recorded</div>{w.fills.map((r) => <div className="row" key={r.id} style={{ justifyContent: 'space-between', marginTop: 8 }}><span className="cap">{shortDate(r.occurred_on)} · ODO {Number(r.odometer).toLocaleString('en-IN')} km</span><span>{money(r.amount)}</span></div>)}</div>)}</div>}
    {period === 'month' && <div className="stack"><div className="month-switch"><button className="icon-btn" aria-label="Previous month" onClick={() => moveFuelMonth(-1)}><ChevronLeft size={20} /></button><button className="name" onClick={() => setFuelMonth(monthKey())}>{niceMonth(fuelMonth)}</button><button className="icon-btn" aria-label="Next month" onClick={() => moveFuelMonth(1)}><ChevronRight size={20} /></button></div><div className="stat-grid three"><Stat small label="Opening ODO" value={opening == null ? '—' : `${Number(opening).toLocaleString('en-IN')} km`} /><Stat small label="Closing ODO" value={closing == null ? '—' : `${Number(closing).toLocaleString('en-IN')} km`} /><Stat small label="Distance" value={opening == null || closing == null ? '—' : `${(Number(closing) - Number(opening)).toLocaleString('en-IN')} km`} /></div><div className="stat-grid three"><Stat small label="Refills" value={String(monthFills.length)} /><Stat small label="Fuel spend" value={money(monthFills.filter((r) => !r.is_estimated).reduce((s, r) => s + Number(r.amount || 0), 0))} /><Stat small label="Fuel added" value={`${monthFills.reduce((s, r) => s + Number(r.litres || 0), 0).toFixed(2)} L`} /></div><div><div className="lbl">Fuel spend · 6 months</div><div className="glass card"><BarChart items={months.map((m) => ({ label: m.label, value: m.spend }))} /></div></div><div><div className="lbl">Refills</div>{monthFills.length ? <div className="stack">{monthFills.map((r) => <div className="glass entry" key={r.id}><span className="tile"><Fuel size={20} /></span><span className="mid"><span className="t" style={{ display: 'block' }}>{r.is_estimated ? 'Estimated starting fill' : r.is_full ? 'Full tank' : 'Partial refill'} · {Number(r.litres).toFixed(2)} L</span><span className="s" style={{ display: 'block' }}>{shortDate(r.occurred_on)} · ODO {Number(r.odometer).toLocaleString('en-IN')} km · {r.payment_method || 'Not recorded'} · {r.rate == null ? 'Rate not recorded' : `${money(r.rate)}/L`}</span></span><span className="amt out">−{money(r.amount)}</span></div>)}</div> : <Empty>No refills recorded this month.</Empty>}</div><div><div className="lbl">Completed mileage intervals</div>{monthIntervals.length ? <div className="stack">{monthIntervals.map((r) => <div className="glass card" key={r.id}><div className="row" style={{ justifyContent: 'space-between' }}><b>{Number(r.interval.fromOdo).toLocaleString('en-IN')} → {Number(r.odometer).toLocaleString('en-IN')} km</b><b>{r.interval.mileage.toFixed(1)} km/L</b></div><div className="cap" style={{ marginTop: 6 }}>{shortDate(r.occurred_on)} · {r.interval.km.toFixed(1)} km · {r.interval.litres.toFixed(2)} L · {r.interval.partials} partial refills</div></div>)}</div> : <Empty>No full-tank interval closed this month.</Empty>}</div><div><div className="lbl">Notes &amp; checks</div>{notes.length ? <div className="glass card stack">{notes.map((item, i) => <div className="cap" key={`${item}-${i}`}>{item}</div>)}</div> : <Empty>No fuel notes or odometer conflicts for this month.</Empty>}</div></div>}
    {show && <Screen title={entryType === 'reading' ? 'Add ODO reading' : 'Add fuel record'} onBack={() => setShow(false)}><form className="stack" style={{ gap: 18 }} onSubmit={add}>
      <Seg value={entryType} onChange={setEntryType} options={[{ value: 'refill', label: 'Refill' }, { value: 'reading', label: 'Reading only' }]} />
      <Field label="Date"><input className="field" type="date" value={date} onChange={(e) => setDate(e.target.value)} required /></Field>
      <Field label="Odometer (km)"><input className="field" type="number" inputMode="decimal" step="0.1" min="0" value={odo} onChange={(e) => setOdo(e.target.value)} required placeholder="0" /></Field>
      <div className="inner-grid"><Field label="Trip 1 (km)"><input className="field" type="number" inputMode="decimal" step="0.1" min="0" value={trip1} onChange={(e) => setTrip1(e.target.value)} placeholder="Optional" /></Field><Field label="Trip 2 (km)"><input className="field" type="number" inputMode="decimal" step="0.1" min="0" value={trip2} onChange={(e) => setTrip2(e.target.value)} placeholder="Optional" /></Field></div>
      {entryType === 'refill' && <><div className="inner-grid"><Field label="Amount paid (₹)"><input className="field" type="number" inputMode="decimal" min="0" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0" /></Field><Field label="Fuel added (L)"><input className="field" type="number" inputMode="decimal" min="0" step="0.001" value={litres} onChange={(e) => setLitres(e.target.value)} required placeholder="0" /></Field></div><Field label="Rate per litre (optional)"><input className="field" type="number" inputMode="decimal" min="0" step="0.01" value={rate} onChange={(e) => setRate(e.target.value)} placeholder="Calculated from amount if blank" /></Field><div><div className="lbl">Filled to automatic cut-off?</div><Seg small value={full} onChange={setFull} options={[{ value: true, label: 'Yes, full tank' }, { value: false, label: 'No, top-up' }]} /></div><div><div className="lbl">Paid via</div><Modes modes={FUEL_MODES} value={payment} onChange={setPayment} /></div><div className="cap">Mileage uses odometer distance between full tanks, including partial refills in between. Trip meters are stored as reference readings only.</div></>}
      <Field label="Notes (optional)"><input className="field" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Service, reset, correction..." /></Field>
      {err && <div className="form-message">{err}</div>}<button className="btn" disabled={saving}>{saving ? 'Saving…' : entryType === 'reading' ? 'Save ODO reading' : 'Save refill'}</button>
    </form></Screen>}
  </div>;
}

/* ---------- profile & team ---------- */
function ProfileScreen({ profile, vehicle, session, onClose, onSaved, onSignOut }) {
  const [name, setName] = useState(profile?.display_name || ''); const [vName, setVName] = useState(vehicle?.name || 'My vehicle'); const [model, setModel] = useState(vehicle?.model || (profile?.role === 'admin' ? 'Yamaha Ray ZR Street Rally' : ''));
  const [source, setSource] = useState(''); const [crop, setCrop] = useState({ x: 0, y: 0 }); const [zoom, setZoom] = useState(1); const [pixels, setPixels] = useState(null); const [error, setError] = useState(''); const [saving, setSaving] = useState(false);
  function pick(e) { const f = e.target.files?.[0]; if (f) { if (f.size > 8 * 1024 * 1024) { setError('Choose an image under 8 MB.'); return; } toBase64(f).then(setSource); setError(''); } }
  async function resetPassword() { setError('Sending reset link…'); const { error: e } = await supabase.auth.resetPasswordForEmail(session.user.email); setError(e ? e.message : 'Password reset link sent to your email.'); }
  async function save(e) {
    e.preventDefault(); setSaving(true); setError('');
    try {
      let path = profile?.avatar_path;
      if (source && pixels) { const blob = await cropImage(source, pixels); path = `${session.user.id}/avatar-${Date.now()}.jpg`; const { error: upErr } = await supabase.storage.from('avatars').upload(path, blob, { contentType: 'image/jpeg', upsert: true }); if (upErr) throw upErr; }
      const { error: pErr } = await supabase.from('profiles').update({ display_name: name, avatar_path: path || null, updated_at: new Date().toISOString() }).eq('id', session.user.id); if (pErr) throw pErr;
      const { error: vErr } = await supabase.from('vehicles').upsert({ ...(vehicle?.id ? { id: vehicle.id } : {}), user_id: session.user.id, name: vName, model, updated_at: new Date().toISOString() }, { onConflict: 'user_id' }); if (vErr) throw vErr;
      await onSaved(); onClose();
    } catch (ex) { setError(ex.message); } finally { setSaving(false); }
  }
  return <Screen title="Your profile" onBack={onClose}>
    <form className="stack" style={{ gap: 18 }} onSubmit={save}>
      <div className="avatar-editor">{source ? <div className="crop-wrap"><Cropper image={source} crop={crop} zoom={zoom} aspect={1} cropShape="round" showGrid={false} onCropChange={setCrop} onZoomChange={setZoom} onCropComplete={(_, p) => setPixels(p)} /><input aria-label="Zoom photo" type="range" min="1" max="3" step=".01" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} /></div>
        : <><Avatar profile={profile} size={96} /><label className="btn-ghost" style={{ cursor: 'pointer' }}><UserRound size={16} /> Choose photo<input type="file" accept="image/*" onChange={pick} hidden /></label></>}</div>
      {source && <div className="crop-actions"><button type="button" className="text-btn" onClick={() => { setSource(''); setPixels(null); }}>Choose another</button><span className="cap">Drag to position · zoom to crop</span></div>}
      <Field label="Display name"><input className="field" value={name} onChange={(e) => setName(e.target.value)} required maxLength="80" /></Field>
      <Field label="Email address"><input className="field" value={session.user.email} readOnly disabled /></Field>
      <div className="sect"><Bike size={16} /> Your vehicle</div>
      <Field label="Vehicle name"><input className="field" value={vName} onChange={(e) => setVName(e.target.value)} placeholder="e.g. Daily ride" /></Field>
      <Field label="Make / model"><input className="field" value={model} onChange={(e) => setModel(e.target.value)} placeholder={profile?.role === 'admin' ? 'Yamaha Ray ZR Street Rally' : 'e.g. Honda Activa 6G'} /></Field>
      {error && <div className="form-message">{error}</div>}
      <button className="btn" disabled={saving}>{saving ? 'Saving…' : 'Save profile'}</button>
      <button type="button" className="btn-ghost block" onClick={resetPassword}>Send me a password reset link</button>
      <button type="button" className="btn-ghost block" onClick={onSignOut}><LogOut size={16} /> Sign out</button>
    </form></Screen>;
}

function TeamScreen({ session, toast, onBack }) {
  const [users, setUsers] = useState([]); const [busy, setBusy] = useState(true); const [error, setError] = useState(''); const [invite, setInvite] = useState(false);
  const [email, setEmail] = useState(''); const [displayName, setDisplayName] = useState(''); const [model, setModel] = useState(''); const [query, setQuery] = useState(''); const [actionId, setActionId] = useState('');
  const reload = useCallback(async () => { setBusy(true); try { const d = await adminRequest(session, null, 'GET'); setUsers(d.users || []); setError(''); } catch (e) { setError(e.message); } finally { setBusy(false); } }, [session]);
  useEffect(() => { reload(); }, [reload]);
  const filtered = users.filter((u) => `${u.display_name || ''} ${u.email || ''}`.toLowerCase().includes(query.toLowerCase()));
  async function add(e) { e.preventDefault(); try { await adminRequest(session, { email, displayName, vehicleModel: model }); setInvite(false); setEmail(''); setDisplayName(''); setModel(''); toast('Invitation sent'); reload(); } catch (ex) { setError(ex.message); setInvite(false); } }
  async function action(user, body) { setActionId(user.id); try { await adminRequest(session, { id: user.id, ...body }, 'PATCH'); toast(body.action === 'reset' ? 'Password reset link sent' : body.disabled ? 'Account paused' : 'Account updated'); reload(); } catch (ex) { setError(ex.message); } finally { setActionId(''); } }
  return <Screen title="Team accounts" onBack={onBack} right={<button className="btn-sm" onClick={() => setInvite(true)}><Plus size={16} /> Invite</button>}>
    <div className="privacy"><Shield size={18} /><span><b>Private means private</b>You can manage access, but members’ income, expenses, fuel records and reports aren’t visible here.</span></div>
    <div className="search"><Search size={18} /><input className="field" placeholder="Find a member" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
    {error && <div className="form-message">{error}</div>}
    {busy ? <div className="empty cap">Loading accounts…</div> : <div className="stack" style={{ gap: 12 }}>
      {filtered.map((u) => <div className="glass member" key={u.id}>
        <div className="row" style={{ gap: 12 }}><span className="avatar avatar-fallback" style={{ width: 44, height: 44, fontSize: 17 }}>{(u.display_name || u.email || '?')[0].toUpperCase()}</span><div className="grow"><div style={{ fontSize: 15, fontWeight: 600 }}>{u.display_name || 'New member'}</div><div className="cap" style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{u.email}</div></div></div>
        <div className="row" style={{ gap: 8 }}><span className={'pill' + (u.role === 'admin' ? ' on' : '')}>{u.role === 'admin' ? 'Admin' : 'Member'}</span><span className={'pill' + (u.disabled ? ' paused' : '')}>{u.disabled ? 'Paused' : 'Active'}</span></div>
        <div className="actions"><button className="btn-ghost" disabled={actionId === u.id} onClick={() => action(u, { action: 'reset' })}>Reset password</button>{u.role !== 'admin' && <button className="btn-ghost" disabled={actionId === u.id} onClick={() => action(u, { disabled: !u.disabled })}>{u.disabled ? 'Reactivate' : 'Pause access'}</button>}</div>
      </div>)}
      {!filtered.length && <Empty title="No matching accounts">Invite a team member to get started.</Empty>}</div>}
    <Sheet open={invite} onClose={() => setInvite(false)} title="Invite a team member">
      <form className="stack" style={{ gap: 14 }} onSubmit={add}>
        <p className="cap" style={{ fontSize: 13, lineHeight: 1.5 }}>They’ll get a secure email link to create their own password. Their financial data starts private to them.</p>
        <Field label="Member email"><input className="field" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="member@example.com" /></Field>
        <Field label="Name (optional)"><input className="field" value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Full name" /></Field>
        <Field label="Vehicle make / model (optional)"><input className="field" value={model} onChange={(e) => setModel(e.target.value)} placeholder="They can change this later" /></Field>
        <button className="btn">Send invitation</button>
      </form></Sheet>
  </Screen>;
}
