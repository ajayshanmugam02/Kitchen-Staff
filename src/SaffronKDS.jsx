import { useState, useEffect } from "react";

const C = {
  orange: "#F97316", orangeLight: "#FFF0E6", bg: "#FAF8F5",
  sidebar: "#FFFFFF", card: "#FFFFFF", border: "#F0EBE3",
  textDark: "#1C1917", textMid: "#78716C", textLight: "#A8A29E",
};

// Chef hat SVG logo — original white filled style
function ChefLogo({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="21" cy="21" r="21" fill="#F97316" />
      <circle cx="15" cy="15.5" r="5.4" fill="white" />
      <circle cx="21" cy="11.5" r="6.4" fill="white" />
      <circle cx="27" cy="15.5" r="5.4" fill="white" />
      <rect x="14" y="14.5" width="14" height="11" rx="4" fill="white" />
      <rect x="13" y="25" width="16" height="6.5" rx="2" fill="white" />
      <rect x="13" y="29.5" width="16" height="1.4" rx="0.7" fill="#F97316" opacity="0.18" />
    </svg>
  );
}

const Icon = ({ d, size = 18, stroke = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const ICONS = {
  kitchen: "M3 6h18M3 12h18M3 18h18",
  history: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  settings: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z",
  logout: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1",
  eye: "M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
  eyeOff: "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21",
  clock: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
};

// Sidebar nav items — label only for sidebar
const NAV_ITEMS = [
  { id: "kitchen",  label: "Kitchen Orders" },
  { id: "history",  label: "Order History"  },
  { id: "settings", label: "Settings"       },
];

// ── Navbar is ALWAYS: "KITCHEN DISPLAY SYSTEM" / "Live Orders Board" ─────────
// (constant, never changes regardless of active page)

const ORDERS = [
  { id: "#ORD-1071", date: "Jun 24, 06:33 PM", type: "Dine-In",  items: 3, prep: "—",  status: "New"  },
  { id: "#ORD-1070", date: "Jun 24, 06:32 PM", type: "Dine-In",  items: 1, prep: "—",  status: "New"  },
  { id: "#ORD-1069", date: "Jun 24, 06:31 PM", type: "Dine-In",  items: 3, prep: "—",  status: "New"  },
  { id: "#ORD-1068", date: "Jun 24, 06:31 PM", type: "Take Away", items: 2, prep: "—",  status: "New"  },
  { id: "#ORD-1066", date: "Jun 24, 06:29 PM", type: "Dine-In",  items: 1, prep: "12m", status: "Done" },
  { id: "#ORD-1065", date: "Jun 24, 06:28 PM", type: "Dine-In",  items: 3, prep: "8m",  status: "Done" },
];

// ── Live Clock ────────────────────────────────────────────────────────────────
function Clock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const h  = time.getHours() % 12 || 12;
  const m  = String(time.getMinutes()).padStart(2, "0");
  const s  = String(time.getSeconds()).padStart(2, "0");
  const ap = time.getHours() >= 12 ? "PM" : "AM";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", borderRadius: 8, background: C.bg, border: `1px solid ${C.border}` }}>
      <Icon d={ICONS.clock} size={14} stroke={C.orange} />
      <span style={{ fontSize: 13, fontWeight: 700, color: C.textDark, letterSpacing: "0.03em" }}>
        {h}:{m}:{s}
      </span>
      <span style={{ fontSize: 11, color: C.textMid, fontWeight: 600 }}>{ap}</span>
    </div>
  );
}

