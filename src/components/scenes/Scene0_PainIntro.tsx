import React from "react";
import {
  AbsoluteFill,
  OffthreadVideo,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { inter } from "../shared/fonts";

// ═══════════════════════════════════════════════════════════════
// PALETTE
// ═══════════════════════════════════════════════════════════════
const RED = "#ff2e4d"; // vibrant red
const clamp = (t: number) => Math.max(0, Math.min(1, t));
const cardShadow = "0 24px 50px rgba(0,0,0,0.4), 0 4px 15px rgba(0,0,0,0.15)";

// small angled black "!" debris marks (system-chaos accent)
const Bang: React.FC<{ rot: number; size?: number }> = ({ rot, size = 30 }) => (
  <div style={{ transform: `rotate(${rot}deg)`, fontFamily: inter, fontSize: size, fontWeight: 900, color: "#0e1526", lineHeight: 1, textShadow: "0 2px 6px rgba(0,0,0,0.4)" }}>!</div>
);

// ═══════════════════════════════════════════════════════════════
// ERROR CARD  (reference style: big red "Error!", red X square,
// label + inline grey line, second grey line below)
// ═══════════════════════════════════════════════════════════════
const ErrorBox: React.FC<{ subtitle: string; w?: number }> = ({ subtitle, w = 360 }) => (
  <div style={{ background: "rgba(255, 255, 255, 0.92)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", borderRadius: 14, boxShadow: cardShadow, border: "1px solid rgba(255, 255, 255, 0.8)", width: w, padding: "16px 20px" }}>
    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
      <div style={{ fontSize: 30, fontWeight: 800, color: RED, lineHeight: 1, letterSpacing: "-0.01em" }}>Error!</div>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: RED, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width="14" height="14" viewBox="0 0 18 18"><path d="M4 4 L14 14 M14 4 L4 14" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /></svg>
      </div>
    </div>
    <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 12 }}>
      <div style={{ fontSize: 18, fontWeight: 500, color: "#3a4152", whiteSpace: "nowrap" }}>{subtitle}</div>
      <div style={{ flex: 1, height: 4, borderRadius: 2, background: "#d8dce4" }} />
    </div>
    <div style={{ height: 4, width: "58%", borderRadius: 2, background: "#e6e9f0", marginTop: 8 }} />
  </div>
);

// ═══════════════════════════════════════════════════════════════
// TALLY-STYLE LEDGER WINDOWS
// ═══════════════════════════════════════════════════════════════
const winStyle: React.CSSProperties = {
  background: "rgba(252, 252, 253, 0.75)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  borderRadius: 14,
  boxShadow: cardShadow,
  border: "1px solid rgba(255, 255, 255, 0.4)",
  overflow: "hidden",
  fontFamily: inter,
};
const TitleBtn: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ width: 20, height: 20, borderRadius: 5, background: "#e2e5ec", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#7b8393" }}>{children}</div>
);

