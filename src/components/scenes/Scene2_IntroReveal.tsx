import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { inter } from "../shared/fonts";
import { APP_BG } from "../shared/theme";
import { CodedDashboard } from "../ui/CodedDashboard";

// ═══════════════════════════════════════════════════════════════
// EASING  — cubic-bezier(0.215, 0.610, 0.355, 1.000)
// ═══════════════════════════════════════════════════════════════
const easeOutCubic = (t: number): number => {
  const c = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - c, 3);
};
const easeOut = (t: number): number => {
  const c = Math.max(0, Math.min(1, t));
  return 1 - (1 - c) * (1 - c);
};
const prog = (frame: number, s: number, e: number): number =>
  Math.max(0, Math.min(1, (frame - s) / (e - s)));

// ═══════════════════════════════════════════════════════════════
// CONSTANTS
// ═══════════════════════════════════════════════════════════════
const NAVY  = "#0c1a3a";
const NAVY2 = "#132048";
const BLUE  = "#2563eb";
const BLU2  = "#3b82f6";
const GR100 = "#f8f9fc";
const GR300 = "#dde1ea";
const GR500 = "#8892a4";
const GREEN = "#10b981";
const RED   = "#ef4444";
const ORANGE = "#f59e0b";

// ═══════════════════════════════════════════════════════════════
// FLOATING ICON TOKEN
// ═══════════════════════════════════════════════════════════════
interface FloatProps {
  x: number; y: number; z: number; size: number;
  bg: string; frame: number; phaseOffset?: number; children: React.ReactNode;
}
const FloatToken: React.FC<FloatProps> = ({
  x, y, z, size, bg, frame, phaseOffset = 0, children,
}) => {
  const fy = Math.sin((frame + phaseOffset) / 10) * 8;
  const fz = Math.sin((frame + phaseOffset) / 14) * 5;
  return (
    <div style={{
      position: "absolute",
      left: x, top: y,
      width: size, height: size,
      borderRadius: size * 0.28,
      background: bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: `0 15px 35px rgba(10,20,60,0.15), 0 5px 12px rgba(10,20,60,0.08), inset 0 1px 2px rgba(255,255,255,0.9)`,
      border: "1.5px solid rgba(255,255,255,0.35)",
      transform: `translateZ(${z + fz}px) translateY(${fy}px)`,
      opacity: interpolate(easeOut(prog(frame, 15, 35)), [0, 1], [0, 1]),
      zIndex: 10,
    }}>
      {children}
    </div>
  );
};

interface FloatReflectionProps {
  x: number; z: number; size: number;
  bg: string; frame: number; phaseOffset?: number; children: React.ReactNode;
  refY: number;
}
const FloatTokenReflection: React.FC<FloatReflectionProps> = ({
  x, z, size, bg, frame, phaseOffset = 0, children, refY,
}) => {
  const fy = Math.sin((frame + phaseOffset) / 10) * 8;
  const fz = Math.sin((frame + phaseOffset) / 14) * 5;
  return (
    <div style={{
      position: "absolute",
      left: x, top: refY,
      width: size, height: size,
      borderRadius: size * 0.28,
      background: bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      border: "1.5px solid rgba(255,255,255,0.35)",
      transform: `translateZ(${z + fz}px) translateY(${-fy}px) scaleY(-1)`,
      opacity: interpolate(easeOut(prog(frame, 15, 35)), [0, 1], [0, 1]) * 0.22,
      WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0) 25%, rgba(0,0,0,0.85) 100%)",
      maskImage: "linear-gradient(to top, rgba(0,0,0,0) 25%, rgba(0,0,0,0.85) 100%)",
      filter: "blur(1.5px)",
      pointerEvents: "none",
    }}>
      {children}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// KPI CARD Component