// ── Kitchen Page ──────────────────────────────────────────────────────────────
function KitchenPage() {
  const cols = [
    { label: "New Orders",  sub: "Awaiting start",  count: 12, color: "#F97316", btn: "Start Preparing →", orders: ["#ORD-1056 · Dine-In · T-12", "#ORD-1055 · Take Away"] },
    { label: "Preparing",   sub: "In the kitchen",   count: 2,  color: "#F59E0B", btn: "Mark Ready →",       orders: ["#ORD-1054 · Dine-In · T-07", "#ORD-1057 · Dine-In · T-03"] },
    { label: "Ready",       sub: "Awaiting pickup",  count: 2,  color: "#3B82F6", btn: "Mark Completed →",   orders: ["#ORD-1058 · Take Away",       "#ORD-1059 · Dine-In · T-09"] },
    { label: "Completed",   sub: "Served today",     count: 2,  color: "#22C55E", btn: "✓ Completed",        orders: ["#ORD-1050 · Dine-In · T-02",  "#ORD-1051 · Take Away"] },
  ];
  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
        {cols.map(c => (
          <div key={c.label} style={{ background: C.card, borderRadius: 14, padding: "20px 22px", border: `1px solid ${C.border}` }}>
            <div style={{ fontSize: 10, fontWeight: 700, color: c.color, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>{c.label}</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: C.textDark, marginBottom: 2 }}>{c.count}</div>
            <div style={{ fontSize: 12, color: C.textMid }}>{c.sub}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
        {cols.map(c => (
          <div key={c.label}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: C.textDark }}>{c.label}</div>
              <span style={{ background: c.color + "22", color: c.color, borderRadius: 20, padding: "2px 10px", fontSize: 12, fontWeight: 700 }}>{c.count}</span>
            </div>
            {c.orders.map(o => (
              <div key={o} style={{ background: C.card, borderRadius: 12, padding: "14px 16px", marginBottom: 10, border: `1px solid ${C.border}` }}>
                <div style={{ fontWeight: 700, fontSize: 13, color: C.textDark, marginBottom: 4 }}>{o.split("·")[0].trim()}</div>
                <div style={{ fontSize: 11, color: C.textMid, marginBottom: 10 }}>{o.split("·").slice(1).join("·").trim()}</div>
                <div style={{ padding: "7px", borderRadius: 8, background: c.label === "Completed" ? "#F0FDF4" : c.color, color: c.label === "Completed" ? "#16a34a" : "#fff", fontSize: 12, fontWeight: 600, textAlign: "center", cursor: "pointer" }}>
                  {c.btn}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── History Page ──────────────────────────────────────────────────────────────
function HistoryPage() {
  const [filter, setFilter] = useState("Today");
  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {["Today", "This Week", "This Month"].map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{ padding: "7px 16px", borderRadius: 20, border: `1.5px solid ${filter === t ? C.orange : C.border}`, background: filter === t ? C.orange : "#fff", color: filter === t ? "#fff" : C.textMid, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>{t}</button>
        ))}
      </div>
      <table style={{ width: "100%", borderCollapse: "collapse", background: C.card, borderRadius: 14, overflow: "hidden", border: `1px solid ${C.border}` }}>
        <thead>
          <tr>{["Order #","Date","Type","Items","Prep Time","Status","Actions"].map(h => (
            <th key={h} style={{ padding: "12px 18px", textAlign: "left", fontSize: 11, fontWeight: 700, color: C.textLight, letterSpacing: "0.07em", textTransform: "uppercase", borderBottom: `1px solid ${C.border}`, background: C.bg }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {ORDERS.map(o => (
            <tr key={o.id}>
              <td style={{ padding: "13px 18px", fontSize: 13, fontWeight: 700, color: C.textDark, borderBottom: `1px solid ${C.border}` }}>{o.id}</td>
              <td style={{ padding: "13px 18px", fontSize: 13, color: C.textDark, borderBottom: `1px solid ${C.border}` }}>{o.date}</td>
              <td style={{ padding: "13px 18px", borderBottom: `1px solid ${C.border}` }}>
                <span style={{ padding: "3px 10px", borderRadius: 6, background: C.bg, border: `1px solid ${C.border}`, fontSize: 12, color: C.textDark }}>{o.type}</span>
              </td>
              <td style={{ padding: "13px 18px", fontSize: 13, color: C.textDark, borderBottom: `1px solid ${C.border}` }}>{o.items}</td>
              <td style={{ padding: "13px 18px", fontSize: 13, color: C.textDark, borderBottom: `1px solid ${C.border}` }}>{o.prep}</td>
              <td style={{ padding: "13px 18px", borderBottom: `1px solid ${C.border}` }}>
                <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: o.status === "New" ? C.orangeLight : "#F0FDF4", color: o.status === "New" ? C.orange : "#16a34a" }}>{o.status}</span>
              </td>
              <td style={{ padding: "13px 18px", fontSize: 13, color: C.orange, fontWeight: 600, cursor: "pointer", borderBottom: `1px solid ${C.border}` }}>View details ›</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Settings Page ─────────────────────────────────────────────────────────────
function SettingsPage() {
  const [autoSort, setAutoSort] = useState(true);
  const [urgent,   setUrgent]   = useState(true);
  const [sound,    setSound]    = useState(true);
  const [push,     setPush]     = useState(true);
  const [theme,    setTheme]    = useState("Light");

  const Toggle = ({ val, set }) => (
    <button onClick={() => set(v => !v)} style={{ width: 42, height: 24, borderRadius: 12, background: val ? C.orange : C.border, border: "none", position: "relative", cursor: "pointer", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 3, left: val ? 20 : 3, width: 18, height: 18, borderRadius: "50%", background: "#fff", transition: "left 0.2s", boxShadow: "0 1px 4px rgba(0,0,0,0.2)" }} />
    </button>
  );

  const SCard = ({ children }) => (
    <div style={{ background: C.card, borderRadius: 14, padding: "22px 24px", border: `1px solid ${C.border}` }}>{children}</div>
  );

  const SRow = ({ label, sub, right }) => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
      <div><div style={{ fontSize: 13, fontWeight: 500, color: C.textDark }}>{label}</div>{sub && <div style={{ fontSize: 11, color: C.textMid }}>{sub}</div>}</div>
      {right}
    </div>
  );

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <SCard>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.textDark, marginBottom: 4 }}>Kitchen preferences</div>
        <div style={{ fontSize: 12, color: C.textMid, marginBottom: 18 }}>How orders flow into your station.</div>
        <SRow label="Auto-sort by oldest first" sub="New orders appear at the top" right={<Toggle val={autoSort} set={setAutoSort} />} />
        <SRow label="Highlight urgent orders" sub="Pulsing red ring on cards over 20 min" right={<Toggle val={urgent} set={setUrgent} />} />
      </SCard>
      <SCard>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.textDark, marginBottom: 4 }}>Notification & sound alerts</div>
        <div style={{ fontSize: 12, color: C.textMid, marginBottom: 18 }}>Stay alert without missing a beat.</div>
        <SRow label="New order sound" sub="Play a chime when a new ticket arrives" right={<Toggle val={sound} set={setSound} />} />
        <SRow label="Browser push notifications" sub="Receive alerts even in background" right={<Toggle val={push} set={setPush} />} />
      </SCard>
      <SCard>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.textDark, marginBottom: 4 }}>Theme</div>
        <div style={{ fontSize: 12, color: C.textMid, marginBottom: 18 }}>Choose what's easiest on your eyes.</div>
        <div style={{ display: "flex", gap: 10 }}>
          {["Light","Dark","System"].map(t => (
            <button key={t} onClick={() => setTheme(t)} style={{ flex: 1, padding: 9, borderRadius: 8, border: `1.5px solid ${theme === t ? C.orange : C.border}`, background: theme === t ? C.orangeLight : "#fff", color: theme === t ? C.orange : C.textMid, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>{t}</button>
          ))}
        </div>
      </SCard>
      <SCard>
        <div style={{ fontSize: 15, fontWeight: 700, color: C.textDark, marginBottom: 4 }}>Profile</div>
        <div style={{ fontSize: 12, color: C.textMid, marginBottom: 18 }}>Your station identity.</div>
        <SRow label="Full name" right={<input defaultValue="Arjun Kapoor" style={{ padding: "7px 12px", borderRadius: 8, border: `1.5px solid ${C.border}`, fontSize: 13, width: 160, outline: "none" }} />} />
        <SRow label="Station" right={<select style={{ padding: "7px 12px", borderRadius: 8, border: `1.5px solid ${C.border}`, fontSize: 13, outline: "none" }}><option>Station 1 · Hot Line</option><option>Station 2</option></select>} />
      </SCard>
    </div>
  );
}

// ── Page heading per active page ──────────────────────────────────────────────
const PAGE_META = {
  kitchen:  { label: "KITCHEN DISPLAY SYSTEM", title: "Live Orders Board",  sub: "" },
  history:  { label: "ARCHIVE",                title: "Order History",      sub: "Lookup past orders, prep times and outcomes." },
  settings: { label: "WORKSPACE",              title: "Settings",           sub: "Tune the display to your kitchen rhythm." },
};

// ─── SaffronKDS — Dashboard only ────────────────────────────────────────────
// Receives the logged-in username via `user` and calls onLogout() when the
// person clicks Logout. Parent (App.js) decides what to render after that
// (e.g. back to the SaffronPOS login page).

export default function SaffronKDS({ user = "Guest", onLogout = () => {} }) {
  const [active, setActive] = useState("kitchen");

  const initials = user.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
  const meta     = PAGE_META[active];

  const handleLogout = () => {
    setActive("kitchen");
    onLogout();
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: C.bg, fontFamily: "'Inter','Segoe UI',sans-serif", overflow: "hidden" }}>

      {/* ── Sidebar ── */}
      <aside style={{ width: 240, minWidth: 240, background: C.sidebar, borderRight: `1px solid ${C.border}`, display: "flex", flexDirection: "column", padding: "20px 0" }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 20px 24px 20px", borderBottom: `1px solid ${C.border}` }}>
          <ChefLogo size={42} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: C.textDark }}>Saffron KDS</div>
            <div style={{ fontSize: 11, color: C.textMid }}>Kitchen Display</div>
          </div>
        </div>

        {/* Nav items */}
        <div style={{ padding: "18px 20px 8px", fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", color: C.textLight, textTransform: "uppercase" }}>Workspace</div>
        <nav style={{ flex: 1, padding: "0 10px" }}>
          {NAV_ITEMS.map(item => {
            const isActive = active === item.id;
            return (
              <button key={item.id} onClick={() => setActive(item.id)}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, marginBottom: 4, cursor: "pointer", fontSize: 14, fontWeight: isActive ? 600 : 400, color: isActive ? C.orange : C.textMid, background: isActive ? C.orangeLight : "transparent", border: "none", width: "100%", textAlign: "left", position: "relative" }}>
                <Icon d={ICONS[item.id]} size={17} stroke={isActive ? C.orange : C.textMid} />
                {item.label}
                {isActive && <span style={{ width: 7, height: 7, borderRadius: "50%", background: C.orange, position: "absolute", right: 12 }} />}
              </button>
            );
          })}
        </nav>

        {/* Logout */}
        <div style={{ padding: "12px 10px 0", borderTop: `1px solid ${C.border}` }}>
          <button
            onClick={handleLogout}
            onMouseEnter={e => { e.currentTarget.style.color = "#ef4444"; e.currentTarget.style.background = "#FEF2F2"; }}
            onMouseLeave={e => { e.currentTarget.style.color = C.textMid;  e.currentTarget.style.background = "transparent"; }}
            style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 8, cursor: "pointer", fontSize: 14, color: C.textMid, background: "transparent", border: "none", width: "100%", textAlign: "left" }}>
            <Icon d={ICONS.logout} size={17} />
            Logout
          </button>
        </div>
      </aside>

      {/* ── Right side ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* ── Navbar — ALWAYS "KITCHEN DISPLAY SYSTEM / Live Orders Board" ── */}
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 28px", height: 60, background: C.card, borderBottom: `1px solid ${C.border}`, flexShrink: 0 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.orange, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              Kitchen Display System
            </div>
            <div style={{ fontSize: 17, fontWeight: 700, color: C.textDark, marginTop: 1 }}>
              Live Orders Board
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Clock />
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 10px", borderRadius: 8, background: C.bg, border: `1px solid ${C.border}` }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: C.orange, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{initials}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.textDark }}>{user}</div>
                <div style={{ fontSize: 11, color: C.textMid }}>Kitchen Staff</div>
              </div>
            </div>
          </div>
        </header>

        {/* ── Page content ── */}
        <main style={{ flex: 1, overflowY: "auto", padding: 28 }}>
          {/* Page heading changes per page */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.orange, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 4 }}>{meta.label}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: C.textDark, marginBottom: meta.sub ? 4 : 0 }}>{meta.title}</div>
            {meta.sub && <div style={{ fontSize: 13, color: C.textMid }}>{meta.sub}</div>}
          </div>

          {active === "kitchen"  && <KitchenPage />}
          {active === "history"  && <HistoryPage />}
          {active === "settings" && <SettingsPage />}
        </main>
      </div>
    </div>
  );
}