// LEFT ledger — vouchers + Tally function-key sidebar (bleeds off left edge)
const LeftLedger: React.FC = () => {
  const rows: [string, string, string, boolean][] = [
    ["Payment", "Pymt/00148", "720.00", false],
    ["Journal", "Amex/Jan/158", "9,32.71", false],
    ["Card Journal", "Axis/Mar/042", "2,21,920.00", false],
    ["Journal", "—", "35,000.00", false],
    ["Credit Note", "24-25/CN/001", "3,288.00", true],
    ["Journal", "—", "55,460.00", false],
    ["GST Purchases", "GSTP/0028", "15,000.00", false],
  ];
  const keys = ["F3 Company", "F4 Category", "F6", "B Basis value", "E Export", "H Change", "L Save list"];
  return (
    <div style={{ ...winStyle, width: 560 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 9, padding: "7px 12px", background: "rgba(238, 240, 245, 0.65)", borderBottom: "1px solid rgba(226, 229, 238, 0.5)" }}>
        <span style={{ fontSize: 13, color: "#6b7280", fontWeight: 600 }}>25-Dec-24 to 30-Jun-25</span>
        <TitleBtn>–</TitleBtn>
        <TitleBtn>✕</TitleBtn>
      </div>
      <div style={{ display: "flex" }}>
        <div style={{ flex: 1, padding: "10px 14px" }}>
          <div style={{ display: "flex", fontSize: 12.5, fontWeight: 700, color: "#8a92a5", paddingBottom: 7, borderBottom: "1px solid #edeff3" }}>
            <div style={{ flex: 1.5 }}>Vch Type</div>
            <div style={{ flex: 1.3 }}>Vch No.</div>
            <div style={{ flex: 1, textAlign: "right" }}>Debit</div>
          </div>
          {rows.map((r, i) => (
            <div key={i} style={{ display: "flex", fontSize: 13, color: "#3d4454", padding: "8px 0", borderBottom: i < rows.length - 1 ? "1px solid #f2f4f8" : "none" }}>
              <div style={{ flex: 1.5, fontWeight: 600 }}>{r[0]}</div>
              <div style={{ flex: 1.3, color: r[3] ? RED : "#6b7280" }}>{r[1]}</div>
              <div style={{ flex: 1, textAlign: "right", fontWeight: 600 }}>{r[2]}</div>
            </div>
          ))}
        </div>
        <div style={{ width: 100, background: "#f4f5f8", borderLeft: "1px solid #e6e8ef", padding: "9px 8px", display: "flex", flexDirection: "column", gap: 6 }}>
          {keys.map((k, i) => (
            <div key={i} style={{ fontSize: 11, color: "#4a5162", background: "rgba(255, 255, 255, 0.8)", border: "1px solid rgba(228, 231, 238, 0.5)", borderRadius: 4, padding: "4px 7px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              <span style={{ color: RED, fontWeight: 700 }}>{k.split(" ")[0]}</span> {k.split(" ").slice(1).join(" ")}
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: "6px 14px", fontSize: 11, color: "#9aa1af", borderTop: "1px solid #edeff3" }}>Ledger wise</div>
    </div>
  );
};

// SPINNER
const LoadingSpinner: React.FC = () => {
  const frame = useCurrentFrame();
  const rotation = (frame * 15) % 360;
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 10 }}>
      <div style={{ width: 48, height: 48, transform: `rotate(${rotation}deg)` }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} style={{ position: "absolute", left: "50%", top: "50%", width: 6, height: 16, marginLeft: -3, marginTop: -8, background: "rgba(61, 68, 84, 0.7)", borderRadius: 3, transform: `rotate(${i * 45}deg) translateY(-16px)`, transformOrigin: "center center", opacity: 1 - (i * 0.1) }} />
        ))}
      </div>
    </div>
  );
};

