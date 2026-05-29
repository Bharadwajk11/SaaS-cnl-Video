import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { inter } from "../shared/fonts";

// ─── Colors ──────────────────────────────────────────────────────────────────
const NAVY   = "#1e3278";
const WHITE  = "#ffffff";
const TEXT   = "#1a1f36";
const MUTED  = "#6b7a99";
const BORDER = "rgba(210,220,240,0.7)";
const GREEN  = "#10b981";
const RED    = "#ef4444";
const TEAL   = "#20c997";
const BLUE   = "#2563eb";
const ORANGE = "#f59e0b";
const PURPLE = "#7c3aed";
const PINK   = "#f06292";

// ─── Glass card style ────────────────────────────────────────────────────────
const glass = (extra?: React.CSSProperties): React.CSSProperties => ({
  background: "rgba(255,255,255,0.92)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  border: `1px solid rgba(255,255,255,0.80)`,
  borderRadius: 12,
  boxShadow: [
    "0 2px 16px rgba(30,60,120,0.07)",
    "0 1px 3px rgba(30,60,120,0.04)",
    "inset 0 1px 0 rgba(255,255,255,0.98)",
    "inset 0 -1px 0 rgba(200,215,240,0.3)",
  ].join(","),
  ...extra,
});

// ─── Pie-segment SVG path helper ─────────────────────────────────────────────
const pieSeg = (cx: number, cy: number, r: number, deg0: number, deg1: number) => {
  const rad = (d: number) => ((d - 90) * Math.PI) / 180;
  const x0 = cx + r * Math.cos(rad(deg0));
  const y0 = cy + r * Math.sin(rad(deg0));
  const x1 = cx + r * Math.cos(rad(deg1));
  const y1 = cy + r * Math.sin(rad(deg1));
  const large = deg1 - deg0 > 180 ? 1 : 0;
  return `M${cx},${cy} L${x0},${y0} A${r},${r},0,${large},1,${x1},${y1} Z`;
};

