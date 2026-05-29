import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { inter } from "../shared/fonts";

// ─── Colors ──────────────────────────────────────────────────────────────────
const NAVY   = "#1e3278";
const WHITE  = "#ffffff";
const TEXT   = "#1a1f36";
const MUTED  = "#6b7a99";
const BLUE   = "#2563eb";
const GREEN  = "#10b981";
const RED    = "#ef4444";
const ORANGE = "#f59e0b";
const BORDER = "rgba(210,220,240,0.7)";

// ─── Glass card ───────────────────────────────────────────────────────────────
const glass = (extra?: React.CSSProperties): React.CSSProperties => ({
  background: "rgba(255,255,255,0.92)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: "1px solid rgba(255,255,255,0.80)",
  borderRadius: 12,
  boxShadow: [
    "0 2px 16px rgba(30,60,120,0.07)",
    "0 1px 3px rgba(30,60,120,0.04)",
    "inset 0 1px 0 rgba(255,255,255,0.98)",
    "inset 0 -1px 0 rgba(200,215,240,0.3)",
  ].join(","),
  ...extra,
});

// ─── Donut segment helper ─────────────────────────────────────────────────────
const donutSeg = (
  cx: number, cy: number, R: number, r: number,
  deg0: number, deg1: number
): string => {
  const rad = (d: number) => ((d - 90) * Math.PI) / 180;
  const x0R = cx + R * Math.cos(rad(deg0)); const y0R = cy + R * Math.sin(rad(deg0));
  const x1R = cx + R * Math.cos(rad(deg1)); const y1R = cy + R * Math.sin(rad(deg1));
  const x0r = cx + r * Math.cos(rad(deg0)); const y0r = cy + r * Math.sin(rad(deg0));
  const x1r = cx + r * Math.cos(rad(deg1)); const y1r = cy + r * Math.sin(rad(deg1));
  const lg = (deg1 - deg0) > 180 ? 1 : 0;
  return `M${x0R},${y0R} A${R},${R},0,${lg},1,${x1R},${y1R} L${x1r},${y1r} A${r},${r},0,${lg},0,${x0r},${y0r} Z`;
};