// ═══════════════════════════════════════════════════════════════
const KPICard: React.FC<{
  label: string;
  value: string;
  change: string;
  color: string;
  isUp: boolean;
  delay: number;
  frame: number;
}> = ({ label, value, change, color, isUp, delay, frame }) => {
  const p = easeOutCubic(prog(frame, delay, delay + 25));
  return (
    <div style={{
      flex: 1, 
      background: "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 100%)",
      borderRadius: 10, padding: "12px 14px",
      border: "1.5px solid rgba(255,255,255,0.8)", opacity: p,
      transform: `translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
      boxShadow: "0 8px 24px rgba(10,20,60,0.04), 0 2px 6px rgba(10,20,60,0.02)",
    }}>
      <div style={{ marginBottom: 6 }}>
        <span style={{ fontFamily: inter, fontSize: 9, color: GR500, fontWeight: 500 }}>{label}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <span style={{ fontFamily: inter, fontSize: 15, fontWeight: 700, color: NAVY, letterSpacing: "-0.02em" }}>
          {value}
        </span>
        <svg width="8" height="8" viewBox="0 0 10 10" style={{ flexShrink: 0 }}>
          {isUp ? (
            <polygon points="5,1 9,8 1,8" fill={color} />
          ) : (
            <polygon points="5,9 9,2 1,2" fill={color} />
          )}
        </svg>
      </div>
      <div style={{ fontFamily: inter, fontSize: 8.5, color: color, marginTop: 6, fontWeight: 600 }}>
        {change}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// MAIN DASHBOARD PANEL  (center, C&L Cloud ERP)
// ═══════════════════════════════════════════════════════════════
export const MainDashboardPanel: React.FC<{ frame: number }> = ({ frame }) => {
  const kpiCards = [
    { label: "Total Sales",       value: "₹ 12,45,000", change: "↑ 12.5% vs last month",  delay: 30, color: GREEN, bgColor: "rgba(16,185,129,0.1)", isUp: true },
    { label: "Total Receivables", value: "₹ 3,40,000",  change: "↑ 8.3% vs last month",   delay: 33, color: ORANGE, bgColor: "rgba(245,158,11,0.1)", isUp: true },
    { label: "Total Payables",    value: "₹ 2,15,000",  change: "↓ 4.2% vs last month",   delay: 36, color: GREEN, bgColor: "rgba(16,185,129,0.1)", isUp: false },
    { label: "Net Profit",        value: "₹ 2,35,000",  change: "↑ 15.8% vs last month",  delay: 39, color: GREEN, bgColor: "rgba(16,185,129,0.1)", isUp: true },
  ];

  // Line chart path animation (stroke-dashoffset)
  const lineChartP = easeOutCubic(prog(frame, 32, 70));
  const LINE_PATH_LEN = 380;
  const lineDashOffset = interpolate(lineChartP, [0, 1], [LINE_PATH_LEN, 0]);

  // Bar chart heights
  const barP = easeOutCubic(prog(frame, 36, 72));
  const barData = [
    { inH: 40, outH: 28 }, { inH: 55, outH: 36 }, { inH: 45, outH: 30 },
    { inH: 70, outH: 48 }, { inH: 60, outH: 40 }, { inH: 65, outH: 44 },
  ];

  // Table rows stagger
  const txData = [
    { date: "May 24, 2024", type: "Sales Invoice",  ref: "INV-2024-00123", party: "ABC Pvt. Ltd.",  amt: "₹ 24,500.00", status: "Paid",     sC: GREEN },
    { date: "May 23, 2024", type: "Purchase Bill",  ref: "BILL-2024-00987",party: "XYZ Traders",    amt: "₹ 15,600.00", status: "Paid",     sC: GREEN },
    { date: "May 22, 2024", type: "Receipt",        ref: "RCPT-2024-00456",party: "PQR Solutions",  amt: "₹ 18,000.00", status: "Received", sC: BLUE  },
    { date: "May 21, 2024", type: "Payment",        ref: "PMT-2024-00321", party: "LMN Suppliers",  amt: "₹ 8,750.00",  status: "Paid",     sC: GREEN },
  ];

  const sidebarNavItems = [
    { label: "Dashboard",      active: true,  d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
    { label: "Smart Insights", active: false, d: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
    { label: "Sales",          active: false, d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" },
    { label: "Purchase",       active: false, d: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
    { label: "Inventory",      active: false, d: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
    { label: "Finance",        active: false, d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
    { label: "Reports",        active: false, d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
    { label: "Settings",       active: false, d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" },
  ];

  return (
    <div style={{
      width: "100%", height: "100%",
      background: "transparent",
      display: "flex",
    }}>
      {/* Dark sidebar */}
      <div style={{
        width: 124, flexShrink: 0,
        background: `linear-gradient(180deg, ${NAVY} 0%, ${NAVY2} 100%)`,
        display: "flex", flexDirection: "column", padding: "16px 0",
      }}>
        {/* Logo */}
        <div style={{ padding: "0 10px 14px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{
            width: 24, height: 24, borderRadius: 6,
            background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 9, fontWeight: 900, color: "#fff", fontFamily: inter,
          }}>
            C&L
          </div>
          <div>
            <div style={{ fontFamily: inter, fontSize: 10, fontWeight: 700, color: "#fff", lineHeight: 1 }}>C&L</div>
            <div style={{ fontFamily: inter, fontSize: 7, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>Cloud ERP</div>
          </div>
        </div>
        
        {/* Nav list */}
        <div style={{ flex: 1, paddingTop: 8 }}>
          {sidebarNavItems.map((item, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "6px 10px",
              background: item.active ? "rgba(59,130,246,0.15)" : "transparent",
              borderLeft: item.active ? `2px solid ${BLU2}` : "2px solid transparent",
              opacity: item.active ? 1 : 0.55,
            }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none"
                stroke={item.active ? BLU2 : "#fff"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.d} />
              </svg>
              <span style={{ fontFamily: inter, fontSize: 8.5, fontWeight: item.active ? 600 : 400, color: item.active ? BLU2 : "#fff" }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, background: "rgba(248, 249, 252, 0.85)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {/* Top header */}
        <div style={{
          background: "rgba(255, 255, 255, 0.6)", borderBottom: `1px solid ${GR300}`,
          padding: "12px 20px", display: "flex", alignItems: "center", gap: 16, flexShrink: 0,
        }}>
          <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 700, color: NAVY }}>Dashboard</div>
          <div style={{ flex: 1 }} />
          {/* Search */}
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            background: GR100, border: `1px solid ${GR300}`, borderRadius: 8,
            padding: "6px 12px", width: 180,
          }}>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={GR500} strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <span style={{ fontFamily: inter, fontSize: 8.5, color: GR500 }}>Search anything...</span>
          </div>
          {/* Date */}
          <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "5px 8px", border: `1px solid ${GR300}`, borderRadius: 8 }}>
            <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke={GR500} strokeWidth="2" strokeLinecap="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
            <span style={{ fontFamily: inter, fontSize: 8.5, color: NAVY }}>This Month</span>
          </div>
          {/* User */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "linear-gradient(135deg,#2563eb,#7c3aed)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontFamily: inter, fontSize: 9, fontWeight: 700, color: "#fff" }}>AU</span>
            </div>
            <div>
              <div style={{ fontFamily: inter, fontSize: 9, fontWeight: 600, color: NAVY, lineHeight: 1.2 }}>Admin User</div>
              <div style={{ fontFamily: inter, fontSize: 7.5, color: GR500 }}>Administrator</div>
            </div>
          </div>
        </div>

        {/* Scrollable content */}
        <div style={{ flex: 1, overflow: "hidden", padding: "12px 16px", display: "flex", flexDirection: "column", gap: 10 }}>
          {/* KPI cards */}
          <div style={{ display: "flex", gap: 10 }}>
            {kpiCards.map((kpi, i) => (
              <KPICard
                key={i}
                label={kpi.label}
                value={kpi.value}
                change={kpi.change}
                color={kpi.color}
                isUp={kpi.isUp}
                delay={kpi.delay}
                frame={frame}
              />
            ))}
          </div>

          {/* Charts row */}
          <div style={{ display: "flex", gap: 10, flex: 1 }}>
            {/* Sales Overview line chart */}
            <div style={{ flex: 1.2, background: "#fff", borderRadius: 10, padding: "10px 12px", border: `1px solid ${GR300}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <div style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: NAVY }}>Sales Overview</div>
              </div>
              <svg width="100%" height="78" viewBox="0 0 300 78" preserveAspectRatio="none">
                {/* Grid lines */}
                {[0, 1, 2, 3].map(i => (
                  <line key={i} x1="0" y1={i * 20 + 5} x2="300" y2={i * 20 + 5}
                    stroke={GR300} strokeWidth="0.5" strokeDasharray="4 4"/>
                ))}
                {/* Area fill */}
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={BLUE} stopOpacity="0.12"/>
                    <stop offset="100%" stopColor={BLUE} stopOpacity="0.01"/>
                  </linearGradient>
                </defs>
                <path
                  d="M 0,65 C 30,62 30,58 60,58 C 90,58 90,46 120,42 C 150,38 150,22 180,22 C 210,22 210,32 240,32 C 270,32 270,38 300,38 L 300,78 L 0,78 Z"
                  fill="url(#lineGrad)"
                />
                {/* Line */}
                <path
                  d="M 0,65 C 30,62 30,58 60,58 C 90,58 90,46 120,42 C 150,38 150,22 180,22 C 210,22 210,32 240,32 C 270,32 270,38 300,38"
                  fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round"
                  strokeDasharray={`${380}`} strokeDashoffset={lineDashOffset}
                />
                {/* Peak annotation */}
                <text x="180" y="14" textAnchor="middle" fontFamily={inter} fontSize="7" fill={BLUE} fontWeight="600">
                  ₹ 4,35,800
                </text>
                {/* Dots at vertices */}
                {[
                  { cx: 0, cy: 65 },
                  { cx: 60, cy: 58 },
                  { cx: 120, cy: 42 },
                  { cx: 180, cy: 22, highlight: true },
                  { cx: 240, cy: 32 },
                  { cx: 300, cy: 38 }
                ].map((pt, i) => {
                  const circleP = easeOutCubic(prog(frame, 32 + i * 4, 60 + i * 4));
                  return (
                    <circle
                      key={i}
                      cx={pt.cx}
                      cy={pt.cy}
                      r={pt.highlight ? 4 : 2.5}
                      fill={BLUE}
                      stroke="#fff"
                      strokeWidth="1"
                      opacity={circleP}
                      style={{
                        transform: `scale(${circleP})`,
                        transformOrigin: `${pt.cx}px ${pt.cy}px`,
                      }}
                    />
                  );
                })}
                {/* Axis labels */}
                {["1 May","7 May","14 May","21 May","28 May","31 May"].map((l, i) => (
                  <text key={i} x={i * 60} y="78" fontFamily={inter} fontSize="6.5" fill={GR500}>{l}</text>
                ))}
                {/* Y-axis labels */}
                {["₹ 6L","₹ 4L","₹ 2L","₹ 0"].map((l, i) => (
                  <text key={i} x="1" y={i * 20 + 9} fontFamily={inter} fontSize="6" fill={GR500}>{l}</text>
                ))}
              </svg>
            </div>

            {/* Cash Flow bar chart */}
            <div style={{ flex: 1, background: "#fff", borderRadius: 10, padding: "10px 12px", border: `1px solid ${GR300}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: NAVY }}>Cash Flow</div>
                <div style={{ display: "flex", gap: 10 }}>
                  {[["Inflow", BLUE], ["Outflow", "#93c5fd"]].map(([l, c]) => (
                    <div key={l as string} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: c as string }} />
                      <span style={{ fontFamily: inter, fontSize: 7.5, color: GR500 }}>{l}</span>
                    </div>
                  ))}
                </div>
              </div>
              <svg width="100%" height="80" viewBox="0 0 270 80" style={{ display: "block" }}>
                {[0, 1, 2, 3].map(i => (
                  <line key={i} x1="0" y1={i * 18 + 4} x2="270" y2={i * 18 + 4}
                    stroke={GR300} strokeWidth="0.5" strokeDasharray="4 4"/>
                ))}
                {barData.map((b, i) => {
                  const inH = b.inH * barP;
                  const outH = b.outH * barP;
                  const bw = 8, gap = 4, groupW = bw * 2 + gap, groupGap = 22;
                  const gx = i * (groupW + groupGap) + 15;
                  return (
                    <g key={i}>
                      <rect x={gx} y={75 - inH} width={bw} height={inH} rx="2" fill="#2563eb"/>
                      <rect x={gx + bw + gap} y={75 - outH} width={bw} height={outH} rx="2" fill="#93c5fd"/>
                      <text x={gx + bw} y="78" textAnchor="middle" fontFamily={inter} fontSize="6" fill={GR500}>
                        {["1M","7M","14M","21M","28M","31M"][i]}
                      </text>
                    </g>
                  );
                })}
                {["₹ 6L","₹ 4L","₹ 2L","₹ 0"].map((l, i) => (
                  <text key={i} x="1" y={i * 18 + 8} fontFamily={inter} fontSize="5.5" fill={GR500}>{l}</text>
                ))}
              </svg>
            </div>
          </div>

          {/* Recent Transactions */}
          <div style={{ background: "#fff", borderRadius: 10, padding: "10px 12px", border: `1px solid ${GR300}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: NAVY }}>Recent Transactions</div>
              <div style={{ fontFamily: inter, fontSize: 8.5, color: BLUE, fontWeight: 500 }}>View All</div>
            </div>
            {/* Table header */}
            <div style={{ display: "flex", gap: 4, padding: "4px 0", borderBottom: `1px solid ${GR300}`, marginBottom: 2 }}>
              {["Date","Type","Reference","Party","Amount","Status"].map((h, i) => (
                <div key={h} style={{
                  fontFamily: inter, fontSize: 7.5, color: GR500, fontWeight: 600,
                  flex: [1.1, 1.1, 1.2, 1.1, 1, 0.8][i],
                }}>{h}</div>
              ))}
            </div>
            {/* Table rows */}
            {txData.map((row, i) => {
              const rowP = easeOutCubic(prog(frame, 45 + i * 4, 65 + i * 4));
              return (
                <div key={i} style={{
                  display: "flex", gap: 4, padding: "5px 0",
                  borderBottom: i < txData.length - 1 ? `1px solid ${GR300}` : "none",
                  opacity: rowP,
                  transform: `translateY(${interpolate(rowP, [0, 1], [6, 0])}px)`,
                }}>
                  {[row.date, row.type, row.ref, row.party, row.amt].map((v, j) => (
                    <div key={j} style={{
                      fontFamily: inter, fontSize: 8, color: j === 4 ? NAVY : GR500, fontWeight: j === 4 ? 600 : 400,
                      flex: [1.1, 1.1, 1.2, 1.1, 1][j], overflow: "hidden", whiteSpace: "nowrap",
                    }}>{v}</div>
                  ))}
                  <div style={{ flex: 0.8 }}>
                    <span style={{
                      fontFamily: inter, fontSize: 7.5, fontWeight: 600,
                      color: row.sC, background: `${row.sC}15`,
                      padding: "2px 6px", borderRadius: 6,
                    }}>{row.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// CUSTOMER PORTAL PANEL  (left, dark navy)
// ═══════════════════════════════════════════════════════════════
const CustomerPortalPanel: React.FC<{ frame: number }> = ({ frame }) => {
  const contentP = easeOutCubic(prog(frame, 32, 62));

  const navItems = [
    { label: "Dashboard",        active: false, d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
    { label: "My Profile",       active: false, d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
    { label: "Sales Orders",     active: true,  d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
    { label: "Invoices",         active: false, d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
    { label: "Returns",          active: false, d: "M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" },
    { label: "Credit Notes",     active: false, d: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" },
    { label: "Payment Receipts", active: false, d: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
    { label: "Downloads",        active: false, d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" },
  ];

  return (
    <div style={{
      width: "100%", height: "100%",
      background: "#fff",
      display: "flex",
    }}>
      {/* Dark sidebar */}
      <div style={{
        width: 136, flexShrink: 0,
        background: `linear-gradient(180deg, ${NAVY} 0%, ${NAVY2} 100%)`,
        display: "flex", flexDirection: "column", padding: "16px 0",
      }}>
        <div style={{ padding: "0 12px 14px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ fontFamily: inter, fontSize: 11.5, fontWeight: 700, color: "#fff", letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>
            Customer Portal
          </div>
        </div>
        <div style={{ flex: 1, paddingTop: 8 }}>
          {navItems.map((item, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 7,
              padding: "7px 12px",
              background: item.active ? "rgba(59,130,246,0.18)" : "transparent",
              borderLeft: item.active ? `2.5px solid ${BLU2}` : "2.5px solid transparent",
              opacity: item.active ? 1 : 0.55,
            }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
                stroke={item.active ? BLU2 : "#fff"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.d} />
              </svg>
              <span style={{ fontFamily: inter, fontSize: 9.5, fontWeight: item.active ? 600 : 400, color: item.active ? BLU2 : "#fff" }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
        <div style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: 7, opacity: 0.5 }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
            <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
          </svg>
          <span style={{ fontFamily: inter, fontSize: 9.5, color: "#fff" }}>Logout</span>
        </div>
      </div>

      {/* Content area */}
      <div style={{ flex: 1, background: "rgba(248, 249, 252, 0.85)", padding: "15px 13px", overflow: "hidden", opacity: contentP }}>
        <div style={{ fontFamily: inter, fontSize: 12, fontWeight: 700, color: BLUE, marginBottom: 13 }}>Customer Portal</div>

        {/* Welcome card */}
        <div style={{ background: "#fff", borderRadius: 10, padding: "11px 13px", marginBottom: 9, border: `1px solid ${GR300}` }}>
          <div style={{ fontFamily: inter, fontSize: 11, fontWeight: 600, color: NAVY }}>Welcome back! 👋</div>
          <div style={{ fontFamily: inter, fontSize: 8.5, color: GR500, marginTop: 3 }}>Here's what's happening with your account today.</div>
        </div>

        {/* Sales orders blue card */}
        <div style={{
          background: `linear-gradient(135deg, ${BLUE}, ${BLU2})`,
          borderRadius: 10, padding: "11px 13px", marginBottom: 10,
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <div style={{ fontFamily: inter, fontSize: 8.5, color: "rgba(255,255,255,0.7)", marginBottom: 3 }}>Sales Orders</div>
            <div style={{ fontFamily: inter, fontSize: 22, fontWeight: 800, color: "#fff", lineHeight: 1 }}>2</div>
            <div style={{ fontFamily: inter, fontSize: 8.5, color: "rgba(255,255,255,0.65)", marginTop: 3 }}>Total Orders</div>
          </div>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
              <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
            </svg>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: NAVY, marginBottom: 7 }}>Quick Actions</div>
        <div style={{ display: "flex", gap: 7, marginBottom: 12 }}>
          <div style={{ flex: 1, padding: "7px 0", borderRadius: 8, background: BLUE, textAlign: "center", fontFamily: inter, fontSize: 8.5, fontWeight: 600, color: "#fff" }}>
            + New Sales Order
          </div>
          <div style={{ flex: 1, padding: "7px 0", borderRadius: 8, background: "#fff", textAlign: "center", border: `1px solid ${GR300}`, fontFamily: inter, fontSize: 8.5, color: NAVY }}>
            My Profile
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: NAVY, marginBottom: 7 }}>Recent Activity</div>
        {[
          { icon: "📋", t: "New Sales Order",   s: "Order #SO-2024-001 has been created." },
          { icon: "💳", t: "Payment Received",  s: "Payment of ₹24,500 received for Invoice #INV-2024-001." },
        ].map((item, i) => (
          <div key={i} style={{
            display: "flex", gap: 8, alignItems: "flex-start",
            padding: "8px 10px", background: "#fff", borderRadius: 8, marginBottom: 6,
            border: `1px solid ${GR300}`,
          }}>
            <span style={{ fontSize: 11, lineHeight: 1.2, flexShrink: 0 }}>{item.icon}</span>
            <div>
              <div style={{ fontFamily: inter, fontSize: 9.5, fontWeight: 600, color: NAVY }}>{item.t}</div>
              <div style={{ fontFamily: inter, fontSize: 8, color: GR500, marginTop: 2, lineHeight: 1.4 }}>{item.s}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};



// ═══════════════════════════════════════════════════════════════
// SMART INSIGHTS PANEL  (right)
// ═══════════════════════════════════════════════════════════════
const SmartInsightsPanel: React.FC<{ frame: number }> = ({ frame }) => {
  const insightCards = [
    { 
      color: RED,    
      label: "Critical Alerts",      
      sub: "5 areas need immediate attention",    
      icon: (
        <div style={{ width: 14, height: 14, borderRadius: "50%", background: RED, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 700, color: "#fff", fontFamily: inter }}>
          7
        </div>
      )
    },
    { 
      color: ORANGE, 
      label: "High Receivables",     
      sub: "₹1,25,000 from 5 invoices\nOverdue more than 30 days", 
      icon: (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="12" y1="18" x2="12" y2="12"/>
          <line x1="9" y1="15" x2="15" y2="15"/>
        </svg>
      )
    },
    { 
      color: "#eab308",
      label: "Low Stock Alert",   
      sub: "12 items are below reorder level\nAction required",  
      icon: (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
        </svg>
      )
    },
    { 
      color: GREEN,   
      label: "Profit Trending Down", 
      sub: "Your profit is down by 12.4%\nCompared to last month", 
      icon: (
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/>
          <polyline points="17 18 23 18 23 12"/>
        </svg>
      )
    },
  ];

  // Donut gauge animation 85% health
  const gaugeP = easeOutCubic(prog(frame, 38, 75));
  const CIRC  = 2 * Math.PI * 38; // 238.76
  const FILL  = CIRC * 0.85;      // 202.95 (85%)
  const gaugeDashOffset = interpolate(gaugeP, [0, 1], [FILL, 0]);

  return (
    <div style={{
      width: "100%", height: "100%",
      background: "transparent",
      display: "flex", flexDirection: "column",
    }}>
      {/* Header */}
      <div style={{
        background: "rgba(255, 255, 255, 0.6)", borderBottom: `1px solid ${GR300}`,
        padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0,
      }}>
        <div style={{ fontFamily: inter, fontSize: 12, fontWeight: 700, color: NAVY }}>Smart Insights</div>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={GR500} strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
        </svg>
      </div>

      {/* Insight cards */}
      <div style={{ flex: 1, overflow: "hidden", padding: "10px 14px", display: "flex", flexDirection: "column", gap: 6, background: "rgba(248, 249, 252, 0.85)" }}>
        {insightCards.map((card, i) => {
          const p = easeOutCubic(prog(frame, 32 + i * 5, 58 + i * 5));
          return (
            <div key={i} style={{
              background: GR100, borderRadius: 10, padding: "10px 12px",
              border: `1px solid ${GR300}`,
              display: "flex", alignItems: "flex-start", gap: 10,
              opacity: p,
              transform: `translateX(${interpolate(p, [0, 1], [14, 0])}px)`,
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                background: `${card.color}15`,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                {card.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: NAVY, marginBottom: 3 }}>
                  {card.label}
                </div>
                <div style={{ fontFamily: inter, fontSize: 8.5, color: GR500, lineHeight: 1.45, whiteSpace: "pre-line" }}>
                  {card.sub}
                </div>
              </div>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={GR500} strokeWidth="2" strokeLinecap="round">
                <path d="M9 18l6-6-6-6"/>
              </svg>
            </div>
          );
        })}

        {/* Business Health */}
        <div style={{
          background: GR100, borderRadius: 10, padding: "10px 12px",
          border: `1px solid ${GR300}`,
          opacity: easeOutCubic(prog(frame, 52, 72)),
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: NAVY }}>Business Health</div>
            <div style={{ fontFamily: inter, fontSize: 8, color: BLUE, fontWeight: 500 }}>View All</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* Donut chart */}
            <div style={{ position: "relative", width: 80, height: 80, flexShrink: 0 }}>
              <svg width="80" height="80" viewBox="0 0 88 88">
                {/* Track */}
                <circle cx="44" cy="44" r="38" fill="none" stroke={GR300} strokeWidth="12"/>
                {/* 5% Critical - red */}
                <circle cx="44" cy="44" r="38" fill="none" stroke={RED} strokeWidth="12"
                  strokeDasharray={`${CIRC * 0.05} ${CIRC * 0.95}`}
                  strokeDashoffset={-(CIRC * 0.1)}
                  transform="rotate(-90 44 44)"/>
                {/* 10% Attention - orange */}
                <circle cx="44" cy="44" r="38" fill="none" stroke={ORANGE} strokeWidth="12"
                  strokeDasharray={`${CIRC * 0.1} ${CIRC * 0.9}`}
                  strokeDashoffset={-(CIRC * 0)}
                  transform="rotate(-90 44 44)"/>
                {/* 85% Healthy - green, animated */}
                <circle cx="44" cy="44" r="38" fill="none" stroke={GREEN} strokeWidth="12"
                  strokeDasharray={`${FILL} ${CIRC - FILL}`}
                  strokeDashoffset={gaugeDashOffset}
                  transform="rotate(-90 44 44)"
                  strokeLinecap="round"/>
              </svg>
              {/* Center label */}
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              }}>
                <div style={{ fontFamily: inter, fontSize: 14, fontWeight: 800, color: NAVY, lineHeight: 1 }}>85%</div>
                <div style={{ fontFamily: inter, fontSize: 8, color: GR500 }}>Healthy</div>
              </div>
            </div>
            {/* Legend */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {[
                ["Healthy",   "85%", GREEN],
                ["Attention", "10%", ORANGE],
                ["Critical",   "5%", RED],
              ].map(([label, pct, color]) => (
                <div key={label as string} style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: color as string, flexShrink: 0 }} />
                  <span style={{ fontFamily: inter, fontSize: 9, color: GR500, flex: 1 }}>{label}</span>
                  <span style={{ fontFamily: inter, fontSize: 9, fontWeight: 700, color: NAVY }}>{pct}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// MAIN EXPORT  (96 frames @ 30 fps)
// ═══════════════════════════════════════════════════════════════
export const Scene2_IntroReveal: React.FC = () => {
  const frame = useCurrentFrame();

  // ── Lay-flat rise reveal: panel starts tilted back + small, rises to flat/full ──
  // gentle (quadratic) ease so the tilt stays visible across the whole 0→45 rise
  const revealP  = easeOut(prog(frame, 0, 45));
  const riseRotX = interpolate(revealP, [0, 1], [45, 0]);
  const riseScale = interpolate(revealP, [0, 1], [0.8, 1]);
  const riseY     = interpolate(revealP, [0, 1], [220, 0]);

  // ── Slow continuous camera push-in after the panel settles (frame 50 → end) ──
  const cameraScale = interpolate(frame, [50, 150], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Typography reveal — heading slides in ~frame 20, sub-heading ~frame 30
  const introP = easeOutCubic(prog(frame, 12, 30));
  const titleP  = easeOutCubic(prog(frame, 20, 42));
  const tagP    = easeOutCubic(prog(frame, 30, 50));

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: inter }}>
      {/* Background — Split Blue/Gray to match the second image */}
      <AbsoluteFill style={{ backgroundColor: "#f1f5f9" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 420, backgroundColor: "#3b82f6" }} />
        {/* Floating Icons (Matching the reference corners) */}
        {/* Bottom Left: Blue Bar Chart */}
        <FloatToken x={200} y={750} z={50} size={70} bg={BLUE} frame={frame} phaseOffset={0}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
          </svg>
        </FloatToken>

        {/* Top Right: Purple Line Chart */}
        <FloatToken x={1600} y={150} z={80} size={64} bg="#7c3aed" frame={frame} phaseOffset={30}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
          </svg>
        </FloatToken>

        {/* Bottom Right: White Bell */}
        <FloatToken x={1650} y={800} z={60} size={76} bg="#fff" frame={frame} phaseOffset={60}>
          <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
        </FloatToken>

        {/* Bottom Left/Mid: White Pie Chart */}
        <FloatToken x={400} y={850} z={30} size={60} bg="#fff" frame={frame} phaseOffset={90}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>
          </svg>
        </FloatToken>
      </AbsoluteFill>

      {/* Camera wrapper — slow push-in */}
      <AbsoluteFill style={{
        transform: `scale(${cameraScale})`,
        transformOrigin: "50% 46%",
      }}>

        {/* ── Typography header ── */}
        <div style={{
          position: "absolute", top: 82, left: 0, right: 0,
          display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
        }}>
          {/* INTRODUCING */}
          <div style={{
            overflow: "hidden",
            opacity: introP,
            transform: `translateY(${interpolate(introP, [0, 1], [-20, 0])}px)`,
          }}>
            <span style={{
              fontFamily: inter, fontSize: 13, fontWeight: 600,
              color: "#bfdbfe", letterSpacing: "0.32em", textTransform: "uppercase",
              WebkitFontSmoothing: "antialiased",
              MozOsxFontSmoothing: "grayscale",
              textRendering: "optimizeLegibility",
            }}>
              Introducing
            </span>
          </div>

          {/* C&L Accounts Book */}
          <div style={{
            overflow: "hidden",
            opacity: titleP,
            transform: `translateY(${interpolate(titleP, [0, 1], [-30, 0])}px)`,
          }}>
            <span style={{
              fontFamily: inter, fontSize: 90, fontWeight: 700,
              color: "#ffffff", letterSpacing: "-0.025em", lineHeight: 1, textShadow: "0 4px 26px rgba(0,0,0,0.55)",
              WebkitFontSmoothing: "antialiased",
              MozOsxFontSmoothing: "grayscale",
              textRendering: "optimizeLegibility",
            }}>
              C&L Accounts Book
            </span>
          </div>

          {/* Tagline */}
          <div style={{
            overflow: "hidden",
            opacity: tagP,
            transform: `translateY(${interpolate(tagP, [0, 1], [-20, 0])}px)`,
          }}>
            <span style={{
              fontFamily: inter, fontSize: 22, fontWeight: 400, color: "#e2e8f0",
              WebkitFontSmoothing: "antialiased",
              MozOsxFontSmoothing: "grayscale",
              textRendering: "optimizeLegibility",
            }}>
              Seamless Business Management,{" "}
              <span style={{ color: "#ffffff", fontWeight: 700 }}>Simplified!</span>
            </span>
          </div>
        </div>

        {/* ── 3D Scene (perspective container) ── */}
        <div style={{
          position: "absolute",
          top: 340, left: 0, right: 0,
          height: 720,
          perspective: "1000px",
          perspectiveOrigin: "50% 50%",
        }}>
          {/* Lay-flat rise wrapper — rotateX(45→0) + scale(0.8→1) + slide up */}
          <div style={{
            position: "absolute", inset: 0,
            transformStyle: "preserve-3d",
            transform: `translateY(${riseY}px) scale(${riseScale}) rotateX(${riseRotX}deg)`,
            transformOrigin: "50% 65%",
          }}>
          {/* ── LAYER 1: Reflections Layer (zIndex: 1) ── */}
          <div style={{ position: "absolute", inset: 0, zIndex: 1, transformStyle: "preserve-3d" }}>
            {/* Left panel reflection */}
            <div style={{
              position: "absolute",
              left: 50, top: 18,
              width: 368, height: 530,
              transform: "rotateY(0deg) translateZ(0px) scaleY(-1)",
              transformOrigin: "center bottom",
              opacity: easeOutCubic(prog(frame, 3, 15)) * 0.40,
              WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0) 15%, rgba(0,0,0,0.9) 100%)",
              maskImage: "linear-gradient(to top, rgba(0,0,0,0) 15%, rgba(0,0,0,0.9) 100%)",
              filter: "blur(2px)",
              pointerEvents: "none",
              border: "1.5px solid rgba(255,255,255,0.65)",
              borderRadius: 16,
              overflow: "hidden",
            }}>
              <CustomerPortalPanel frame={frame} />
            </div>

            {/* Center panel reflection */}
            <div style={{
              position: "absolute",
              left: 450, top: -20,
              width: 1020, height: 610,
              transform: "rotateY(0deg) translateZ(0px) scaleY(-1)",
              transformOrigin: "center bottom",
              opacity: easeOutCubic(prog(frame, 1, 13)) * 0.40,
              WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0) 15%, rgba(0,0,0,0.9) 100%)",
              maskImage: "linear-gradient(to top, rgba(0,0,0,0) 15%, rgba(0,0,0,0.9) 100%)",
              filter: "blur(2px)",
              pointerEvents: "none",
              border: "1.5px solid rgba(255,255,255,0.5)",
              borderRadius: 16,
              overflow: "hidden",
            }}>
              <div style={{
                width: 1100, height: 580,
                transform: `scale(${(1020 / 1100).toFixed(4)})`,
                transformOrigin: "top left",
                position: "absolute",
                top: Math.round((610 - 580 * (1020 / 1100)) / 2),
                left: 0,
              }}>
                <CodedDashboard />
              </div>
            </div>

            {/* Right panel reflection */}
            <div style={{
              position: "absolute",
              right: 86, top: 22,
              width: 332, height: 510,
              transform: "rotateY(0deg) translateZ(0px) scaleY(-1)",
              transformOrigin: "center bottom",
              opacity: easeOutCubic(prog(frame, 5, 17)) * 0.40,
              WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0) 15%, rgba(0,0,0,0.9) 100%)",
              maskImage: "linear-gradient(to top, rgba(0,0,0,0) 15%, rgba(0,0,0,0.9) 100%)",
              filter: "blur(2px)",
              pointerEvents: "none",
              border: "1.5px solid rgba(255,255,255,0.65)",
              borderRadius: 16,
              overflow: "hidden",
            }}>
              <SmartInsightsPanel frame={frame} />
            </div>

            {/* Floating accent reflections */}
            {/* Blue bar chart reflection */}
            <FloatTokenReflection x={110} refY={980} z={72} size={72}
              bg="linear-gradient(145deg,#2563eb,#1d4ed8)"
              frame={frame} phaseOffset={0}>
              <svg width="28" height="26" viewBox="0 0 24 22" fill="none">
                <rect x="2" y="12" width="4" height="10" rx="1.5" fill="#2563eb"/>
                <rect x="8" y="7" width="4" height="15" rx="1.5" fill="#2563eb" fillOpacity="0.85"/>
                <rect x="14" y="4" width="4" height="18" rx="1.5" fill="#2563eb" fillOpacity="0.7"/>
                <rect x="20" y="9" width="4" height="13" rx="1.5" fill="#2563eb" fillOpacity="0.55"/>
              </svg>
            </FloatTokenReflection>

            {/* Purple trend reflection */}
            <FloatTokenReflection x={1728} refY={980} z={66} size={66}
              bg="linear-gradient(145deg,#7c3aed,#6d28d9)"
              frame={frame} phaseOffset={20}>
              <svg width="26" height="22" viewBox="0 0 26 20" fill="none">
                <path d="M2 16 L8 10 L13 13 L20 4 L24 6" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M19 4 L24 4 L24 9" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </FloatTokenReflection>

            {/* Bell notification reflection */}
            <FloatTokenReflection x={1620} refY={658} z={62} size={62}
              bg="linear-gradient(135deg,#ffffff,#f0f4ff)"
              frame={frame} phaseOffset={40}>
              <div style={{ position: "relative" }}>
                <svg width="22" height="24" viewBox="0 0 24 26" fill="none">
                  <path d="M12 2a7 7 0 00-7 7v6l-2 3h18l-2-3V9a7 7 0 00-7-7z" fill="#2563eb" fillOpacity="0.9"/>
                  <path d="M9 18a3 3 0 006 0" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                <div style={{
                  position: "absolute", top: -2, right: -2,
                  width: 8, height: 8, borderRadius: "50%",
                  background: RED, border: "1.5px solid white",
                }}/>
              </div>
            </FloatTokenReflection>

            {/* Pie chart reflection */}
            <FloatTokenReflection x={280} refY={670} z={76} size={64}
              bg="linear-gradient(135deg,#ffffff,#f0f4ff)"
              frame={frame} phaseOffset={60}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="none" stroke="#e2e8f0" strokeWidth="1.5"/>
                <path d="M 12 12 L 12 2 A 10 10 0 1 1 2 12 L 12 12" fill="#2563eb" fillOpacity="0.9"/>
                <path d="M 12.5 11.5 L 12.5 1.5 A 10 10 0 0 1 22.5 11.5 L 12.5 11.5" fill="#3b82f6" fillOpacity="0.7" style={{ transform: "translate(0.5px, -0.5px)" }}/>
              </svg>
            </FloatTokenReflection>
          </div>

          {/* ── LAYER 2: Frosted Glass Floor Overlay (zIndex: 2) ── */}
          <div style={{
            position: "absolute",
            bottom: -50, left: -200, right: -200,
            height: 250,
            background: "linear-gradient(to bottom, rgba(242,245,255,0) 0%, rgba(242,245,255,0.3) 45%, rgba(242,245,255,0.55) 100%)", // much more transparent!
            backdropFilter: "blur(2.5px)",
            WebkitBackdropFilter: "blur(2.5px)",
            borderTop: "1.5px solid rgba(255,255,255,0.6)",
            pointerEvents: "none",
            zIndex: 2,
          }}/>

          {/* ── LAYER 3: Real Panels, Shadows & Sharp Icons (zIndex: 3) ── */}
          <div style={{ position: "absolute", inset: 0, zIndex: 3, transformStyle: "preserve-3d" }}>
            {/* Contact Shadows */}
            <div style={{
              position: "absolute",
              left: 70, top: 542,
              width: 328, height: 12,
              background: "radial-gradient(ellipse at center, rgba(10,20,60,0.22) 0%, rgba(10,20,60,0) 80%)",
              transform: "rotateY(0deg) translateZ(0px)",
              transformOrigin: "center center",
              opacity: easeOutCubic(prog(frame, 3, 15)),
              pointerEvents: "none",
            }}/>

            <div style={{
              position: "absolute",
              left: 490, top: 590,
              width: 940, height: 16,
              background: "radial-gradient(ellipse at center, rgba(10,20,60,0.2) 0%, rgba(10,20,60,0) 80%)",
              transform: "translateZ(0px)",
              opacity: easeOutCubic(prog(frame, 1, 13)),
              pointerEvents: "none",
            }}/>

            <div style={{
              position: "absolute",
              right: 106, top: 526,
              width: 292, height: 12,
              background: "radial-gradient(ellipse at center, rgba(10,20,60,0.22) 0%, rgba(10,20,60,0) 80%)",
              transform: "rotateY(0deg) translateZ(0px)",
              transformOrigin: "center center",
              opacity: easeOutCubic(prog(frame, 5, 17)),
              pointerEvents: "none",
            }}/>

            {/* Left panel — Customer Portal */}
            <div style={{
              position: "absolute",
              left: 50, top: 18,
              width: 368, height: 530,
              transform: "rotateY(0deg) translateZ(0px)",
              transformOrigin: "center center",
              willChange: "transform",
              opacity: easeOutCubic(prog(frame, 3, 15)),
              border: "1.5px solid rgba(255,255,255,0.7)",
              borderRadius: 16,
              boxShadow: [
                "0 60px 130px rgba(10,20,50,0.14)",
                "0 22px 52px rgba(10,20,50,0.08)",
                "inset 0 1.5px 0 rgba(255,255,255,0.95)",
                "inset 0 -1.5px 0 rgba(255,255,255,0.35)",
                "inset 1.5px 0 0 rgba(255,255,255,0.65)",
                "inset -1.5px 0 0 rgba(255,255,255,0.65)",
              ].join(","),
              background: "linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(235,242,255,0.62) 100%)",
              backdropFilter: "blur(22px)",
              WebkitBackdropFilter: "blur(22px)",
              overflow: "hidden",
              zIndex: 6,
            }}>
              <CustomerPortalPanel frame={frame} />
            </div>

            {/* Center panel — Real-Time Dashboard (CodedDashboard) */}
            <div style={{
              position: "absolute",
              left: 450, top: -20,
              width: 1020, height: 610,
              transform: "rotateY(0deg) translateZ(0px)",
              willChange: "transform",
              opacity: easeOutCubic(prog(frame, 1, 13)),
              border: "1.5px solid rgba(255,255,255,0.7)",
              borderRadius: 16,
              boxShadow: [
                "0 70px 160px rgba(10,20,50,0.16)",
                "0 28px 65px rgba(10,20,50,0.09)",
                "inset 0 1.5px 0 rgba(255,255,255,0.98)",
                "inset 0 -1.5px 0 rgba(255,255,255,0.38)",
                "inset 1.5px 0 0 rgba(255,255,255,0.68)",
                "inset -1.5px 0 0 rgba(255,255,255,0.68)",
              ].join(","),
              overflow: "hidden",
              zIndex: 2,
            }}>
              {/* Scale CodedDashboard (1100×580) to fit 1020×610 panel */}
              <div style={{
                width: 1100, height: 580,
                transform: `scale(${(1020 / 1100).toFixed(4)})`,
                transformOrigin: "top left",
                position: "absolute",
                top: Math.round((610 - 580 * (1020 / 1100)) / 2),
                left: 0,
              }}>
                <CodedDashboard />
              </div>
            </div>

            {/* Right panel — Smart Insights */}
            <div style={{
              position: "absolute",
              right: 86, top: 22,
              width: 332, height: 510,
              transform: "rotateY(0deg) translateZ(0px)",
              transformOrigin: "center center",
              willChange: "transform",
              opacity: easeOutCubic(prog(frame, 5, 17)),
              border: "1.5px solid rgba(255,255,255,0.7)",
              borderRadius: 16,
              boxShadow: [
                "0 60px 130px rgba(10,20,50,0.14)",
                "0 22px 52px rgba(10,20,50,0.08)",
                "inset 0 1.5px 0 rgba(255,255,255,0.95)",
                "inset 0 -1.5px 0 rgba(255,255,255,0.35)",
                "inset 1.5px 0 0 rgba(255,255,255,0.65)",
                "inset -1.5px 0 0 rgba(255,255,255,0.65)",
              ].join(","),
              background: "linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(235,242,255,0.62) 100%)",
              backdropFilter: "blur(22px)",
              WebkitBackdropFilter: "blur(22px)",
              overflow: "hidden",
              zIndex: 1,
            }}>
              <SmartInsightsPanel frame={frame} />
            </div>

            {/* Real Floating accent tokens */}
            {/* Blue bar chart — top left */}
            <FloatToken x={135} y={-118} z={72} size={72}
              bg="linear-gradient(145deg,#2563eb,#1d4ed8)"
              frame={frame} phaseOffset={0}>
              <svg width="34" height="32" viewBox="0 0 24 22" fill="none">
                <rect x="2" y="12" width="4" height="10" rx="1.5" fill="rgba(255,255,255,1)"/>
                <rect x="8" y="7" width="4" height="15" rx="1.5" fill="rgba(255,255,255,0.85)"/>
                <rect x="14" y="4" width="4" height="18" rx="1.5" fill="rgba(255,255,255,0.7)"/>
                <rect x="20" y="9" width="4" height="13" rx="1.5" fill="rgba(255,255,255,0.55)"/>
              </svg>
            </FloatToken>

            {/* Purple trend — top right */}
            <FloatToken x={1710} y={-114} z={66} size={66}
              bg="linear-gradient(145deg,#7c3aed,#6d28d9)"
              frame={frame} phaseOffset={20}>
              <svg width="30" height="26" viewBox="0 0 26 20" fill="none">
                <path d="M2 16 L8 10 L13 13 L20 4 L24 6" stroke="rgba(255,255,255,0.95)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M19 4 L24 4 L24 9" stroke="rgba(255,255,255,0.95)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </FloatToken>

            {/* Bell notification — bottom right */}
            <FloatToken x={1620} y={596} z={62} size={62}
              bg="linear-gradient(135deg,#ffffff,#f0f4ff)"
              frame={frame} phaseOffset={40}>
              <div style={{ position: "relative" }}>
                <svg width="22" height="24" viewBox="0 0 24 26" fill="none">
                  <path d="M12 2a7 7 0 00-7 7v6l-2 3h18l-2-3V9a7 7 0 00-7-7z" fill="#2563eb" fillOpacity="0.9"/>
                  <path d="M9 18a3 3 0 006 0" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                {/* Notification dot */}
                <div style={{
                  position: "absolute", top: -2, right: -2,
                  width: 8, height: 8, borderRadius: "50%",
                  background: RED, border: "1.5px solid white",
                }}/>
              </div>
            </FloatToken>

            {/* Pie chart — bottom left */}
            <FloatToken x={280} y={606} z={76} size={64}
              bg="linear-gradient(135deg,#ffffff,#f0f4ff)"
              frame={frame} phaseOffset={60}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" fill="none" stroke="#e2e8f0" strokeWidth="1.5"/>
                <path d="M 12 12 L 12 2 A 10 10 0 1 1 2 12 L 12 12" fill="#2563eb" fillOpacity="0.9"/>
                <path d="M 12.5 11.5 L 12.5 1.5 A 10 10 0 0 1 22.5 11.5 L 12.5 11.5" fill="#3b82f6" fillOpacity="0.7" style={{ transform: "translate(0.5px, -0.5px)" }}/>
              </svg>
            </FloatToken>
          </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