// ─── Sidebar nav items ───────────────────────────────────────────────────────
const NAV = [
  { label: "Dashboard", active: true,
    d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { label: "Sales", active: false,
    d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" },
  { label: "Purchase", active: false,
    d: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
  { label: "Finance", active: false,
    d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "Production", active: false,
    d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" },
  { label: "Inventory", active: false,
    d: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label: "Tasks", active: false,
    d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" },
  { label: "Leads", active: false,
    d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
  { label: "Assets", active: false,
    d: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
  { label: "HR", active: false,
    d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
  { label: "Master", active: false,
    d: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" },
  { label: "Reports", active: false,
    d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
];

// ─── KPI data ─────────────────────────────────────────────────────────────────
const KPIS = [
  { label: "Sales",       value: "Rs. 0",         pct: "0%",    up: false,
    color: "#1e3278", icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" },
  { label: "Purchase",    value: "Rs. 0",         pct: "-100%", up: false,
    color: "#6d28d9", icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
  { label: "Receivables", value: "Rs. 1,250,000", pct: "5.2%",  up: true,
    color: "#0891b2", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Payables",    value: "Rs. 980,000",   pct: "3.1%",  up: false,
    color: "#dc2626", icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" },
  { label: "Cash/ Bank",  value: "Rs. 2,150,000", pct: "2.5%",  up: true,
    color: "#059669", icon: "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" },
];

// ─── Sidebar ─────────────────────────────────────────────────────────────────
const Sidebar: React.FC = () => (
  <div style={{
    width: 185, flexShrink: 0, height: "100%",
    background: `linear-gradient(175deg, ${NAVY} 0%, #192e6e 100%)`,
    display: "flex", flexDirection: "column",
    borderRight: "1px solid rgba(255,255,255,0.07)",
  }}>
    {/* Logo */}
    <div style={{
      padding: "14px 16px 11px",
      borderBottom: "1px solid rgba(255,255,255,0.09)",
      display: "flex", flexDirection: "column", gap: 1,
    }}>
      <span style={{ fontFamily: inter, fontSize: 20, fontWeight: 800, color: WHITE, letterSpacing: "-0.02em", lineHeight: 1 }}>
        C&L
      </span>
      <span style={{ fontFamily: inter, fontSize: 8.5, color: "rgba(255,255,255,0.50)", fontWeight: 400, letterSpacing: "0.07em", textTransform: "uppercase" }}>
        Cloud ERP
      </span>
    </div>
    {/* Nav */}
    <div style={{ flex: 1, paddingTop: 5, overflowY: "hidden" }}>
      {NAV.map((item) => (
        <div key={item.label} style={{
          display: "flex", alignItems: "center", gap: 9,
          padding: "6.5px 12px 6.5px 0",
          paddingLeft: item.active ? 11 : 14,
          background: item.active ? "rgba(255,255,255,0.11)" : "transparent",
          borderLeft: item.active ? "3px solid rgba(255,255,255,0.85)" : "3px solid transparent",
        }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
            stroke={item.active ? WHITE : "rgba(255,255,255,0.50)"}
            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d={item.d}/>
          </svg>
          <span style={{
            fontFamily: inter, fontSize: 10.5, lineHeight: 1,
            fontWeight: item.active ? 600 : 400,
            color: item.active ? WHITE : "rgba(255,255,255,0.55)",
          }}>
            {item.label}
          </span>
        </div>
      ))}
    </div>
  </div>
);

// ─── Toolbar ─────────────────────────────────────────────────────────────────
const Toolbar: React.FC = () => (
  <div style={{
    height: 44, flexShrink: 0,
    background: WHITE,
    borderBottom: `1px solid ${BORDER}`,
    display: "flex", alignItems: "center",
    padding: "0 14px", gap: 10,
  }}>
    {/* Active tab */}
    <div style={{
      display: "flex", alignItems: "center", gap: 5,
      background: "#eff6ff", borderRadius: 6,
      padding: "5px 10px", border: "1px solid #bfdbfe",
    }}>
      <span style={{ fontFamily: inter, fontSize: 11, fontWeight: 600, color: BLUE }}>Dashboard</span>
      <span style={{ fontFamily: inter, fontSize: 11, color: "#93c5fd" }}>×</span>
    </div>
    <div style={{ flex: 1 }}/>
    {/* Icons */}
    {[
      "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z",
      "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
    ].map((d, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke={MUTED} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={d}/>
      </svg>
    ))}
    {/* Bell with badge */}
    <div style={{ position: "relative" }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
        stroke={MUTED} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
      </svg>
      <div style={{
        position: "absolute", top: -4, right: -4,
        width: 10, height: 10, borderRadius: "50%",
        background: RED, border: "1.5px solid white",
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontFamily: inter, fontSize: 5.5, color: WHITE, fontWeight: 700 }}>1</span>
      </div>
    </div>
    {/* Add Custom Graph button */}
    <div style={{
      display: "flex", alignItems: "center", gap: 5,
      background: BLUE, borderRadius: 7, padding: "6px 12px",
    }}>
      <span style={{ fontFamily: inter, fontSize: 10.5, fontWeight: 600, color: WHITE }}>+ Add Custom Graph</span>
    </div>
    {/* Smart Insights button */}
    <div style={{
      display: "flex", alignItems: "center", gap: 5,
      border: "1px solid #bfdbfe", borderRadius: 7, padding: "5px 10px",
      background: "#eff6ff",
    }}>
      <span style={{ fontFamily: inter, fontSize: 10.5, fontWeight: 500, color: BLUE }}>Smart Insights</span>
      <div style={{
        background: BLUE, borderRadius: "50%", width: 14, height: 14,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontFamily: inter, fontSize: 7.5, color: WHITE, fontWeight: 700 }}>1</span>
      </div>
      <span style={{ fontFamily: inter, fontSize: 11, color: BLUE }}>›</span>
    </div>
    {/* User avatar */}
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{
        width: 26, height: 26, borderRadius: "50%",
        background: `linear-gradient(135deg, ${BLUE}, ${PURPLE})`,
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

// ─── KPI Card ────────────────────────────────────────────────────────────────
const KPICard: React.FC<{ kpi: typeof KPIS[0]; w: number; active?: boolean; anim?: React.CSSProperties }> = ({ kpi, w, active, anim }) => (
  <div style={{
    ...glass(active ? {
      border: "1.5px solid #2563eb",
      boxShadow: "0 0 0 3px rgba(37,99,235,0.14), 0 8px 22px rgba(37,99,235,0.2), inset 0 1px 0 rgba(255,255,255,0.98)",
      background: "rgba(239,246,255,0.96)",
    } : undefined),
    width: w, height: 86, padding: "10px 13px", display: "flex", flexDirection: "column", gap: 3, flexShrink: 0,
    ...anim,
  }}>
    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
        stroke={kpi.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={kpi.icon}/>
      </svg>
      <span style={{ fontFamily: inter, fontSize: 9.5, fontWeight: 500, color: MUTED }}>{kpi.label}</span>
      <div style={{ marginLeft: "auto" }}>
        <svg width="9" height="9" viewBox="0 0 10 10">
          {kpi.up
            ? <polygon points="5,1 9.5,8.5 0.5,8.5" fill={GREEN}/>
            : <polygon points="5,9 9.5,1.5 0.5,1.5" fill={RED}/>
          }
        </svg>
      </div>
    </div>
    <span style={{ fontFamily: inter, fontSize: 15.5, fontWeight: 700, color: TEXT, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
      {kpi.value}
    </span>
    <span style={{ fontFamily: inter, fontSize: 8.5, color: kpi.up ? GREEN : RED, fontWeight: 500 }}>
      {kpi.up ? "↑" : "↓"} {kpi.pct} from last week
    </span>
  </div>
);

// ─── Pie chart (Top 5 Items Sold) ────────────────────────────────────────────
type PieSeg = { pct: number; color: string; label: string };
const Top5PieChart: React.FC<{ p: number; segs: PieSeg[] }> = ({ p, segs }) => {
  const S = 90, cx = S / 2, cy = S / 2, r = S / 2 - 2;
  let deg = 0;
  const paths = segs.map((s) => {
    const d0 = deg, d1 = deg + s.pct * 360 * p;
    deg = d1;
    return { path: pieSeg(cx, cy, r, d0, d1), color: s.color, label: s.label };
  });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, height: "100%" }}>
      <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`} style={{ flexShrink: 0 }}>
        {paths.map((pt, i) => (
          <path key={i} d={pt.path} fill={pt.color} stroke={WHITE} strokeWidth="1.2"/>
        ))}
      </svg>
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {segs.map((s) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 7, height: 7, borderRadius: 2, background: s.color, flexShrink: 0 }}/>
            <span style={{ fontFamily: inter, fontSize: 8, color: MUTED }}>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Generic vertical bar chart ──────────────────────────────────────────────
type BarData = { bars: number[]; max: number; ticks: number[]; color: string; bw: number; gap: number };
const BarChart: React.FC<{ p: number; data: BarData }> = ({ p, data }) => {
  const { bars, max, ticks, color, bw, gap } = data;
  const W = 175, H = 110;
  const lpad = 30, bpad = 14;
  const usableH = H - bpad;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      {ticks.map((v) => {
        const y = bpad + usableH - (v / max) * usableH;
        return (
          <g key={v}>
            <line x1={lpad} y1={y} x2={W} y2={y} stroke={BORDER} strokeWidth="0.6" strokeDasharray="3 2"/>
            <text x={lpad - 3} y={y + 3} textAnchor="end" fontFamily={inter} fontSize="6" fill={MUTED}>
              {v === 0 ? "0" : `${v}K`}
            </text>
          </g>
        );
      })}
      {bars.map((v, i) => {
        const bh = (v / max) * usableH * p;
        const x = lpad + i * (bw + gap);
        const y = bpad + usableH - bh;
        return <rect key={i} x={x} y={y} width={bw} height={bh} rx="2" fill={color}/>;
      })}
    </svg>
  );
};

// ─── Last 6 Month Cashflow (grouped bars) ────────────────────────────────────
const CashflowBars: React.FC<{ p: number; groups: number[][]; colors: string[] }> = ({ p, groups, colors }) => {
  const MAX = 180;
  const W = 175, H = 110;
  const bw = 7, bGap = 2, groupGap = 6, lpad = 30, bpad = 14;
  const usableH = H - bpad;
  const yTicks = [80, 100, 120, 140, 160, 180];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      {yTicks.map((v) => {
        const y = bpad + usableH - ((v - 80) / (MAX - 80)) * usableH;
        return (
          <g key={v}>
            <line x1={lpad} y1={y} x2={W} y2={y} stroke={BORDER} strokeWidth="0.6" strokeDasharray="3 2"/>
            <text x={lpad - 3} y={y + 3} textAnchor="end" fontFamily={inter} fontSize="6" fill={MUTED}>{v}</text>
          </g>
        );
      })}
      {groups.map((grp, gi) => {
        const gx = lpad + gi * (3 * bw + 2 * bGap + groupGap);
        return grp.map((v, ci) => {
          const clampedV = Math.max(80, v);
          const bh = ((clampedV - 80) / (MAX - 80)) * usableH * p;
          const x = gx + ci * (bw + bGap);
          const y = bpad + usableH - bh;
          return <rect key={ci} x={x} y={y} width={bw} height={bh} rx="1.5" fill={colors[ci]}/>;
        });
      })}
    </svg>
  );
};

// ─── Financial Year donut ─────────────────────────────────────────────────────
const FinancialDonut: React.FC<{ p: number }> = ({ p }) => {
  const SIZE = 80, cx = SIZE / 2, cy = SIZE / 2;
  const R_OUTER = 34, R_INNER = 22;
  const slices = [
    { pct: 0.26, color: TEAL },
    { pct: 0.74, color: ORANGE },
  ];
  let deg = -90;
  const arcs = slices.map((s) => {
    const sweep = s.pct * 360 * p;
    const rad = (d: number) => (d * Math.PI) / 180;
    const x0o = cx + R_OUTER * Math.cos(rad(deg));
    const y0o = cy + R_OUTER * Math.sin(rad(deg));
    const x0i = cx + R_INNER * Math.cos(rad(deg));
    const y0i = cy + R_INNER * Math.sin(rad(deg));
    const x1o = cx + R_OUTER * Math.cos(rad(deg + sweep));
    const y1o = cy + R_OUTER * Math.sin(rad(deg + sweep));
    const x1i = cx + R_INNER * Math.cos(rad(deg + sweep));
    const y1i = cy + R_INNER * Math.sin(rad(deg + sweep));
    const large = sweep > 180 ? 1 : 0;
    const path = `M${x0o},${y0o} A${R_OUTER},${R_OUTER},0,${large},1,${x1o},${y1o} L${x1i},${y1i} A${R_INNER},${R_INNER},0,${large},0,${x0i},${y0i} Z`;
    deg += sweep;
    return { path, color: s.color };
  });
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, height: "100%" }}>
      {/* Donut */}
      <div style={{ position: "relative", width: SIZE, height: SIZE, flexShrink: 0 }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          {arcs.map((a, i) => <path key={i} d={a.path} fill={a.color}/>)}
        </svg>
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ fontFamily: inter, fontSize: 5.5, color: MUTED, textAlign: "center", lineHeight: 1.2 }}>
            Total{"\n"}Income
          </span>
          <span style={{ fontFamily: inter, fontSize: 6.5, fontWeight: 700, color: TEXT, lineHeight: 1.2 }}>
            Rs. 24,75,800
          </span>
        </div>
      </div>
      {/* Legend */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {[
          { dot: BLUE,   label: "Total Income",   value: "Rs. 24,75,800" },
          { dot: ORANGE, label: "Total Expense",  value: "Rs. 18,37,650" },
          { dot: TEAL,   label: "Net Profit",     value: "Rs. 6,38,150"  },
        ].map((row) => (
          <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: row.dot, flexShrink: 0 }}/>
            <div>
              <div style={{ fontFamily: inter, fontSize: 8, color: MUTED }}>{row.label}</div>
              <div style={{ fontFamily: inter, fontSize: 9, fontWeight: 600, color: TEXT }}>{row.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Sale Order Trends line chart ─────────────────────────────────────────────
const SalesTrends: React.FC<{ p: number; pts: number[]; color: string }> = ({ p, pts, color }) => {
  const labels = ["1 May", "7 May", "14 May", "21 May", "28 May", "", "31 May"];
  const MAX = 30, W = 490, H = 145;
  const lpad = 28, rpad = 10, tpad = 12, bpad = 22;
  const usableW = W - lpad - rpad, usableH = H - tpad - bpad;
  const coords = pts.map((v, i) => ({
    x: lpad + (i / (pts.length - 1)) * usableW,
    y: tpad + usableH - (v / MAX) * usableH,
  }));
  const visiblePts = Math.ceil(coords.length * p);
  const polyPts = coords.slice(0, visiblePts).map((c) => `${c.x},${c.y}`).join(" ");
  const yTicks = [0, 10, 20, 30];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
      {/* Grid lines + Y labels */}
      {yTicks.map((v) => {
        const y = tpad + usableH - (v / MAX) * usableH;
        return (
          <g key={v}>
            <line x1={lpad} y1={y} x2={W - rpad} y2={y} stroke={BORDER} strokeWidth="0.6" strokeDasharray="4 3"/>
            <text x={lpad - 3} y={y + 3} textAnchor="end" fontFamily={inter} fontSize="7" fill={MUTED}>{v}</text>
          </g>
        );
      })}
      {/* X-axis labels */}
      {labels.map((l, i) => l && (
        <text key={i}
          x={lpad + (i / (pts.length - 1)) * usableW}
          y={H - 5} textAnchor="middle"
          fontFamily={inter} fontSize="7" fill={MUTED}>
          {l}
        </text>
      ))}
      {/* Line */}
      {visiblePts > 1 && (
        <polyline points={polyPts} fill="none"
          stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      )}
      {/* Dots */}
      {coords.slice(0, visiblePts).map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r={4}
          fill={WHITE} stroke={color} strokeWidth="2"/>
      ))}
    </svg>
  );
};

// ─── Chart card wrapper ───────────────────────────────────────────────────────
const ChartCard: React.FC<{
  title: string; w?: number | string; h?: number; flex?: number; anim?: React.CSSProperties; children: React.ReactNode;
}> = ({ title, w, h, flex, anim, children }) => (
  <div style={{
    ...glass(),
    width: w, height: h, flex,
    padding: "10px 12px",
    display: "flex", flexDirection: "column", gap: 6,
    overflow: "hidden", flexShrink: 0,
    ...anim,
  }}>
    <span style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: TEXT, flexShrink: 0 }}>
      {title}
    </span>
    <div style={{ flex: 1, overflow: "hidden", display: "flex", alignItems: "flex-start" }}>
      {children}
    </div>
  </div>
);

// ─── DATASETS (Sales vs Purchase) ───────────────────────────────────────────
type Dataset = {
  kpi: string;
  pieTitle: string; pieSegs: PieSeg[];
  bar1Title: string; bar1: BarData;
  bar2Title: string; bar2: BarData;
  cashTitle: string; cashGroups: number[][]; cashColors: string[];
  lineTitle: string; linePts: number[]; lineColor: string;
};

const SALES_DATA: Dataset = {
  kpi: "Sales",
  pieTitle: "Top 5 Items Sold In Last 30 days",
  pieSegs: [
    { pct: 0.23, color: TEAL, label: "Item A" },
    { pct: 0.18, color: "#4e73df", label: "Item B" },
    { pct: 0.32, color: "#e74a3b", label: "Item C" },
    { pct: 0.17, color: ORANGE, label: "Item D" },
    { pct: 0.10, color: PURPLE, label: "Item E" },
  ],
  bar1Title: "Top 5 Customers (Last 6 Months)",
  bar1: { bars: [52, 45, 28, 18, 10, 6], max: 60, ticks: [0, 20, 40, 60], color: TEAL, bw: 16, gap: 8 },
  bar2Title: "Top 5 Profit-Making Items",
  bar2: { bars: [11.5, 2, 3.2, 4, 1.8], max: 12, ticks: [0, 2, 4, 8, 10, 12], color: TEAL, bw: 18, gap: 10 },
  cashTitle: "Last 6 Month's Cashflow",
  cashGroups: [[140, 160, 95], [120, 145, 80], [155, 170, 100], [100, 130, 70], [165, 180, 90], [85, 110, 55]],
  cashColors: ["#4e73df", TEAL, PINK],
  lineTitle: "Sale Order Trends",
  linePts: [5, 8, 12, 22, 16, 28, 29],
  lineColor: BLUE,
};

const PURCHASE_DATA: Dataset = {
  kpi: "Purchase",
  pieTitle: "Top 5 Items Purchased",
  pieSegs: [
    { pct: 0.28, color: PURPLE, label: "Item A" },
    { pct: 0.22, color: "#8b5cf6", label: "Item B" },
    { pct: 0.20, color: ORANGE, label: "Item C" },
    { pct: 0.16, color: "#0891b2", label: "Item D" },
    { pct: 0.14, color: "#f43f5e", label: "Item E" },
  ],
  bar1Title: "Top 5 Suppliers (Last 6 Months)",
  bar1: { bars: [48, 40, 33, 22, 15, 9], max: 50, ticks: [0, 10, 20, 30, 40, 50], color: PURPLE, bw: 16, gap: 8 },
  bar2Title: "Top 5 Cost Categories",
  bar2: { bars: [9.5, 6, 4.2, 3, 1.5], max: 10, ticks: [0, 2, 4, 6, 8, 10], color: PURPLE, bw: 18, gap: 10 },
  cashTitle: "Last 6 Month's Outflow",
  cashGroups: [[110, 150, 70], [95, 130, 60], [125, 160, 80], [80, 115, 50], [135, 170, 75], [70, 100, 45]],
  cashColors: [PURPLE, "#a78bfa", ORANGE],
  lineTitle: "Purchase Order Trends",
  linePts: [9, 14, 11, 19, 24, 21, 26],
  lineColor: PURPLE,
};

// ═══════════════════════════════════════════════════════════════════════════════
// MOBILE / PORTRAIT LAYOUT (for phone & tablet device mockups) — 360×720 design
// ═══════════════════════════════════════════════════════════════════════════════
export const CodedDashboardMobile: React.FC = () => {
  const frame = useCurrentFrame();
  const p = Math.min(1, interpolate(frame, [0, 40], [0, 1], { extrapolateRight: "clamp" }));
  const eoc = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
  const cardIn = (i: number): React.CSSProperties => {
    const e = eoc((frame - i * 4) / 16);
    return { opacity: e, transform: `translateY(${(1 - e) * 16}px)` };
  };
  const W = 360, PAD = 10;
  const kw = (W - PAD * 2 - 8) / 2; // 2-up KPI cards
  const mobKpis = [KPIS[0], KPIS[1], KPIS[2], KPIS[3]];

  return (
    <div style={{ width: W, height: 720, background: "linear-gradient(160deg, #f3f5fb 0%, #eef0fa 100%)", fontFamily: inter, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      {/* Header */}
      <div style={{ height: 52, flexShrink: 0, background: `linear-gradient(180deg, ${NAVY}, #192e6e)`, display: "flex", alignItems: "center", padding: "0 14px", gap: 11 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <span style={{ fontFamily: inter, fontSize: 17, fontWeight: 800, color: "#fff" }}>C&L</span>
          <span style={{ fontFamily: inter, fontSize: 8, color: "rgba(255,255,255,0.55)", letterSpacing: "0.06em", marginTop: 2 }}>CLOUD ERP</span>
        </div>
        <div style={{ flex: 1 }}/>
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" strokeLinecap="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: `linear-gradient(135deg, ${BLUE}, ${PURPLE})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontFamily: inter, fontSize: 11, fontWeight: 700, color: "#fff" }}>AU</span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: WHITE, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", flexShrink: 0 }}>
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 6, padding: "5px 12px" }}>
          <span style={{ fontFamily: inter, fontSize: 12, fontWeight: 600, color: BLUE }}>Dashboard</span>
        </div>
        <span style={{ fontFamily: inter, fontSize: 12, color: MUTED }}>Smart Insights</span>
      </div>

      {/* Body */}
      <div style={{ flex: 1, padding: PAD, display: "flex", flexDirection: "column", gap: PAD, overflow: "hidden" }}>
        {/* KPI 2×2 */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {mobKpis.map((kpi, i) => <KPICard key={kpi.label} kpi={kpi} w={kw} anim={cardIn(i)}/>)}
        </div>
        {/* Pie card */}
        <div style={{ ...glass(cardIn(4)), padding: "11px 13px", display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
          <span style={{ fontFamily: inter, fontSize: 12, fontWeight: 600, color: TEXT }}>Top 5 Items Sold In Last 30 days</span>
          <div style={{ height: 150, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Top5PieChart p={p} segs={SALES_DATA.pieSegs}/>
          </div>
        </div>
        {/* Bar card */}
        <div style={{ ...glass(cardIn(5)), padding: "11px 13px", display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 }}>
          <span style={{ fontFamily: inter, fontSize: 12, fontWeight: 600, color: TEXT }}>Top 5 Customers (Last 6 Months)</span>
          <div style={{ height: 128, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <BarChart p={p} data={SALES_DATA.bar1}/>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── Main export ──────────────────────────────────────────────────────────────
export const CodedDashboard: React.FC<{
  activeKpi?: "sales" | "purchase"; transitionP?: number; startFrame?: number; chartsStartFrame?: number;
}> = ({ activeKpi = "sales", transitionP = 1, startFrame = 0, chartsStartFrame = 0 }) => {
  const frame = useCurrentFrame();
  const lf = frame - startFrame;        // whole-dashboard entrance clock
  const cf = frame - chartsStartFrame;  // charts clock (re-keys on data swap)
  const p = Math.min(1, interpolate(cf, [0, 40], [0, 1], { extrapolateRight: "clamp" }));
  const data = activeKpi === "purchase" ? PURCHASE_DATA : SALES_DATA;

  // staggered entrance helpers (springy slide-up)
  const eoc = (t: number) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
  const kpiIn = (i: number): React.CSSProperties => {
    const e = eoc((lf - i * 3) / 14);
    return { opacity: e, transform: `translateY(${(1 - e) * 22}px) scale(${0.95 + e * 0.05})` };
  };
  const chartIn = (i: number): React.CSSProperties => {
    const e = eoc((cf - 6 - i * 5) / 16);
    return { opacity: e, transform: `translateY(${(1 - e) * 28}px) scale(${0.96 + e * 0.04})` };
  };

  // Layout constants
  const SIDEBAR_W = 185;
  const CONTENT_W = 1100 - SIDEBAR_W; // 915
  const PAD = 8;
  const INNER_W = CONTENT_W - PAD * 2; // 899
  const KPI_H = 86;
  const ROW1_H = 188;
  const ROW2_H = 536 - PAD * 2 - KPI_H - PAD - ROW1_H - PAD; // ≈ 230

  // KPI card width: (899 - 4 gaps) / 5
  const KPI_W = Math.floor((INNER_W - PAD * 4) / 5);
  // Row-1 chart card width: (899 - 3 gaps) / 4
  const C1_W = Math.floor((INNER_W - PAD * 3) / 4);

  return (
    <div style={{
      display: "flex", width: 1100, height: 580, overflow: "hidden",
      fontFamily: inter,
    }}>
      {/* ── Sidebar ── */}
      <Sidebar />

      {/* ── Main content ── */}
      <div style={{
        width: CONTENT_W, height: 580,
        background: `linear-gradient(145deg, #f3f5fb 0%, #eef0fa 100%)`,
        display: "flex", flexDirection: "column",
        overflow: "hidden",
      }}>
        {/* Toolbar */}
        <Toolbar />

        {/* Scrollable body */}
        <div style={{
          flex: 1, overflow: "hidden",
          padding: PAD,
          display: "flex", flexDirection: "column", gap: PAD,
        }}>
          {/* KPI Row */}
          <div style={{ display: "flex", gap: PAD, flexShrink: 0 }}>
            {KPIS.map((kpi, i) => <KPICard key={kpi.label} kpi={kpi} w={KPI_W} active={kpi.label === data.kpi} anim={kpiIn(i)}/>)}
          </div>

          {/* Charts (fade during KPI switch) */}
          <div style={{ display: "flex", flexDirection: "column", gap: PAD, opacity: transitionP }}>
            {/* Charts Row 1 */}
            <div style={{ display: "flex", gap: PAD, flexShrink: 0 }}>
              <ChartCard title={data.pieTitle} w={C1_W} h={ROW1_H} anim={chartIn(0)}>
                <Top5PieChart p={p} segs={data.pieSegs}/>
              </ChartCard>
              <ChartCard title={data.bar1Title} w={C1_W} h={ROW1_H} anim={chartIn(1)}>
                <BarChart p={p} data={data.bar1}/>
              </ChartCard>
              <ChartCard title={data.bar2Title} w={C1_W} h={ROW1_H} anim={chartIn(2)}>
                <BarChart p={p} data={data.bar2}/>
              </ChartCard>
              <ChartCard title={data.cashTitle} w={C1_W} h={ROW1_H} anim={chartIn(3)}>
                <CashflowBars p={p} groups={data.cashGroups} colors={data.cashColors}/>
              </ChartCard>
            </div>

            {/* Charts Row 2 */}
            <div style={{ display: "flex", gap: PAD, flexShrink: 0, height: ROW2_H }}>
              <ChartCard title="Financial Year (2026)" w={340} h={ROW2_H} anim={chartIn(4)}>
                <FinancialDonut p={p}/>
              </ChartCard>
              <ChartCard title={data.lineTitle} flex={1} h={ROW2_H} anim={chartIn(5)}>
                <SalesTrends p={p} pts={data.linePts} color={data.lineColor}/>
              </ChartCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
