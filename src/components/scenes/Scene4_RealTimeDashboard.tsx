import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { inter } from "../shared/fonts";

// ═══════════════════════════════════════════════════════════════
// EASING  — cubic-bezier(0.16, 1, 0.3, 1)
// ═══════════════════════════════════════════════════════════════
const easeOutExpo = (t: number): number => {
  const c = Math.max(0, Math.min(1, t));
  return c === 0 ? 0 : c === 1 ? 1 : 1 - Math.pow(2, -10 * c);
};
const easeOut = (t: number): number => {
  const c = Math.max(0, Math.min(1, t));
  return 1 - (1 - c) * (1 - c);
};
const prog = (f: number, s: number, e: number): number =>
  Math.max(0, Math.min(1, (f - s) / (e - s)));

// ═══════════════════════════════════════════════════════════════
// CONSTANTS
// ═══════════════════════════════════════════════════════════════
const NAVY   = "#0a1628";
const BLUE   = "#2563eb";
const GR100  = "#f8f9fc";
const GR300  = "#dde3ef";
const GR500  = "#6e7fa3";
const GREEN  = "#16a34a";
const TEAL   = "#0d9488";
const RED    = "#dc2626";
const ORANGE = "#ea580c";
const SIDEBAR_NAVY = "#0f1c3a";
const SIDEBAR_NAVY2 = "#162040";
const BAR_GREEN  = "#22c55e";
const BAR_TEAL   = "#2dd4bf";
const BAR_MINT   = "#86efac";
const BAR_CORAL  = "#fca5a5";

// ═══════════════════════════════════════════════════════════════
// MINI BAR CHART
// ═══════════════════════════════════════════════════════════════
interface Bar { h: number; color?: string }
const MiniBarChart: React.FC<{
  bars: Bar[];
  defaultColor: string;
  maxLabel: string;
  midLabel: string;
  zeroLabel: string;
  frame: number;
  startFrame: number;
  stagger?: number;
}> = ({ bars, defaultColor, maxLabel, midLabel, zeroLabel, frame, startFrame, stagger = 3 }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 80, position: "relative" }}>
    {/* Y-axis labels */}
    <div style={{
      position: "absolute", left: -28, top: 0, bottom: 0,
      display: "flex", flexDirection: "column", justifyContent: "space-between",
      width: 26,
    }}>
      {[maxLabel, midLabel, zeroLabel].map((l, i) => (
        <span key={i} style={{ fontFamily: inter, fontSize: 7, color: GR500, textAlign: "right", lineHeight: 1 }}>{l}</span>
      ))}
    </div>
    {/* Bars */}
    {bars.map((bar, i) => {
      const p = easeOutExpo(prog(frame, startFrame + i * stagger, startFrame + i * stagger + 18));
      return (
        <div key={i} style={{ flex: 1, height: "100%", display: "flex", alignItems: "flex-end" }}>
          <div style={{
            width: "100%",
            height: `${bar.h}%`,
            background: bar.color ?? defaultColor,
            borderRadius: "2px 2px 0 0",
            transform: `scaleY(${p})`,
            transformOrigin: "bottom center",
          }}/>
        </div>
      );
    })}
  </div>
);

