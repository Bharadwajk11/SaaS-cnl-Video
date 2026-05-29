import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Sequence } from "remotion";
import { inter } from "../shared/fonts";

// ─── Consistent colors (same as CodedDashboard & CodedSmartInsights) ──────────
const NAVY   = "#1e3278";
const WHITE  = "#ffffff";
const TEXT   = "#1a1f36";
const MUTED  = "#6b7a99";
const BLUE   = "#2563eb";
const GREEN  = "#10b981";
const RED    = "#ef4444";
const ORANGE = "#f59e0b";
const BORDER = "rgba(210,220,240,0.7)";
const BG     = "linear-gradient(145deg, #f3f5fb 0%, #eef0fa 100%)";

// ─── Glass card (same as Dashboard & Smart Insights) ─────────────────────────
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

// ─── Sidebar nav items ────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: "Dashboard",        d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { label: "My Profile",       d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
  { label: "Sales Orders",     d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
  { label: "Invoices",         d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Returns",          d: "M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" },
  { label: "Credit Notes",     d: "M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" },
  { label: "Payment Receipts", d: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
  { label: "Downloads",        d: "M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" },
];

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const Sidebar: React.FC<{ activeIdx: number }> = ({ activeIdx }) => (
  <div style={{
    width: 200, flexShrink: 0, height: "100%",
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
      <span style={{ fontFamily: inter, fontSize: 8.5, color: "rgba(255,255,255,0.50)", letterSpacing: "0.07em", textTransform: "uppercase" }}>
        Customer Portal
      </span>
    </div>
    {/* Nav */}
    <div style={{ flex: 1, paddingTop: 5, overflowY: "hidden" }}>
      {NAV_ITEMS.map((item, i) => {
        const active = i === activeIdx;
        return (
          <div key={item.label} style={{
            display: "flex", alignItems: "center", gap: 9,
            padding: "7px 12px 7px 0",
            paddingLeft: active ? 11 : 14,
            background: active ? "rgba(255,255,255,0.11)" : "transparent",
            borderLeft: active ? "3px solid rgba(255,255,255,0.85)" : "3px solid transparent",
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
              stroke={active ? WHITE : "rgba(255,255,255,0.50)"}
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={item.d}/>
            </svg>
            <span style={{
              fontFamily: inter, fontSize: 10.5, lineHeight: 1,
              fontWeight: active ? 600 : 400,
              color: active ? WHITE : "rgba(255,255,255,0.58)",
            }}>
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
    {/* Logout */}
    <div style={{ padding: "12px 14px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", gap: 8, opacity: 0.6 }}>
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={WHITE} strokeWidth="2" strokeLinecap="round">
        <path d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
      </svg>
      <span style={{ fontFamily: inter, fontSize: 10, color: WHITE }}>Logout</span>
    </div>
  </div>
);

// ─── Top header bar ────────────────────────────────────────────────────────────
const Header: React.FC<{ title: string }> = ({ title }) => (
  <div style={{
    height: 44, flexShrink: 0,
    background: WHITE, borderBottom: `1px solid ${BORDER}`,
    display: "flex", alignItems: "center", padding: "0 20px", gap: 12,
  }}>
    <span style={{ fontFamily: inter, fontSize: 13, fontWeight: 700, color: TEXT }}>{title}</span>
    <div style={{ flex: 1 }}/>
    {/* Bell */}
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={MUTED} strokeWidth="2" strokeLinecap="round">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
    </svg>
    {/* User */}
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      <div style={{
        width: 26, height: 26, borderRadius: "50%",
        background: `linear-gradient(135deg, ${BLUE}, #7c3aed)`,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ fontFamily: inter, fontSize: 9, fontWeight: 700, color: WHITE }}>AC</span>
      </div>
      <div>
        <div style={{ fontFamily: inter, fontSize: 9.5, fontWeight: 600, color: TEXT, lineHeight: 1.2 }}>Acme Corp</div>
        <div style={{ fontFamily: inter, fontSize: 8, color: MUTED }}>Customer</div>
      </div>
    </div>
  </div>
);

// ─── Stat / KPI card ──────────────────────────────────────────────────────────
const StatCard: React.FC<{
  title: string; value: string; sub: string;
  iconColor: string; iconBg: string;
  icon: React.ReactNode;
  delay: number; frame: number; fps: number;
}> = ({ title, value, sub, iconColor, iconBg, icon, delay, frame, fps }) => {
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 14 } });
  const y = interpolate(p, [0, 1], [16, 0]);
  return (
    <div style={{ ...glass(), flex: 1, padding: "12px 14px", display: "flex", flexDirection: "column", gap: 4, opacity: p, transform: `translateY(${y}px)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <span style={{ fontFamily: inter, fontSize: 9.5, fontWeight: 500, color: MUTED }}>{title}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: inter, fontSize: 24, fontWeight: 800, color: TEXT, lineHeight: 1 }}>{value}</div>
          <div style={{ fontFamily: inter, fontSize: 8.5, color: MUTED, marginTop: 3 }}>{sub}</div>
        </div>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          {icon}
        </div>
      </div>
    </div>
  );
};

// ─── Dashboard home view ──────────────────────────────────────────────────────
const DashboardHome: React.FC<{ lf: number; fps: number }> = ({ lf, fps }) => {
  const welcomeP = spring({ frame: lf, fps, config: { damping: 14 } });
  const wY = interpolate(welcomeP, [0, 1], [18, 0]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10, height: "100%" }}>
      {/* Welcome card */}
      <div style={{
        ...glass(),
        padding: "14px 18px",
        opacity: welcomeP, transform: `translateY(${wY}px)`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div>
          <div style={{ fontFamily: inter, fontSize: 14, fontWeight: 700, color: TEXT }}>Welcome back, Acme Corp! 👋</div>
          <div style={{ fontFamily: inter, fontSize: 9.5, color: MUTED, marginTop: 4 }}>Here's what's happening with your account today.</div>
        </div>
        <div style={{ fontFamily: inter, fontSize: 9.5, color: MUTED, fontWeight: 500 }}>Saturday, March 28, 2026</div>
      </div>

      {/* Stat cards */}
      <div style={{ display: "flex", gap: 10 }}>
        <StatCard title="Sales Orders" value="2" sub="Total Orders" iconColor={BLUE} iconBg="#eff6ff" delay={5} frame={lf} fps={fps}
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>}
        />
        <StatCard title="Invoices" value="0" sub="Pending" iconColor={ORANGE} iconBg="#fff7ed" delay={10} frame={lf} fps={fps}
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ORANGE} strokeWidth="2" strokeLinecap="round"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>}
        />
        <StatCard title="Returns" value="0" sub="In Progress" iconColor={RED} iconBg="#fef2f2" delay={15} frame={lf} fps={fps}
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={RED} strokeWidth="2" strokeLinecap="round"><path d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"/></svg>}
        />
        <StatCard title="Credit Notes" value="12,450" sub="Total Value" iconColor={GREEN} iconBg="#f0fdf4" delay={20} frame={lf} fps={fps}
          icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GREEN} strokeWidth="2" strokeLinecap="round"><path d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/></svg>}
        />
      </div>

      {/* Sales Orders highlight */}
      <div style={{
        ...glass(),
        background: `linear-gradient(135deg, ${BLUE}, #1d4ed8)`,
        border: "none",
        padding: "14px 18px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        opacity: spring({ frame: Math.max(0, lf - 18), fps, config: { damping: 14 } }),
      }}>
        <div>
          <div style={{ fontFamily: inter, fontSize: 9, color: "rgba(255,255,255,0.75)", marginBottom: 3 }}>Sales Orders</div>
          <div style={{ fontFamily: inter, fontSize: 28, fontWeight: 800, color: WHITE, lineHeight: 1 }}>2</div>
          <div style={{ fontFamily: inter, fontSize: 9, color: "rgba(255,255,255,0.65)", marginTop: 3 }}>Total Orders</div>
        </div>
        <div style={{ width: 40, height: 40, borderRadius: 10, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={WHITE} strokeWidth="2" strokeLinecap="round">
            <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
          </svg>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{
        ...glass(),
        padding: "12px 16px",
        opacity: spring({ frame: Math.max(0, lf - 25), fps, config: { damping: 14 } }),
      }}>
        <div style={{ fontFamily: inter, fontSize: 11, fontWeight: 700, color: TEXT, marginBottom: 10 }}>Quick Actions</div>
        <div style={{ display: "flex", gap: 8 }}>
          {[
            { label: "+ New Sales Order", filled: true },
            { label: "My Profile",        filled: false },
            { label: "Account Ledger",   filled: false },
            { label: "Downloads",        filled: false },
          ].map((btn) => (
            <div key={btn.label} style={{
              padding: "7px 14px", borderRadius: 7,
              background: btn.filled ? BLUE : WHITE,
              border: btn.filled ? "none" : `1px solid ${BORDER}`,
              fontFamily: inter, fontSize: 9.5, fontWeight: 600,
              color: btn.filled ? WHITE : TEXT,
            }}>
              {btn.label}
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{ ...glass(), padding: "12px 16px", flex: 1 }}>
        <div style={{ fontFamily: inter, fontSize: 11, fontWeight: 700, color: TEXT, marginBottom: 8 }}>Recent Activity</div>
        {[
          { icon: "📋", title: "New Sales Order", sub: "Order #SO-2024-001 has been created." },
          { icon: "💳", title: "Payment Received", sub: "Payment of ₹24,500 received for Invoice #INV-2024-001." },
        ].map((item, i) => (
          <div key={i} style={{
            display: "flex", gap: 10, alignItems: "flex-start",
            padding: "8px 0",
            borderBottom: i === 0 ? `1px solid ${BORDER}` : "none",
          }}>
            <span style={{ fontSize: 13, lineHeight: 1.4, flexShrink: 0 }}>{item.icon}</span>
            <div>
              <div style={{ fontFamily: inter, fontSize: 10, fontWeight: 600, color: TEXT }}>{item.title}</div>
              <div style={{ fontFamily: inter, fontSize: 8.5, color: MUTED, marginTop: 2, lineHeight: 1.4 }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Data list (Sales Orders / Invoices / Credit Notes) ───────────────────────
const DataList: React.FC<{
  title: string; count: number; amount: string; showExport?: boolean; lf: number;
}> = ({ title, count, amount, showExport, lf }) => {
  const p = spring({ frame: lf % 60, fps: 30, config: { damping: 15 } });
  const x = interpolate(p, [0, 1], [40, 0]);

  const statusBg  = { Paid: "#f0fdf4", Processing: "#fff7ed", Received: "#eff6ff" };
  const statusCol = { Paid: GREEN, Processing: ORANGE, Received: BLUE };
  const statusArr = ["Paid", "Processing", "Received", "Paid"] as const;

  return (
    <div style={{ ...glass(), padding: "14px 16px", opacity: p, transform: `translateX(${x}px)`, height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Filters row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 8 }}>
          {["Last 30 Days", "All Status"].map((f) => (
            <div key={f} style={{
              padding: "5px 12px", border: `1px solid ${BORDER}`, borderRadius: 6,
              fontFamily: inter, fontSize: 9.5, color: MUTED, background: WHITE,
            }}>{f}</div>
          ))}
        </div>
        {showExport && (
          <div style={{
            padding: "5px 14px", borderRadius: 7,
            background: BLUE, fontFamily: inter, fontSize: 9.5, fontWeight: 600, color: WHITE,
          }}>
            Print / Export ⌄
          </div>
        )}
      </div>

      {/* Table header */}
      <div style={{
        display: "flex", gap: 4, padding: "7px 12px",
        background: "#f8fafc", borderRadius: "8px 8px 0 0",
        borderBottom: `1px solid ${BORDER}`, flexShrink: 0,
      }}>
        {[["ID", 1], ["Type", 2], ["Amount", 1.5], ["Status", 1]].map(([h, f]) => (
          <span key={h as string} style={{
            fontFamily: inter, fontSize: 8.5, fontWeight: 600, color: MUTED,
            flex: f as number,
          }}>{h}</span>
        ))}
      </div>

      {/* Table rows */}
      {[...Array(4)].map((_, i) => {
        const status = statusArr[i];
        return (
          <div key={i} style={{
            display: "flex", gap: 4, padding: "9px 12px", alignItems: "center",
            borderBottom: i < 3 ? `1px solid ${BORDER}` : "none",
            background: i % 2 === 0 ? WHITE : "#fafbfd",
          }}>
            <span style={{ fontFamily: inter, fontSize: 9, color: BLUE, fontWeight: 600, flex: 1 }}>
              SO-2604-{count - i}
            </span>
            <span style={{ fontFamily: inter, fontSize: 9, color: MUTED, flex: 2 }}>
              Advance {title.split(" ")[0]}
            </span>
            <span style={{ fontFamily: inter, fontSize: 9, fontWeight: 700, color: TEXT, flex: 1.5 }}>
              ₹{amount}
            </span>
            <div style={{ flex: 1 }}>
              <span style={{
                fontFamily: inter, fontSize: 8, fontWeight: 600,
                color: statusCol[status],
                background: statusBg[status],
                padding: "3px 8px", borderRadius: 20,
              }}>{status}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── Login screen ─────────────────────────────────────────────────────────────
const LoginScreen: React.FC<{ lf: number; fps: number }> = ({ lf, fps }) => {
  const slideOut = spring({ frame: Math.max(0, lf - 35), fps, config: { damping: 15 } });
  const yOut = interpolate(slideOut, [0, 1], [0, -700]);

  return (
    <div style={{ display: "flex", width: "100%", height: "100%", transform: `translateY(${yOut}px)` }}>
      {/* Left panel */}
      <div style={{
        flex: 1.5, background: BG,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ ...glass(), padding: "32px 40px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{ width: 64, height: 64, borderRadius: 14, background: NAVY, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontFamily: inter, fontSize: 22, fontWeight: 900, color: WHITE }}>C&L</span>
          </div>
          <div style={{ fontFamily: inter, fontSize: 14, fontWeight: 700, color: TEXT }}>C&L Cloud ERP</div>
          <div style={{ fontFamily: inter, fontSize: 10, color: MUTED }}>Customer Portal</div>
        </div>
      </div>

      {/* Right login panel */}
      <div style={{
        flex: 1, background: `linear-gradient(175deg, ${NAVY} 0%, #192e6e 100%)`,
        padding: "50px 44px", display: "flex", flexDirection: "column", justifyContent: "center",
      }}>
        <div style={{ fontFamily: inter, fontSize: 22, fontWeight: 800, color: WHITE, textAlign: "center", marginBottom: 4 }}>C&L</div>
        <div style={{ fontFamily: inter, fontSize: 13, color: "rgba(255,255,255,0.65)", textAlign: "center", marginBottom: 36 }}>Customer Portal</div>

        {/* Inputs */}
        {["acme.corp", "••••••••"].map((v, i) => (
          <div key={i} style={{
            background: "rgba(255,255,255,0.10)", borderRadius: 8,
            padding: "12px 16px", marginBottom: 12,
            fontFamily: inter, fontSize: 12, color: WHITE, fontWeight: 500,
            border: "1px solid rgba(255,255,255,0.15)",
          }}>{v}</div>
        ))}

        {/* Login button */}
        <div style={{
          background: BLUE, borderRadius: 8, padding: "13px",
          textAlign: "center", fontFamily: inter, fontSize: 14, fontWeight: 700, color: WHITE,
          boxShadow: "0 8px 20px rgba(37,99,235,0.35)",
          transform: `scale(${lf > 25 ? 0.97 : 1})`,
        }}>
          Login
        </div>
      </div>
    </div>
  );
};

// ─── Dashboard interface ───────────────────────────────────────────────────────
const DashboardInterface: React.FC<{ lf: number; fps: number }> = ({ lf, fps }) => {
  const entrance = spring({ frame: lf, fps, config: { damping: 15 } });
  const yIn = interpolate(entrance, [0, 1], [60, 0]);

  // Active nav: 0=Dashboard, 2=Sales Orders, 3=Invoices, 5=Credit Notes
  const activeIdx =
    lf >= 60  && lf < 120 ? 2 :
    lf >= 120 && lf < 180 ? 3 :
    lf >= 180 && lf < 230 ? 5 : 0;

  const pageTitle =
    lf >= 60  && lf < 120 ? "Sales Orders" :
    lf >= 120 && lf < 180 ? "Invoices" :
    lf >= 180 && lf < 230 ? "Credit Notes" : "Dashboard";

  return (
    <div style={{
      display: "flex", width: "100%", height: "100%",
      transform: `translateY(${yIn}px)`,
    }}>
      <Sidebar activeIdx={activeIdx} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: BG }}>
        <Header title={pageTitle} />

        {/* Content area */}
        <div style={{ flex: 1, overflow: "hidden", padding: 12 }}>
          {lf < 60 || lf >= 230 ? (
            <DashboardHome lf={lf < 60 ? lf : lf - 230} fps={fps} />
          ) : lf < 120 ? (
            <DataList title="Sales Orders" count={37} amount="1,200.00" lf={lf - 60} />
          ) : lf < 180 ? (
            <DataList title="Invoices" count={12} amount="4,500.00" showExport={lf > 140} lf={lf - 120} />
          ) : (
            <DataList title="Credit Notes" count={5} amount="12,450.00" lf={lf - 180} />
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Main export ──────────────────────────────────────────────────────────────
export const CodedCustomerPortal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ width: 1100, height: 580, overflow: "hidden", fontFamily: inter, background: BG }}>
      {/* Login screen */}
      <Sequence from={0} durationInFrames={50}>
        <LoginScreen lf={frame} fps={fps} />
      </Sequence>
      {/* Dashboard interface */}
      <Sequence from={45}>
        <DashboardInterface lf={frame - 45} fps={fps} />
      </Sequence>
    </div>
  );
};