// RIGHT ledger — Ledger Vch 12 (bleeds off right edge)
const RightLedger: React.FC = () => {
  const rows: [string, string, string, string, boolean][] = [
    ["22-Jan-25", "R. K. Steel", "Payment", "Pymt/00148", false],
    ["24-Jan-25", "Guest House Maint.", "Journal", "Amex/Jan/158", false],
    ["09-Mar-25", "Furniture", "Card Journal", "Axis/Mar/042", false],
    ["11-Mar-25", "Travelling Exp.", "Journal", "—", false],
    ["15-Mar-25", "Credit Note", "Journal", "24-25/CN/R/001", true],
    ["18-Mar-25", "GST Purchases", "Purchase", "GST Purchase/0028", false],
  ];
  return (
    <div style={{ ...winStyle, width: 580, position: "relative" }}>
      <LoadingSpinner />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 14px", background: "rgba(238, 240, 245, 0.65)", borderBottom: "1px solid rgba(226, 229, 238, 0.5)" }}>
        <span style={{ fontSize: 14, color: "#3d4454", fontWeight: 700 }}>Ledger Vch 12</span>
        <span style={{ fontSize: 13, color: "#8a92a5" }}>21-Jan-25</span>
      </div>
      <div style={{ padding: "10px 16px" }}>
        <div style={{ display: "flex", fontSize: 12.5, fontWeight: 700, color: "#8a92a5", paddingBottom: 7, borderBottom: "1px solid #edeff3" }}>
          <div style={{ flex: 1.1 }}>Date</div>
          <div style={{ flex: 1.8 }}>Particulars</div>
          <div style={{ flex: 1.2 }}>Vch Type</div>
          <div style={{ flex: 1.3 }}>Vch No.</div>
        </div>
        {rows.map((r, i) => (
          <div key={i} style={{ display: "flex", fontSize: 13, color: "#3d4454", padding: "8px 0", borderBottom: i < rows.length - 1 ? "1px solid #f2f4f8" : "none" }}>
            <div style={{ flex: 1.1, color: "#6b7280" }}>{r[0]}</div>
            <div style={{ flex: 1.8, fontWeight: 600 }}>{r[1]}</div>
            <div style={{ flex: 1.2, color: "#6b7280" }}>{r[2]}</div>
            <div style={{ flex: 1.3, color: r[4] ? RED : "#6b7280" }}>{r[3]}</div>
          </div>
        ))}
      </div>
      <div style={{ padding: "8px 16px", fontSize: 12, color: "#8a92a5", borderTop: "1px solid #edeff3" }}>
        Currency Symbol: <span style={{ color: "#3d4454", fontWeight: 600 }}>₹</span> &nbsp;&nbsp; Formal Name: <span style={{ color: "#3d4454", fontWeight: 600 }}>INR</span>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// ELEMENT LAYOUT
// ═══════════════════════════════════════════════════════════════
interface El {
  node: React.ReactNode;
  left: number;
  top: number;
  delay: number;
  error?: boolean;
  phase: number;
  rotate?: number;
  rotateY?: number;
  rotateX?: number;
}

// ═══════════════════════════════════════════════════════════════
// MAIN — 150 frames @ 30fps (5s)
// ═══════════════════════════════════════════════════════════════
export const Scene0_PainIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = (delay: number) =>
    spring({ frame: frame - delay, fps, config: { damping: 15, mass: 0.85, stiffness: 110 }, durationInFrames: 30 });
  const errorPop = (delay: number) =>
    spring({ frame: frame - delay, fps, config: { damping: 9, mass: 1, stiffness: 170 }, durationInFrames: 34 });

  const textP = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const els: El[] = [
    { node: <LeftLedger />, left: -80, top: 440, delay: 24, phase: 1.2, rotateY: 18 },
    { node: <RightLedger />, left: 1200, top: 360, delay: 32, phase: 2.5, rotateY: -18 },
    { node: <ErrorBox subtitle="Unable to open" w={360} />, left: 120, top: 300, delay: 48, error: true, phase: 0.4, rotateY: 6 },
    { node: <ErrorBox subtitle="Data errer" w={350} />, left: 1150, top: 240, delay: 58, error: true, phase: 1.7, rotateY: -6 },
    { node: <ErrorBox subtitle="Slow response" w={360} />, left: 1100, top: 700, delay: 66, error: true, phase: 3.0, rotateY: -4 },
  ];

  const bangs = [
    { x: 470, y: 470, r: -20, s: 34, d: 30 },
    { x: 430, y: 545, r: 15, s: 26, d: 35 },
    { x: 520, y: 520, r: -7, s: 22, d: 40 },
    { x: 1440, y: 430, r: 20, s: 30, d: 46 },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: inter, overflow: "hidden", background: "#0a0e1c" }}>
      {/* ── Full-screen stressed-person video ── */}
      <OffthreadVideo
        src={staticFile("Business_woman_frustrated_at_desk_202607211139.mp4")}
        muted
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
      
      {/* Subtle vignette instead of heavy blue overlay */}
      <AbsoluteFill style={{ background: "radial-gradient(120% 100% at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.4) 100%)" }} />

      {/* ── Headline (top-left, clean WHITE like reference) ── */}
      <div style={{ position: "absolute", left: 120, top: 120, opacity: textP, transform: `translateY(${(1 - textP) * 16}px)` }}>
        <div style={{ fontSize: 90, fontWeight: 700, color: "#ffffff", lineHeight: 1.0, letterSpacing: "-0.025em", textShadow: "0 4px 26px rgba(0,0,0,0.55)" }}>
          Slow Systems
        </div>
      </div>

      {/* ── All cards fly out from laptop screen ── */}
      <AbsoluteFill>
        {els.map((e, i) => {
          const p = e.error ? errorPop(e.delay) : cardPop(e.delay);
          const op = interpolate(frame - e.delay, [0, 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const floatY = Math.sin((frame + e.phase * 30) / 48) * 4;
          const settled = clamp((frame - e.delay - 34) / 20);
          const currentRotateY = interpolate(p, [0, 1], [0, e.rotateY || 0]);

          // All cards fly from laptop screen center
          const originX = 760;
          const originY = 840;
          const currentLeft = interpolate(p, [0, 1], [originX, e.left]);
          const currentTop = interpolate(p, [0, 1], [originY, e.top]);
          const currentScale = interpolate(p, [0, 1], [0.2, 1]);

          return (
            <div key={i} style={{ position: "absolute", left: currentLeft, top: currentTop, opacity: op, transform: `translateY(${floatY * settled}px) scale(${currentScale}) perspective(1500px) rotateY(${currentRotateY}deg)` }}>
              {e.node}
            </div>
          );
        })}
      </AbsoluteFill>

      {/* ── scattered chaos "!" debris ── */}
      {bangs.map((b, i) => {
        const bp = spring({ frame: frame - b.d, fps, config: { damping: 8, mass: 0.9, stiffness: 200 }, durationInFrames: 24 });
        return (
          <div key={`bang${i}`} style={{ position: "absolute", left: b.x, top: b.y, opacity: clamp(bp), transform: `scale(${bp})` }}>
            <Bang rot={b.r} size={b.s} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