// ═══════════════════════════════════════════════════════════════
// CASHFLOW CHART  (positive + negative bars from midline)
// ═══════════════════════════════════════════════════════════════
const CashflowChart: React.FC<{
  frame: number; startFrame: number;
}> = ({ frame, startFrame }) => {
  const bars = [
    { h: 50, pos: true  },
    { h: 80, pos: true  },
    { h: 65, pos: true  },
    { h: 35, pos: false },
    { h: 55, pos: false },
    { h: 30, pos: false },
  ];
  return (
    <div style={{ height: 80, position: "relative" }}>
      {/* Y labels */}
      <div style={{ position: "absolute", left: -32, top: 0, bottom: 0, width: 28, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {["200K","100K","0","-100K"].map((l, i) => (
          <span key={i} style={{ fontFamily: inter, fontSize: 7, color: GR500, textAlign: "right" }}>{l}</span>
        ))}
      </div>
      {/* Midline */}
      <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 1, background: GR300 }}/>
      {/* Bars */}
      <div style={{ display: "flex", alignItems: "center", gap: 3, height: "100%" }}>
        {bars.map((bar, i) => {
          const p = easeOutExpo(prog(frame, startFrame + i * 3, startFrame + i * 3 + 16));
          const barH = `${(bar.h / 100) * 50}%`;
          return (
            <div key={i} style={{ flex: 1, height: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
              {bar.pos ? (
                <div style={{
                  position: "absolute", bottom: "50%", width: "100%",
                  height: barH, background: BAR_MINT, borderRadius: "2px 2px 0 0",
                  transform: `scaleY(${p})`, transformOrigin: "bottom center",
                }}/>
              ) : (
                <div style={{
                  position: "absolute", top: "50%", width: "100%",
                  height: barH, background: BAR_CORAL, borderRadius: "0 0 2px 2px",
                  transform: `scaleY(${p})`, transformOrigin: "top center",
                }}/>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// FADE ROW
// ═══════════════════════════════════════════════════════════════
const FadeRow: React.FC<{
  children: React.ReactNode; frame: number; startFrame: number; style?: React.CSSProperties;
}> = ({ children, frame, startFrame, style }) => {
  const p = easeOutExpo(prog(frame, startFrame, startFrame + 16));
  return (
    <div style={{
      opacity: p,
      transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px)`,
      ...style,
    }}>
      {children}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// SIDEBAR
// ═══════════════════════════════════════════════════════════════
const NAV_ITEMS = [
  { label: "Dashboard",  active: true,  d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { label: "Sales",      active: false, d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" },
  { label: "Purchase",   active: false, d: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
  { label: "Finance",    active: false, d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "Production", active: false, d: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" },
  { label: "Inventory",  active: false, d: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label: "Taxes",      active: false, d: "M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
  { label: "Leads",      active: false, d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
  { label: "Assets",     active: false, d: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
  { label: "HR",         active: false, d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
  { label: "Master",     active: false, d: "M4 6h16M4 10h16M4 14h16M4 18h16" },
  { label: "Reports",    active: false, d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
];

const Sidebar: React.FC = () => (
  <div style={{
    width: 178, flexShrink: 0,
    background: `linear-gradient(180deg, ${SIDEBAR_NAVY} 0%, ${SIDEBAR_NAVY2} 100%)`,
    display: "flex", flexDirection: "column", height: "100%", overflow: "hidden",
  }}>
    {/* Logo */}
    <div style={{ padding: "18px 14px 14px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
      <div style={{
        width: 42, height: 42, borderRadius: 10,
        background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        marginBottom: 8,
      }}>
        <span style={{ fontFamily: inter, fontSize: 14, fontWeight: 900, color: "#fff", letterSpacing: "-0.02em" }}>C&L</span>
      </div>
      <div style={{ fontFamily: inter, fontSize: 8.5, color: "rgba(255,255,255,0.4)", letterSpacing: "0.06em" }}>Cloud ERP</div>
    </div>

    {/* Nav items */}
    <div style={{ flex: 1, overflowY: "hidden", paddingTop: 6 }}>
      {NAV_ITEMS.map((item, i) => (
        <div key={i} style={{
          display: "flex", alignItems: "center", gap: 8,
          padding: "7px 14px",
          background: item.active ? "rgba(37,99,235,0.2)" : "transparent",
          borderLeft: item.active ? "3px solid #3b82f6" : "3px solid transparent",
          opacity: item.active ? 1 : 0.55,
        }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
            stroke={item.active ? "#3b82f6" : "white"} strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round">
            <path d={item.d}/>
          </svg>
          <span style={{ fontFamily: inter, fontSize: 10.5, fontWeight: item.active ? 600 : 400, color: item.active ? "#3b82f6" : "white" }}>
            {item.label}
          </span>
        </div>
      ))}
    </div>

    {/* Settings */}
    <div style={{ padding: "10px 14px 14px", borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", gap: 8, opacity: 0.55 }}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
      </svg>
      <span style={{ fontFamily: inter, fontSize: 10.5, color: "white" }}>Settings</span>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// DASHBOARD MAIN CONTENT
// ═══════════════════════════════════════════════════════════════
const METRICS = [
  { label: "Sales",       value: "Rs. 4,52,800", change: "12.5%", up: true,  color: GREEN   },
  { label: "Purchase",    value: "Rs. 2,18,500", change: "8.3%",  up: true,  color: ORANGE  },
  { label: "Receivables", value: "Rs. 1,85,200", change: "5.2%",  up: true,  color: GREEN   },
  { label: "Payables",    value: "Rs. 97,600",   change: "3.1%",  up: false, color: RED     },
  { label: "Cash/Bank",   value: "Rs. 6,42,350", change: "2.5%",  up: true,  color: GREEN   },
];

const WORK_ORDERS = [
  { product: "Premium Plastic Bowl", qty: "1000", done: "750",  pending: "250", status: "In Progress", sC: BLUE   },
  { product: "Stainless Steel Box",  qty: "500",  done: "500",  pending: "0",   status: "Completed",   sC: GREEN  },
  { product: "Glass Jar 500ml",      qty: "800",  done: "200",  pending: "600", status: "In Progress", sC: BLUE   },
  { product: "Aluminium Tray",       qty: "300",  done: "150",  pending: "150", status: "Pending",     sC: ORANGE },
];

const PRODUCTS_NOT_SOLD = [
  { name: "Decorative Candle Set",  qty: "1,250" },
  { name: "Ceramic Flower Vase",    qty: "980"   },
  { name: "Wooden Photo Frame",     qty: "760"   },
  { name: "LED Table Lamp",         qty: "620"   },
  { name: "Wall Clock",             qty: "410"   },
];

const PENDING = [
  { label: "Purchase Orders",   amt: "Rs. 45,250" },
  { label: "Sales Invoices",    amt: "Rs. 78,600" },
  { label: "Work Orders",       amt: "Rs. 32,150" },
  { label: "Other Receivables", amt: "Rs. 18,900" },
];

const DashboardContent: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const gstSpr = spring({ frame: frame - 22, fps, config: { mass: 0.5, stiffness: 130, damping: 14 } });

  return (
    <div style={{
      flex: 1, background: GR100, overflow: "hidden",
      display: "flex", flexDirection: "column", gap: 0,
    }}>
      {/* ── Header bar ── */}
      <div style={{
        background: "#fff", borderBottom: `1px solid ${GR300}`,
        padding: "9px 18px", display: "flex", alignItems: "center", justifyContent: "space-between",
        flexShrink: 0,
      }}>
        <span style={{ fontFamily: inter, fontSize: 14, fontWeight: 700, color: NAVY }}>Dashboard</span>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Bell */}
          <div style={{ position: "relative" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GR500} strokeWidth="1.8" strokeLinecap="round">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
            </svg>
            <div style={{ position: "absolute", top: -2, right: -2, width: 7, height: 7, borderRadius: "50%", background: BLUE, border: "1.5px solid white" }}/>
          </div>
          {/* Avatar */}
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ width: 26, height: 26, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: inter, fontSize: 9, fontWeight: 700, color: "#fff" }}>AU</span>
            </div>
            <div>
              <div style={{ fontFamily: inter, fontSize: 9.5, fontWeight: 600, color: NAVY, lineHeight: 1.2 }}>Admin User</div>
              <div style={{ fontFamily: inter, fontSize: 7.5, color: GR500 }}>Administrator</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── KPI Cards row ── */}
      <div style={{ display: "flex", gap: 8, padding: "10px 14px 8px", flexShrink: 0 }}>
        {METRICS.map((m, i) => {
          const p = easeOutExpo(prog(frame, 20 + i * 4, 44 + i * 4));
          return (
            <div key={i} style={{
              flex: 1, background: "#fff", borderRadius: 10,
              padding: "10px 12px", border: `1px solid ${GR300}`,
              boxShadow: "0 1px 4px rgba(10,20,60,0.05)",
              opacity: p,
              transform: `scale(${interpolate(p, [0, 1], [0.92, 1.0])})`,
            }}>
              <div style={{ fontFamily: inter, fontSize: 8.5, color: GR500, marginBottom: 5, fontWeight: 500 }}>{m.label}</div>
              <div style={{ fontFamily: inter, fontSize: 14, fontWeight: 700, color: NAVY, letterSpacing: "-0.02em", marginBottom: 5 }}>{m.value}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <div style={{ width: 14, height: 14, borderRadius: 3, background: `${m.color}18`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke={m.color} strokeWidth="2.5" strokeLinecap="round">
                    {m.up
                      ? <path d="M7 17L17 7M17 7H7M17 7v10"/>
                      : <path d="M7 7L17 17M17 17H7M17 17V7"/>
                    }
                  </svg>
                </div>
                <span style={{ fontFamily: inter, fontSize: 8, color: m.color, fontWeight: 500 }}>{m.change} vs Last Month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Charts row ── */}
      <div style={{ display: "flex", gap: 8, padding: "0 14px 8px", flexShrink: 0 }}>
        {/* Chart 1: Top 5 Items Sold */}
        {[{
          title: "Top 5 Items Sold (Last 30 days)",
          bars: [{ h: 100 }, { h: 65 }, { h: 44 }, { h: 28 }, { h: 14 }],
          color: BAR_GREEN, max: "150K", mid: "75K", zero: "0", start: 36,
        }, {
          title: "Top 5 Customers (Last 6 Months)",
          bars: [{ h: 100 }, { h: 75 }, { h: 56 }, { h: 40 }, { h: 22 }],
          color: BAR_TEAL, max: "60K", mid: "30K", zero: "0", start: 40,
        }, {
          title: "Top 5 Profit-Making Items",
          bars: [{ h: 100 }, { h: 64 }, { h: 42 }, { h: 27 }, { h: 14 }],
          color: BAR_TEAL, max: "15K", mid: "7.5K", zero: "0", start: 44,
        }].map((chart, ci) => (
          <div key={ci} style={{ flex: 1, background: "#fff", borderRadius: 10, padding: "10px 10px 8px 38px", border: `1px solid ${GR300}` }}>
            <div style={{ fontFamily: inter, fontSize: 8.5, fontWeight: 600, color: NAVY, marginBottom: 8 }}>{chart.title}</div>
            <MiniBarChart
              bars={chart.bars} defaultColor={chart.color}
              maxLabel={chart.max} midLabel={chart.mid} zeroLabel={chart.zero}
              frame={frame} startFrame={chart.start}
            />
          </div>
        ))}

        {/* Chart 4: Cashflow */}
        <div style={{ flex: 1, background: "#fff", borderRadius: 10, padding: "10px 10px 8px 38px", border: `1px solid ${GR300}` }}>
          <div style={{ fontFamily: inter, fontSize: 8.5, fontWeight: 600, color: NAVY, marginBottom: 8 }}>Last 6 Month's Cashflow</div>
          <CashflowChart frame={frame} startFrame={48} />
        </div>
      </div>

      {/* ── Middle row: Financial Year + Work Orders ── */}
      <div style={{ display: "flex", gap: 8, padding: "0 14px 8px", flexShrink: 0 }}>
        {/* Financial Year */}
        <div style={{ width: 260, background: "#fff", borderRadius: 10, padding: "10px 14px", border: `1px solid ${GR300}` }}>
          <div style={{ fontFamily: inter, fontSize: 9, fontWeight: 600, color: NAVY, marginBottom: 10 }}>Financial Year (2026)</div>
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { label: "Total Income",   value: "Rs. 24,75,800", color: GREEN  },
              { label: "Total Expense",  value: "Rs. 18,37,650", color: ORANGE },
              { label: "Net Profit",     value: "Rs. 6,38,150",  color: BLUE   },
            ].map((item, i) => {
              const p = easeOutExpo(prog(frame, 42 + i * 4, 60 + i * 4));
              return (
                <div key={i} style={{ flex: 1, opacity: p }}>
                  <div style={{ fontFamily: inter, fontSize: 7.5, color: GR500, marginBottom: 4, fontWeight: 500 }}>{item.label}</div>
                  <div style={{ fontFamily: inter, fontSize: 11, fontWeight: 700, color: item.color, letterSpacing: "-0.015em" }}>{item.value}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Work Orders */}
        <div style={{ flex: 1, background: "#fff", borderRadius: 10, padding: "10px 14px", border: `1px solid ${GR300}` }}>
          <div style={{ fontFamily: inter, fontSize: 9, fontWeight: 600, color: NAVY, marginBottom: 8 }}>Work Orders</div>
          {/* Table header */}
          <div style={{ display: "flex", borderBottom: `1px solid ${GR300}`, paddingBottom: 5, marginBottom: 3 }}>
            {["Product","Qty","Done","Pending","Status"].map((h, i) => (
              <div key={h} style={{ flex: [2,1,1,1,1.2][i], fontFamily: inter, fontSize: 7.5, fontWeight: 600, color: GR500 }}>{h}</div>
            ))}
          </div>
          {WORK_ORDERS.map((row, i) => (
            <FadeRow key={i} frame={frame} startFrame={46 + i * 4}
              style={{ display: "flex", alignItems: "center", padding: "4.5px 0", borderBottom: i < WORK_ORDERS.length - 1 ? `1px solid ${GR300}` : "none" }}>
              <div style={{ flex: 2, fontFamily: inter, fontSize: 8.5, color: NAVY, fontWeight: 400 }}>{row.product}</div>
              <div style={{ flex: 1, fontFamily: inter, fontSize: 8.5, color: GR500 }}>{row.qty}</div>
              <div style={{ flex: 1, fontFamily: inter, fontSize: 8.5, color: GR500 }}>{row.done}</div>
              <div style={{ flex: 1, fontFamily: inter, fontSize: 8.5, color: GR500 }}>{row.pending}</div>
              <div style={{ flex: 1.2 }}>
                <span style={{
                  fontFamily: inter, fontSize: 7.5, fontWeight: 600,
                  color: row.sC, background: `${row.sC}15`,
                  padding: "2px 6px", borderRadius: 5,
                }}>{row.status}</span>
              </div>
            </FadeRow>
          ))}
        </div>
      </div>

      {/* ── Bottom row: Product Not Sold + Pending ── */}
      <div style={{ display: "flex", gap: 8, padding: "0 14px 10px", flex: 1 }}>
        {/* Product Not Sold */}
        <div style={{ width: 310, background: "#fff", borderRadius: 10, padding: "10px 14px", border: `1px solid ${GR300}` }}>
          <div style={{ fontFamily: inter, fontSize: 9, fontWeight: 600, color: NAVY, marginBottom: 8 }}>Product Not Sold</div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 5, borderBottom: `1px solid ${GR300}`, marginBottom: 3 }}>
            <span style={{ fontFamily: inter, fontSize: 7.5, fontWeight: 600, color: GR500 }}>Product Name</span>
            <span style={{ fontFamily: inter, fontSize: 7.5, fontWeight: 600, color: GR500 }}>Stock Quantity</span>
          </div>
          {PRODUCTS_NOT_SOLD.map((p, i) => (
            <FadeRow key={i} frame={frame} startFrame={54 + i * 3}
              style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", borderBottom: i < PRODUCTS_NOT_SOLD.length - 1 ? `1px solid ${GR300}` : "none" }}>
              <span style={{ fontFamily: inter, fontSize: 8.5, color: BLUE, fontWeight: 400 }}>{p.name}</span>
              <span style={{ fontFamily: inter, fontSize: 8.5, color: GR500 }}>{p.qty}</span>
            </FadeRow>
          ))}
        </div>

        {/* Pending */}
        <div style={{ flex: 1, background: "#fff", borderRadius: 10, padding: "10px 14px", border: `1px solid ${GR300}` }}>
          <div style={{ fontFamily: inter, fontSize: 9, fontWeight: 600, color: NAVY, marginBottom: 8 }}>Pending</div>
          <div style={{ display: "flex", justifyContent: "space-between", paddingBottom: 5, borderBottom: `1px solid ${GR300}`, marginBottom: 3 }}>
            <span style={{ fontFamily: inter, fontSize: 7.5, fontWeight: 600, color: GR500 }}>Particulars</span>
            <span style={{ fontFamily: inter, fontSize: 7.5, fontWeight: 600, color: GR500 }}>Amount</span>
          </div>
          {PENDING.map((row, i) => (
            <FadeRow key={i} frame={frame} startFrame={56 + i * 3}
              style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", borderBottom: `1px solid ${GR300}` }}>
              <span style={{ fontFamily: inter, fontSize: 8.5, color: GR500 }}>{row.label}</span>
              <span style={{ fontFamily: inter, fontSize: 8.5, color: GR500, textAlign: "right" }}>{row.amt}</span>
            </FadeRow>
          ))}
          {/* Total Pending */}
          <FadeRow frame={frame} startFrame={70}
            style={{ display: "flex", justifyContent: "space-between", padding: "7px 0 0" }}>
            <span style={{ fontFamily: inter, fontSize: 10, fontWeight: 700, color: BLUE }}>Total Pending</span>
            <span style={{ fontFamily: inter, fontSize: 10, fontWeight: 700, color: BLUE }}>Rs. 1,74,900</span>
          </FadeRow>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// BROWSER CHROME
// ═══════════════════════════════════════════════════════════════
const BrowserChrome: React.FC = () => (
  <div style={{
    height: 46, background: "#f5f6f7",
    borderBottom: "1px solid #e0e2e5",
    display: "flex", alignItems: "center",
    padding: "0 14px", gap: 8, flexShrink: 0,
  }}>
    {/* Traffic lights */}
    <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
      {["#FF5F57","#FFBD2E","#28C840"].map((c, i) => (
        <div key={i} style={{ width: 11, height: 11, borderRadius: "50%", background: c }}/>
      ))}
    </div>
    {/* URL bar */}
    <div style={{
      flex: 1, maxWidth: 480, margin: "0 auto",
      height: 26, borderRadius: 13,
      background: "#fff", border: "1px solid #dde2ea",
      display: "flex", alignItems: "center",
      padding: "0 10px", gap: 5,
    }}>
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={GR500} strokeWidth="2" strokeLinecap="round">
        <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
      </svg>
      <span style={{ fontFamily: inter, fontSize: 9, color: GR500, flex: 1, textAlign: "center" }}>app.cnl.erp.com</span>
      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={GR500} strokeWidth="2" strokeLinecap="round">
        <path d="M23 4v6h-6M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>
      </svg>
    </div>
    {/* Action buttons */}
    <div style={{ display: "flex", gap: 8, flexShrink: 0, marginLeft: "auto" }}>
      {["+","⬆","+"]. map((icon, i) => (
        <div key={i} style={{ width: 22, height: 22, borderRadius: 5, background: "rgba(0,0,0,0.06)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 11, color: "#666" }}>{icon}</span>
        </div>
      ))}
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// MAIN EXPORT  (96 frames @ 30fps)
// ═══════════════════════════════════════════════════════════════
export const Scene4_RealTimeDashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: Isometric dolly-out arrival (0-35)
  const arrivalP = easeOutExpo(prog(frame, 0, 35));
  const browserTy = interpolate(arrivalP, [0, 1], [70, 0]);
  const browserTx = interpolate(arrivalP, [0, 1], [25, 0]);
  const browserSc = interpolate(arrivalP, [0, 1], [1.12, 1.0]);

  // Title mask reveal (0-28)
  const titleP = easeOutExpo(prog(frame, 0, 28));
  const titleY  = interpolate(titleP, [0, 1], [-100, 0]);
  const titleOp = easeOut(prog(frame, 0, 20));

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: inter }}>
      {/* ── Background ── */}
      <AbsoluteFill style={{
        background: "linear-gradient(150deg, #f2f5ff 0%, #eef3ff 40%, #f8fbff 100%)",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, #bcc8e6 1px, transparent 1px)",
          backgroundSize: "30px 30px", opacity: 0.26,
        }}/>
      </AbsoluteFill>

      {/* ── Top title ── */}
      <div style={{
        position: "absolute", top: 36, left: 0, right: 0,
        display: "flex", alignItems: "center", justifyContent: "center", gap: 14,
        opacity: titleOp,
        overflow: "hidden",
      }}>
        {/* Blue 2×2 grid icon */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, width: 36, height: 36,
          transform: `translateY(${titleY}%)`,
        }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{ background: BLUE, borderRadius: 4 }}/>
          ))}
        </div>
        {/* Title */}
        <div style={{ overflow: "hidden" }}>
          <span style={{
            display: "block", fontFamily: inter,
            fontSize: 52, fontWeight: 800,
            color: NAVY, letterSpacing: "-0.03em", lineHeight: 1,
            transform: `translateY(${titleY}%)`,
          }}>
            Real-Time Dashboard
          </span>
        </div>
      </div>

      {/* ── 3D perspective wrapper ── */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        paddingTop: 90,
        perspective: "1500px",
      }}>
        {/* Browser window */}
        <div style={{
          width: 1200, height: 710,
          transform: `translateY(${browserTy}px) translateX(${browserTx}px) scale(${browserSc}) rotateX(12deg) rotateY(-14deg) rotateZ(2deg)`,
          transformOrigin: "center center",
          willChange: "transform",
          borderRadius: 14,
          overflow: "hidden",
          background: "#ffffff",
          boxShadow: [
            "0 60px 180px rgba(15,40,140,0.22)",
            "0 30px 80px rgba(15,40,140,0.14)",
            "0 10px 30px rgba(0,0,0,0.1)",
            "0 2px 8px rgba(0,0,0,0.06)",
          ].join(", "),
          display: "flex", flexDirection: "column",
        }}>
          {/* Browser chrome */}
          <BrowserChrome />

          {/* App content */}
          <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
            <Sidebar />
            <DashboardContent frame={frame} fps={fps} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