// ─── Sidebar nav ──────────────────────────────────────────────────────────────
const NAV = [
  { label: "Dashboard",  d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { label: "Sales",      d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" },
  { label: "Purchase",   d: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
  { label: "Finance",    d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "Production", d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" },
  { label: "Inventory",  d: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label: "Tasks",      d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
  { label: "Leads",      d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
  { label: "Assets",     d: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
  { label: "HR",         d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
  { label: "Master",     d: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" },
  { label: "Reports",    d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { label: "Settings",   d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" },
];

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const Sidebar: React.FC = () => (
  <div style={{
    width: 185, flexShrink: 0, height: "100%",
    background: `linear-gradient(175deg, ${NAVY} 0%, #192e6e 100%)`,
    display: "flex", flexDirection: "column",
    borderRight: "1px solid rgba(255,255,255,0.07)",
  }}>
    <div style={{
      padding: "14px 16px 11px",
      borderBottom: "1px solid rgba(255,255,255,0.09)",
      display: "flex", flexDirection: "column", gap: 1,
    }}>
      <span style={{ fontFamily: inter, fontSize: 20, fontWeight: 800, color: WHITE, letterSpacing: "-0.02em", lineHeight: 1 }}>C&L</span>
      <span style={{ fontFamily: inter, fontSize: 8.5, color: "rgba(255,255,255,0.50)", letterSpacing: "0.07em", textTransform: "uppercase" }}>Cloud ERP</span>
    </div>
    <div style={{ flex: 1, paddingTop: 5, overflowY: "hidden" }}>
      {NAV.map((item) => (
        <div key={item.label} style={{
          display: "flex", alignItems: "center", gap: 9,
          padding: "5.5px 12px 5.5px 14px",
          background: "transparent",
          borderLeft: "3px solid transparent",
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke="rgba(255,255,255,0.52)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={item.d}/>
          </svg>
          <span style={{ fontFamily: inter, fontSize: 10.5, color: "rgba(255,255,255,0.58)" }}>
            {item.label}
          </span>
        </div>
      ))}
    </div>
  </div>
);

// ─── Toolbar ──────────────────────────────────────────────────────────────────
const Toolbar: React.FC = () => (
  <div style={{
    height: 44, flexShrink: 0,
    background: WHITE, borderBottom: `1px solid ${BORDER}`,
    display: "flex", alignItems: "center", padding: "0 14px", gap: 2,
  }}>
    {/* Inactive tab */}
    <div style={{
      display: "flex", alignItems: "center", gap: 5,
      padding: "5px 10px", borderRadius: 6,
    }}>
      <span style={{ fontFamily: inter, fontSize: 11, color: MUTED }}>Dashboard</span>
      <span style={{ fontFamily: inter, fontSize: 11, color: "rgba(107,122,153,0.5)" }}>×</span>
    </div>
    {/* Active tab */}
    <div style={{
      display: "flex", alignItems: "center", gap: 5,
      background: "#eff6ff", borderRadius: 6, padding: "5px 10px",
      border: "1px solid #bfdbfe",
    }}>
      <span style={{ fontFamily: inter, fontSize: 11, fontWeight: 600, color: BLUE }}>Smart Insights</span>
      <span style={{ fontFamily: inter, fontSize: 11, color: "#93c5fd" }}>×</span>
    </div>
    <div style={{ flex: 1 }}/>
    {/* Bell with badge */}
    <div style={{ position: "relative", marginRight: 8 }}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
        stroke={MUTED} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
      </svg>
      <div style={{
        position: "absolute", top: -5, right: -6,
        background: BLUE, borderRadius: "50%", width: 13, height: 13,
        display: "flex", alignItems: "center", justifyContent: "center",
        border: "1.5px solid white",
      }}>
        <span style={{ fontFamily: inter, fontSize: 6, color: WHITE, fontWeight: 700 }}>9</span>
      </div>
    </div>
    {/* User */}
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{
        width: 26, height: 26, borderRadius: "50%",
        background: `linear-gradient(135deg, ${BLUE}, #7c3aed)`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontFamily: inter, fontSize: 9, fontWeight: 700, color: WHITE }}>AU</span>
      </div>
      <div>
        <div style={{ fontFamily: inter, fontSize: 9.5, fontWeight: 600, color: TEXT, lineHeight: 1.2 }}>Admin User</div>
        <div style={{ fontFamily: inter, fontSize: 8, color: MUTED }}>Administrator</div>
      </div>
    </div>
  </div>
);

// ─── Alert banner ─────────────────────────────────────────────────────────────
const ALERTS = [
  { text: "₹15.34 L blocked in 17 dead stock items", bg: "#fff7ed", color: "#c2410c", border: "#fed7aa" },
  { text: "4 customer(s) at high churn risk",        bg: "#fef2f2", color: "#dc2626", border: "#fecaca" },
  { text: "1 raw material(s) critically low",        bg: "#fdf2f8", color: "#be185d", border: "#fbcfe8" },
  { text: "7 product(s) with unhealthy margins (<10%)", bg: "#fef2f2", color: "#dc2626", border: "#fecaca" },
  { text: "₹31.68 L money bleeding — 3 critical",   bg: "#fef2f2", color: "#b91c1c", border: "#fca5a5" },
];

const AlertBanner: React.FC = () => (
  <div style={{
    display: "flex", alignItems: "center", gap: 8,
    padding: "6px 10px",
    background: "rgba(255,255,255,0.95)", borderRadius: 8,
    border: `1px solid ${BORDER}`,
    overflow: "hidden", flexShrink: 0,
  }}>
    {/* Bell + count */}
    <div style={{ display: "flex", alignItems: "center", gap: 5, flexShrink: 0 }}>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2" strokeLinecap="round">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
      </svg>
      <div style={{
        background: ORANGE, borderRadius: "50%", width: 15, height: 15,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontFamily: inter, fontSize: 7.5, fontWeight: 700, color: WHITE }}>7</span>
      </div>
    </div>
    {/* Alert chips */}
    {ALERTS.map((a) => (
      <div key={a.text} style={{
        display: "flex", alignItems: "center", gap: 4,
        background: a.bg, border: `1px solid ${a.border}`, borderRadius: 20,
        padding: "2px 8px", flexShrink: 0,
      }}>
        <div style={{ width: 5, height: 5, borderRadius: "50%", background: a.color, flexShrink: 0 }}/>
        <span style={{ fontFamily: inter, fontSize: 8, color: a.color, whiteSpace: "nowrap" }}>
          {a.text}
        </span>
      </div>
    ))}
  </div>
);

// ─── Tab navigation ───────────────────────────────────────────────────────────
const TAB_ITEMS = ["Overview", "Finance", "Sales", "Inventory", "Purchase", "Production"];

const TabNav: React.FC = () => (
  <div style={{
    display: "flex", alignItems: "center", gap: 0,
    background: "rgba(255,255,255,0.95)", borderRadius: 8,
    border: `1px solid ${BORDER}`, padding: "0 10px",
    height: 32, flexShrink: 0,
  }}>
    {TAB_ITEMS.map((tab, i) => (
      <div key={tab} style={{
        display: "flex", alignItems: "center", gap: 5,
        padding: "0 10px", height: "100%",
        borderBottom: i === 0 ? `2px solid ${BLUE}` : "2px solid transparent",
        marginBottom: i === 0 ? -1 : 0,
      }}>
        {i === 0 && (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
            stroke={BLUE} strokeWidth="2" strokeLinecap="round">
            <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
          </svg>
        )}
        <span style={{
          fontFamily: inter, fontSize: 10.5,
          fontWeight: i === 0 ? 600 : 400,
          color: i === 0 ? BLUE : MUTED,
        }}>
          {tab}
        </span>
      </div>
    ))}
    <div style={{ flex: 1 }}/>
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={MUTED} strokeWidth="2" strokeLinecap="round">
      <path d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
    </svg>
  </div>
);

// ─── Period filter row ────────────────────────────────────────────────────────
const PERIOD_OPTS = ["7D", "30D", "90D", "Quarter", "FY", "12M"];

const PeriodFilter: React.FC = () => (
  <div style={{
    display: "flex", alignItems: "center", gap: 4,
    background: "rgba(255,255,255,0.95)", borderRadius: 8,
    border: `1px solid ${BORDER}`, padding: "4px 10px",
    height: 28, flexShrink: 0,
  }}>
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={MUTED} strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
    </svg>
    <span style={{ fontFamily: inter, fontSize: 9.5, fontWeight: 500, color: TEXT }}>Period</span>
    <div style={{ width: 1, height: 14, background: BORDER, margin: "0 4px" }}/>
    {PERIOD_OPTS.map((opt) => (
      <span key={opt} style={{
        fontFamily: inter, fontSize: 9.5, color: MUTED,
        padding: "1px 6px", borderRadius: 4,
        background: "transparent",
      }}>{opt}</span>
    ))}
    <div style={{ width: 1, height: 14, background: BORDER, margin: "0 4px" }}/>
    <span style={{ fontFamily: inter, fontSize: 9, color: MUTED }}>From Date</span>
    <span style={{ fontFamily: inter, fontSize: 9, color: "rgba(107,122,153,0.4)" }}>→</span>
    <span style={{ fontFamily: inter, fontSize: 9, color: MUTED }}>To Date</span>
    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={MUTED} strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>
    </svg>
  </div>
);

// ─── KPI cards ────────────────────────────────────────────────────────────────
const KPIS = [
  {
    label: "Inactive Customers", dot: "#f59e0b", value: "12", sub: "12 need follow-up",
    iconBg: "#eff6ff",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="4" fill="#93c5fd"/>
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      </svg>
    ),
  },
  {
    label: "At Risk / Lost", dot: RED, value: "4", sub: "2 lost, 2 at risk",
    iconBg: "#fff1f2",
    icon: (
      <svg width="24" height="22" viewBox="0 0 24 22" fill="none">
        <path d="M12 2L2 19h20L12 2z" fill="#fca5a5" stroke="#ef4444" strokeWidth="1.5" strokeLinejoin="round"/>
        <line x1="12" y1="9" x2="12" y2="14" stroke="#ef4444" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="12" cy="17" r="1" fill="#ef4444"/>
      </svg>
    ),
  },
  {
    label: "Champions (RFM)", dot: GREEN, value: "2", sub: "of 10 customers",
    iconBg: "#f0fdf4",
    icon: (
      <svg width="24" height="22" viewBox="0 0 28 24" fill="none">
        <path d="M4 8l4 4 6-8 6 8 4-4v8a2 2 0 01-2 2H6a2 2 0 01-2-2V8z" fill="#86efac" stroke="#10b981" strokeWidth="1.5" strokeLinejoin="round"/>
        <rect x="5" y="18" width="18" height="3" rx="1.5" fill="#10b981"/>
      </svg>
    ),
  },
  {
    label: "Seasonality", dot: "#f59e0b", value: "11", sub: "Peak: Jul",
    iconBg: "#eff6ff",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4" width="18" height="18" rx="2" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1.5"/>
        <path d="M16 2v4M8 2v4M3 10h18" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="7" y="13" width="3" height="3" rx="0.5" fill="#2563eb"/>
        <rect x="11" y="13" width="3" height="3" rx="0.5" fill="#2563eb"/>
      </svg>
    ),
  },
];

const KPICard: React.FC<{ kpi: typeof KPIS[0]; w: number; anim?: React.CSSProperties }> = ({ kpi, w, anim }) => (
  <div style={{ ...glass(), width: w, height: 84, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 3, flexShrink: 0, ...anim }}>
    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      <div style={{ width: 7, height: 7, borderRadius: "50%", background: kpi.dot, flexShrink: 0 }}/>
      <span style={{ fontFamily: inter, fontSize: 9.5, fontWeight: 500, color: MUTED, flex: 1 }}>{kpi.label}</span>
    </div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontFamily: inter, fontSize: 26, fontWeight: 700, color: TEXT, lineHeight: 1 }}>{kpi.value}</div>
        <div style={{ fontFamily: inter, fontSize: 8.5, color: MUTED, marginTop: 2 }}>{kpi.sub}</div>
      </div>
      <div style={{
        width: 38, height: 38, borderRadius: "50%",
        background: kpi.iconBg,
        display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
      }}>
        {kpi.icon}
      </div>
    </div>
  </div>
);

// ─── Smart Insight text box ───────────────────────────────────────────────────
const DETAIL_INSIGHT = [
  "4 customer(s) showing critical disengagement (270+ days). 4 customer(s) flagged as At Risk/Lost by RFM analysis.",
  "2 champion customer(s) — nurture these relationships. Busiest sales month: Jul. 11 product(s) show seasonal peaks.",
];
const OVERVIEW_INSIGHT = [
  "5 areas need attention: 4 customers at high churn risk · ₹15.34 L capital blocked in dead stock · 1 raw material(s) critically low ·",
  "7 product(s) with unhealthy profit margins · ₹31.68 L total money bleeding across 6 modules.",
];
const InsightBox: React.FC<{ lines?: string[] }> = ({ lines = DETAIL_INSIGHT }) => (
  <div style={{
    ...glass(),
    padding: "9px 12px",
    display: "flex", gap: 10, alignItems: "flex-start", flexShrink: 0,
    border: "1px solid #bfdbfe",
    background: "rgba(239,246,255,0.85)",
  }}>
    <div style={{
      background: BLUE, borderRadius: 5, padding: "3px 7px", flexShrink: 0, marginTop: 1,
    }}>
      <span style={{ fontFamily: inter, fontSize: 7.5, fontWeight: 700, color: WHITE, letterSpacing: "0.05em" }}>SMART INSIGHT</span>
    </div>
    <div>
      {lines.map((l, i) => (
        <div key={i} style={{ fontFamily: inter, fontSize: 9, color: TEXT, lineHeight: 1.5 }}>{l}</div>
      ))}
    </div>
  </div>
);

// ─── Customer Inactivity Donut ────────────────────────────────────────────────
const InactivityDonut: React.FC<{ p: number }> = ({ p }) => {
  const CX = 90, CY = 90, R = 72, r = 44;
  // Segments: High Risk 38%, Moderate 44%, Low 18%
  const segs = [
    { pct: 0.44, color: ORANGE,  label: "Moderate Risk (90-270 days)", pctLabel: "44%" },
    { pct: 0.38, color: RED,     label: "High Risk (270+ days)",        pctLabel: "38%" },
    { pct: 0.18, color: GREEN,   label: "Low Risk (< 90 days)",         pctLabel: "18%" },
  ];
  let deg = 0;
  const paths = segs.map((s) => {
    const sweep = s.pct * 360 * p;
    const path = donutSeg(CX, CY, R, r, deg, deg + sweep);
    deg += sweep;
    return { path, color: s.color };
  });

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, height: "100%", width: "100%" }}>
      {/* Donut */}
      <div style={{ position: "relative", width: 180, height: 180, flexShrink: 0 }}>
        <svg width={180} height={180} viewBox="0 0 180 180">
          {/* Background ring */}
          <circle cx={CX} cy={CY} r={(R + r) / 2} fill="none"
            stroke="#f1f5f9" strokeWidth={R - r}/>
          {paths.map((pt, i) => (
            <path key={i} d={pt.path} fill={pt.color}/>
          ))}
          {/* White center */}
          <circle cx={CX} cy={CY} r={r - 2} fill={WHITE}/>
        </svg>
      </div>
      {/* Legend */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {segs.map((s) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ width: 9, height: 9, borderRadius: "50%", background: s.color, flexShrink: 0 }}/>
            <div>
              <div style={{ fontFamily: inter, fontSize: 8.5, color: MUTED }}>{s.label}</div>
            </div>
            <div style={{ marginLeft: "auto", paddingLeft: 8 }}>
              <span style={{ fontFamily: inter, fontSize: 9.5, fontWeight: 700, color: TEXT }}>{s.pctLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Inactive Customers Table ─────────────────────────────────────────────────
const TABLE_ROWS = [
  { customer: "Arjun Pramod",    days: 277, orders: 0 },
  { customer: "Arjun Pramod",    days: 277, orders: 0 },
  { customer: "Tirumula Plastic",days: 277, orders: 0 },
  { customer: "Arjun Pramod",    days: 277, orders: 0 },
];

const InactiveTable: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%" }}>
    {/* Table header info */}
    <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8, flexShrink: 0 }}>
      <span style={{ fontFamily: inter, fontSize: 11, fontWeight: 700, color: TEXT }}>Inactive Customers</span>
      <span style={{ fontFamily: inter, fontSize: 9, color: MUTED }}>No orders in extended period</span>
    </div>
    {/* Column headers */}
    <div style={{
      display: "flex", gap: 4, padding: "5px 8px",
      background: "#f8fafc", borderRadius: "6px 6px 0 0",
      borderBottom: `1px solid ${BORDER}`,
      flexShrink: 0,
    }}>
      {[["Customer", 2], ["Days Inactive", 1], ["Orders", 0.7], ["Risk", 0.8], ["Action", 1]].map(([h, flex]) => (
        <span key={h as string} style={{
          fontFamily: inter, fontSize: 8.5, fontWeight: 600, color: MUTED,
          flex: flex as number,
        }}>
          {h}
        </span>
      ))}
    </div>
    {/* Rows */}
    {TABLE_ROWS.map((row, i) => (
      <div key={i} style={{
        display: "flex", gap: 4, padding: "7px 8px",
        borderBottom: i < TABLE_ROWS.length - 1 ? `1px solid ${BORDER}` : "none",
        background: i % 2 === 0 ? WHITE : "#fafbfd",
        alignItems: "center",
      }}>
        <span style={{ fontFamily: inter, fontSize: 9, color: TEXT, flex: 2, fontWeight: 500 }}>{row.customer}</span>
        <span style={{ fontFamily: inter, fontSize: 9, color: TEXT, flex: 1 }}>{row.days}</span>
        <span style={{ fontFamily: inter, fontSize: 9, color: TEXT, flex: 0.7 }}>{row.orders}</span>
        <div style={{ flex: 0.8 }}>
          <span style={{
            fontFamily: inter, fontSize: 7.5, fontWeight: 700, color: WHITE,
            background: RED, borderRadius: 4, padding: "2px 6px",
          }}>CRITICAL</span>
        </div>
        <span style={{ fontFamily: inter, fontSize: 9, color: BLUE, fontWeight: 500, flex: 1, cursor: "default" }}>
          Urgent outreach
        </span>
      </div>
    ))}
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════════
// OVERVIEW VIEW (module health, radar, issues, needs-attention)
// ═══════════════════════════════════════════════════════════════════════════════
const OVERVIEW_KPIS = [
  { label: "Inventory", dot: RED, value: "18", sub: "Needs action", iconBg: "#eff6ff",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg> },
  { label: "Finance", dot: RED, value: "10", sub: "Needs action", iconBg: "#eff6ff",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="18" height="13" rx="2" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1.6"/><path d="M3 10h18" stroke="#2563eb" strokeWidth="1.6"/><circle cx="17" cy="14.5" r="1.5" fill="#2563eb"/></svg> },
  { label: "Sales", dot: RED, value: "14", sub: "Needs action", iconBg: "#eff6ff",
    icon: <svg width="22" height="22" viewBox="0 0 24 22" fill="none"><rect x="3" y="12" width="4" height="8" rx="1" fill="#2563eb"/><rect x="10" y="7" width="4" height="13" rx="1" fill="#2563eb" fillOpacity="0.85"/><rect x="17" y="3" width="4" height="17" rx="1" fill="#2563eb" fillOpacity="0.7"/></svg> },
  { label: "Purchase", dot: GREEN, value: "0", sub: "All healthy", iconBg: "#eff6ff",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg> },
  { label: "Production", dot: RED, value: "2", sub: "Needs action", iconBg: "#eff6ff",
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 21h18M5 21V11l5 3V11l5 3V7l4 2v12" fill="#bfdbfe" stroke="#2563eb" strokeWidth="1.6" strokeLinejoin="round"/></svg> },
];

// Radar — Department Health Score
const RadarChart: React.FC<{ p: number }> = ({ p }) => {
  const cx = 120, cy = 118, R = 84;
  const axes = ["Inventory", "Finance", "Sales", "Purchase", "Production"];
  const vals = [0.72, 0.82, 0.56, 0.9, 0.74];
  const dotColors = [RED, GREEN, GREEN, GREEN, RED];
  const ang = (i: number) => (-90 + i * 72) * Math.PI / 180;
  const pt = (i: number, rad: number) => ({ x: cx + R * rad * Math.cos(ang(i)), y: cy + R * rad * Math.sin(ang(i)) });
  const poly = (rad: number | number[]) => axes.map((_, i) => { const q = pt(i, Array.isArray(rad) ? rad[i] : rad); return `${i === 0 ? "M" : "L"}${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join(" ") + " Z";
  return (
    <svg width="240" height="236" viewBox="0 0 240 236" style={{ display: "block" }}>
      {[0.25, 0.5, 0.75, 1].map((r) => <path key={r} d={poly(r)} fill="none" stroke={BORDER} strokeWidth="1"/>)}
      {axes.map((_, i) => { const q = pt(i, 1); return <line key={i} x1={cx} y1={cy} x2={q.x} y2={q.y} stroke={BORDER} strokeWidth="1"/>; })}
      {["75", "50", "25"].map((t, i) => <text key={t} x={cx + 4} y={cy - R * (0.75 - i * 0.25) + 3} fontFamily={inter} fontSize="7" fill={MUTED}>{t}</text>)}
      <path d={poly(vals.map((v) => v * p))} fill="rgba(37,99,235,0.18)" stroke={BLUE} strokeWidth="2" strokeLinejoin="round"/>
      {axes.map((_, i) => { const q = pt(i, vals[i] * p); return <circle key={i} cx={q.x} cy={q.y} r="3.5" fill={dotColors[i]} stroke="#fff" strokeWidth="1.2"/>; })}
      {axes.map((label, i) => { const q = pt(i, 1.2); return <text key={label} x={q.x} y={q.y + 3} textAnchor="middle" fontFamily={inter} fontSize="8" fontWeight={600} fill={TEXT}>{label}</text>; })}
    </svg>
  );
};

// Issues by Severity bar chart
const IssuesBar: React.FC<{ p: number }> = ({ p }) => {
  const data = [{ label: "Critical", v: 4, c: RED }, { label: "Warning", v: 8, c: ORANGE }, { label: "Normal", v: 1, c: GREEN }];
  const MAX = 8, W = 300, H = 196, lpad = 22, bpad = 22, tpad = 6;
  const usableH = H - bpad - tpad;
  const bw = 46, gap = (W - lpad - 3 * bw) / 4;
  return (
    <svg width="100%" height="196" viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      {[0, 2, 4, 6, 8].map((t) => { const y = tpad + usableH - (t / MAX) * usableH; return (
        <g key={t}><line x1={lpad} y1={y} x2={W} y2={y} stroke={BORDER} strokeWidth="0.6" strokeDasharray="3 2"/><text x={lpad - 4} y={y + 3} textAnchor="end" fontFamily={inter} fontSize="7" fill={MUTED}>{t}</text></g>
      ); })}
      {data.map((d, i) => { const bh = (d.v / MAX) * usableH * p; const x = lpad + gap + i * (bw + gap); const y = tpad + usableH - bh; return (
        <g key={d.label}><rect x={x} y={y} width={bw} height={bh} rx="4" fill={d.c}/><text x={x + bw / 2} y={H - 6} textAnchor="middle" fontFamily={inter} fontSize="8.5" fill={MUTED}>{d.label}</text></g>
      ); })}
    </svg>
  );
};

// Needs Your Attention list
const ATTENTION = [
  { c: ORANGE, title: "₹15.34 L blocked in 17 dead stock items", desc: "No movement for 90+ days. Run clearance sale or bundle offers to free working capital." },
  { c: ORANGE, title: "4 customer(s) at high churn risk", desc: "4 critical (270+ days). Launch re-engagement campaign." },
  { c: BLUE, title: "1 auto-purchase order(s) ready", desc: "Best vendors pre-selected. Estimated cost: ₹35.1 K. One-click PO generation available." },
  { c: RED, title: "1 raw material(s) critically low", desc: "Less than 15 days of stock remaining. Procure immediately to avoid production halt." },
  { c: RED, title: "7 product(s) with unhealthy margins (< 10%)", desc: "Overall margin: -58.8%. Review pricing strategy or reduce costs." },
];
const NeedsAttention: React.FC = () => (
  <div style={{ ...glass(), flex: 1, height: "100%", padding: "12px 12px", display: "flex", flexDirection: "column", overflow: "hidden" }}>
    <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 8, flexShrink: 0 }}>
      <span style={{ fontFamily: inter, fontSize: 11.5, fontWeight: 700, color: TEXT }}>Needs Your Attention</span>
      <span style={{ fontFamily: inter, fontSize: 8.5, color: MUTED }}>8 alerts</span>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 7, overflow: "hidden" }}>
      {ATTENTION.map((a, i) => (
        <div key={i} style={{
          display: "flex", gap: 8, alignItems: "flex-start",
          padding: "7px 9px", borderRadius: 8,
          background: "rgba(255,255,255,0.7)", borderLeft: `3px solid ${a.c}`,
          boxShadow: "0 1px 4px rgba(30,60,120,0.05)",
        }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: a.c, flexShrink: 0, marginTop: 3 }}/>
          <div>
            <div style={{ fontFamily: inter, fontSize: 9, fontWeight: 600, color: TEXT, lineHeight: 1.35 }}>{a.title}</div>
            <div style={{ fontFamily: inter, fontSize: 8, color: MUTED, lineHeight: 1.4, marginTop: 2 }}>{a.desc}</div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Chart-type tab pills helper
const ChartTabs: React.FC<{ tabs: string[] }> = ({ tabs }) => (
  <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
    {tabs.map((t, i) => (
      <div key={t} style={{ padding: "3px 10px", borderRadius: 6, background: i === 0 ? BLUE : "transparent", border: i === 0 ? "none" : `1px solid ${BORDER}` }}>
        <span style={{ fontFamily: inter, fontSize: 9, fontWeight: 600, color: i === 0 ? WHITE : MUTED }}>{t}</span>
      </div>
    ))}
  </div>
);

// ─── Main export ──────────────────────────────────────────────────────────────
export const CodedSmartInsights: React.FC<{ view?: "overview" | "detail"; startFrame?: number }> = ({ view = "detail", startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const lf = frame - startFrame;
  const p = Math.min(1, interpolate(lf, [0, 50], [0, 1], { extrapolateRight: "clamp" }));

  // staggered entrance helpers
  const eoc = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
  const kpiIn = (i: number): React.CSSProperties => {
    const e = eoc((lf - i * 3) / 14);
    return { opacity: e, transform: `translateY(${(1 - e) * 20}px) scale(${0.95 + e * 0.05})` };
  };
  const bodyIn = (delay: number): React.CSSProperties => {
    const e = eoc((lf - delay) / 18);
    return { opacity: e, transform: `translateY(${(1 - e) * 26}px)` };
  };

  const SIDEBAR_W = 185;
  const CONTENT_W = 1100 - SIDEBAR_W; // 915
  const PAD = 8;
  const INNER_W = CONTENT_W - PAD * 2; // 899

  const KPI_W = Math.floor((INNER_W - PAD * (view === "overview" ? 4 : 3)) / (view === "overview" ? 5 : 4));

  // Charts row height calculation
  // Toolbar: 44, body: 536
  // padding: 8+8=16 → inner: 520
  // alert: 34, gap:5, tabNav:32, period:28, gap:6, kpi:84, gap:7, insight:52, gap:7
  // charts: 520 - 34 - 5 - 32 - 28 - 6 - 84 - 7 - 52 - 7 = 265
  const CHART_H = 265;
  const LEFT_W = 420;

  return (
    <div style={{
      display: "flex", width: 1100, height: 580, overflow: "hidden",
      fontFamily: inter,
    }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div style={{
        width: CONTENT_W, height: 580,
        background: "linear-gradient(145deg, #f3f5fb 0%, #eef0fa 100%)",
        display: "flex", flexDirection: "column", overflow: "hidden",
      }}>
        <Toolbar />

        {/* Body */}
        <div style={{
          flex: 1, overflow: "hidden",
          padding: PAD,
          display: "flex", flexDirection: "column", gap: 5,
        }}>
          {/* Alert banner */}
          <AlertBanner />

          {/* Tab navigation */}
          <TabNav />

          {/* Period filter */}
          <PeriodFilter />

          {view === "overview" ? (
            <>
              {/* KPI Cards — 5 module health */}
              <div style={{ display: "flex", gap: PAD, flexShrink: 0 }}>
                {OVERVIEW_KPIS.map((kpi, i) => <KPICard key={kpi.label} kpi={kpi as typeof KPIS[0]} w={KPI_W} anim={kpiIn(i)}/>)}
              </div>
              {/* Bottom: left (insight + radar/issues) | right (needs attention) */}
              <div style={{ display: "flex", gap: PAD, flex: 1, minHeight: 0, ...bodyIn(18) }}>
                <div style={{ flex: 2.05, display: "flex", flexDirection: "column", gap: 6, minHeight: 0 }}>
                  <InsightBox lines={OVERVIEW_INSIGHT} />
                  <div style={{ display: "flex", gap: PAD, flex: 1, minHeight: 0 }}>
                    <div style={{ ...glass(), flex: 1, padding: "9px 11px", display: "flex", flexDirection: "column", gap: 5, overflow: "hidden" }}>
                      <ChartTabs tabs={["Radar", "Bar", "Polar"]} />
                      <span style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: TEXT, textAlign: "center" }}>Department Health Score</span>
                      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}><RadarChart p={p} /></div>
                    </div>
                    <div style={{ ...glass(), flex: 1, padding: "9px 11px", display: "flex", flexDirection: "column", gap: 5, overflow: "hidden" }}>
                      <ChartTabs tabs={["Bar", "Doughnut", "Pie"]} />
                      <span style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: TEXT, textAlign: "center" }}>Issues by Severity (13 total)</span>
                      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}><IssuesBar p={p} /></div>
                    </div>
                  </div>
                </div>
                <NeedsAttention />
              </div>
            </>
          ) : (
            <>
              {/* KPI Cards */}
              <div style={{ display: "flex", gap: PAD, flexShrink: 0 }}>
                {KPIS.map((kpi, i) => <KPICard key={kpi.label} kpi={kpi} w={KPI_W} anim={kpiIn(i)}/>)}
              </div>

              {/* Smart Insight box */}
              <div style={bodyIn(14)}><InsightBox /></div>

              {/* Charts Row */}
              <div style={{ display: "flex", gap: PAD, flexShrink: 0, height: CHART_H, ...bodyIn(20) }}>
                {/* Left — Customer Inactivity Distribution */}
                <div style={{ ...glass(), width: LEFT_W, height: CHART_H, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 8, overflow: "hidden" }}>
                  <ChartTabs tabs={["Doughnut", "Pie", "Bar"]} />
                  <span style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: TEXT, flexShrink: 0 }}>
                    Customer Inactivity Distribution
                  </span>
                  <div style={{ flex: 1, overflow: "hidden" }}>
                    <InactivityDonut p={p}/>
                  </div>
                </div>

                {/* Right — Inactive Customers Table */}
                <div style={{ ...glass(), flex: 1, height: CHART_H, padding: "10px 12px", overflow: "hidden" }}>
                  <InactiveTable />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
