import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { inter } from "../shared/fonts";

// ═══════════════════════════════════════════════════════════════
// EASING
// ═══════════════════════════════════════════════════════════════
const clamp = (t: number) => Math.max(0, Math.min(1, t));
const easeOutExpo = (t: number): number => {
  const c = clamp(t);
  return c === 0 ? 0 : c === 1 ? 1 : 1 - Math.pow(2, -10 * c);
};
const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp(t), 3);
const easeOutBack = (t: number): number => {
  const c = clamp(t);
  const s = 1.70158 * 1.1;
  return 1 + (s + 1) * Math.pow(c - 1, 3) + s * Math.pow(c - 1, 2);
};
const prog = (f: number, s: number, e: number): number => clamp((f - s) / (e - s));

// ═══════════════════════════════════════════════════════════════
// COLORS
// ═══════════════════════════════════════════════════════════════
const NAVY = "#0b1a38";
const BLUE = "#2563eb";
const GR500 = "#6e7fa3";
const GR300 = "#e2e8f4";
const DARK = "#1a2840";

// ═══════════════════════════════════════════════════════════════
// FEATURE CHIP ICONS
// ═══════════════════════════════════════════════════════════════
const BoltIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M13 2L4.5 13.5H11l-1 8.5L19.5 10H13l1-8z" fill={BLUE} />
  </svg>
);
const ShieldIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M12 2l8 3v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5l8-3z" fill={BLUE} />
    <path d="M8.5 12l2.5 2.5 4.5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);
const DocIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M6 2h8l5 5v13a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z" fill={BLUE} />
    <path d="M14 2v5h5" fill="#1d4ed8" />
    <rect x="8" y="12" width="8" height="1.8" rx="0.9" fill="white" />
    <rect x="8" y="16" width="6" height="1.8" rx="0.9" fill="white" fillOpacity="0.8" />
  </svg>
);

const CHIPS = [
  { icon: <BoltIcon />, title: "Fast Invoicing", desc: ["Create invoices", "in seconds"], delay: 32 },
  { icon: <ShieldIcon />, title: "GST Auto-Calc", desc: ["Accurate tax", "calculation"], delay: 39 },
  { icon: <DocIcon />, title: "Error Free", desc: ["Validated. Reliable.", "Always accurate."], delay: 46 },
];

// ═══════════════════════════════════════════════════════════════
// FLOATING GLASS ICON TILE
// ═══════════════════════════════════════════════════════════════
const FloatTile: React.FC<{
  x: number; y: number; size: number; delay: number; frame: number; phase: number; children: React.ReactNode;
}> = ({ x, y, size, delay, frame, phase, children }) => {
  const p = easeOutBack(prog(frame, delay, delay + 26));
  const fy = Math.sin((frame + phase) / 24) * 7;
  return (
    <div style={{
      position: "absolute", left: x, top: y,
      width: size, height: size, borderRadius: size * 0.26,
      background: "linear-gradient(150deg, rgba(255,255,255,0.7) 0%, rgba(225,236,255,0.5) 100%)",
      backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
      border: "1px solid rgba(255,255,255,0.8)",
      boxShadow: "0 16px 40px rgba(110,150,225,0.18), inset 0 1.5px 0 rgba(255,255,255,0.9)",
      display: "flex", alignItems: "center", justifyContent: "center",
      opacity: clamp(p), transform: `translateY(${fy}px) scale(${clamp(p)})`,
      zIndex: 8,
    }}>
      {children}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// INVOICE LINE ITEM
// ═══════════════════════════════════════════════════════════════
const LineItem: React.FC<{
  label: string; amount: string; isBlue: boolean; startFrame: number; frame: number; showDivider: boolean;
}> = ({ label, amount, isBlue, startFrame, frame, showDivider }) => {
  const rowP = easeOutExpo(prog(frame, startFrame, startFrame + 14));
  const ty = interpolate(rowP, [0, 1], [8, 0]);
  const color = isBlue ? BLUE : DARK;
  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "11px 0", opacity: rowP, transform: `translateY(${ty}px)` }}>
        <span style={{ fontFamily: inter, fontSize: 14.5, fontWeight: isBlue ? 600 : 400, fontStyle: isBlue ? "italic" : "normal", color }}>{label}</span>
        <span style={{ fontFamily: inter, fontSize: 14.5, fontWeight: isBlue ? 600 : 500, fontStyle: isBlue ? "italic" : "normal", color }}>{amount}</span>
      </div>
      {showDivider && <div style={{ height: 1, background: GR300 }} />}
    </>
  );
};

// ═══════════════════════════════════════════════════════════════
// PODIUM TIER (cylinder)
// ═══════════════════════════════════════════════════════════════
const PodiumTier: React.FC<{
  cx: number; topY: number; rx: number; thickness: number; topColor: string; sideColor: string; ringColor?: string;
}> = ({ cx, topY, rx, thickness, topColor, sideColor, ringColor }) => {
  const ry = rx * 0.22;
  return (
    <>
      {/* side body */}
      <div style={{
        position: "absolute", left: cx - rx, top: topY, width: rx * 2, height: thickness,
        background: sideColor,
        borderRadius: `0 0 ${rx}px ${rx}px / 0 0 ${ry}px ${ry}px`,
      }} />
      {/* top ellipse */}
      <div style={{
        position: "absolute", left: cx - rx, top: topY - ry, width: rx * 2, height: ry * 2,
        borderRadius: "50%", background: topColor,
        boxShadow: "inset 0 2px 8px rgba(255,255,255,0.9), 0 2px 6px rgba(120,150,220,0.12)",
      }} />
      {/* blue accent ring on top surface */}
      {ringColor && (
        <div style={{
          position: "absolute", left: cx - rx * 0.66, top: topY - ry * 0.66, width: rx * 1.32, height: ry * 1.32,
          borderRadius: "50%", border: `2px solid ${ringColor}`, opacity: 0.5,
        }} />
      )}
    </>
  );
};

// ═══════════════════════════════════════════════════════════════
// MAIN  (90 frames @ 30fps)
// ═══════════════════════════════════════════════════════════════
export const Scene3_SalesBilling: React.FC = () => {
  const frame = useCurrentFrame();

  // camera
  const cam = interpolate(easeOutCubic(prog(frame, 0, 60)), [0, 1], [1.04, 1.0]);

  // left typography
  const badgeP = easeOutExpo(prog(frame, 4, 24));
  const t1 = easeOutExpo(prog(frame, 8, 40));
  const t2 = easeOutExpo(prog(frame, 13, 45));
  const underP = easeOutCubic(prog(frame, 30, 52));
  const subP = easeOutExpo(prog(frame, 18, 48));

  // arch
  const archP = easeOutCubic(prog(frame, 0, 36));

  // podium
  const podP = easeOutBack(prog(frame, 12, 44));
  const podLin = easeOutCubic(prog(frame, 12, 38));

  // invoice card
  const cardP = easeOutCubic(prog(frame, 22, 58));
  const cardRise = interpolate(cardP, [0, 1], [120, 0]);
  const cardOp = interpolate(cardP, [0, 0.3, 1], [0, 0.5, 1]);
  const cardFloat = cardP * Math.sin(frame / 32) * 6;

  // card content
  const headerOp = easeOutExpo(prog(frame, 38, 56));
  const gstP = easeOutBack(prog(frame, 44, 64));
  const colHdrOp = easeOutExpo(prog(frame, 46, 60));
  const LINE_ITEMS = [
    { label: "Premium Plastic Bowl 100", amount: "Rs. 10,500", isBlue: false, startFrame: 50 },
    { label: "Stainless Steel Box 50", amount: "Rs. 7,250", isBlue: false, startFrame: 56 },
    { label: "CGST @9%", amount: "Rs. 319", isBlue: true, startFrame: 62 },
    { label: "SGST @9%", amount: "Rs. 319", isBlue: true, startFrame: 67 },
  ];
  const totalP = easeOutExpo(prog(frame, 72, 86));

  // light streak draw
  const streakP = easeOutCubic(prog(frame, 40, 78));

  const PCX = 1230; // podium center x

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: inter, transform: `scale(${cam})`, transformOrigin: "50% 52%" }}>
      {/* ═══════════ BACKGROUND ═══════════ */}
      <AbsoluteFill style={{ background: "linear-gradient(150deg, #eef3ff 0%, #e7eeff 44%, #f4f8ff 100%)" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, #b6c6e8 1.1px, transparent 1.1px)", backgroundSize: "32px 32px", opacity: 0.2 }} />
        {/* soft ambient glow */}
        <div style={{ position: "absolute", left: "42%", top: "20%", width: 900, height: 760, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,255,255,0.75) 0%, transparent 64%)", filter: "blur(40px)" }} />
      </AbsoluteFill>

      {/* ═══════════ 3D ARCH RING (background) ═══════════ */}
      <div style={{
        position: "absolute", right: 250, top: -360,
        width: 940, height: 940, borderRadius: "50%",
        border: "78px solid rgba(255,255,255,0.55)",
        boxShadow: "0 50px 130px rgba(150,180,240,0.22), inset 0 6px 26px rgba(255,255,255,0.85), inset 0 -10px 40px rgba(180,205,255,0.3)",
        opacity: archP * 0.92,
        transform: `rotate(${frame * 0.08}deg)`,
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute", right: 330, top: -270,
        width: 760, height: 760, borderRadius: "50%",
        border: "2px solid rgba(255,255,255,0.5)",
        opacity: archP * 0.6, pointerEvents: "none",
      }} />

      {/* particles */}
      {[
        { x: 900, y: 430, s: 6, sp: 26, ph: 0 }, { x: 1500, y: 380, s: 5, sp: 32, ph: 10 },
        { x: 1430, y: 720, s: 7, sp: 22, ph: 20 }, { x: 820, y: 700, s: 5, sp: 28, ph: 30 },
        { x: 1620, y: 540, s: 6, sp: 24, ph: 40 }, { x: 1080, y: 360, s: 4, sp: 30, ph: 50 },
        { x: 700, y: 540, s: 5, sp: 27, ph: 60 },
      ].map((p, i) => (
        <div key={i} style={{
          position: "absolute",
          left: p.x + Math.sin((frame + p.ph * 18) / p.sp) * 12,
          top: p.y + Math.cos((frame + p.ph * 18) / (p.sp * 1.2)) * 10,
          width: p.s, height: p.s, borderRadius: "50%",
          background: "rgba(140,180,255,0.55)", boxShadow: "0 0 10px rgba(140,180,255,0.6)",
          opacity: interpolate(easeOutCubic(prog(frame, 30, 60)), [0, 1], [0, 0.7]),
        }} />
      ))}

      {/* ═══════════ LEFT TYPOGRAPHY ═══════════ */}
      <div style={{ position: "absolute", left: 120, top: 0, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", paddingBottom: 30 }}>
        {/* MODULE 01 pill */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 11,
          background: "rgba(255,255,255,0.6)", backdropFilter: "blur(10px)",
          border: "1px solid rgba(37,99,235,0.2)", borderRadius: 11,
          padding: "8px 18px 8px 8px", width: "fit-content", marginBottom: 26,
          opacity: badgeP, transform: `translateY(${(1 - badgeP) * -18}px)`,
          boxShadow: "0 6px 18px rgba(110,150,225,0.1)",
        }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="8" height="8" rx="1.5" fill="white" />
              <rect x="13" y="3" width="8" height="8" rx="1.5" fill="white" />
              <rect x="3" y="13" width="8" height="8" rx="1.5" fill="white" />
              <rect x="13" y="13" width="8" height="8" rx="1.5" fill="white" />
            </svg>
          </div>
          <span style={{ fontFamily: inter, fontSize: 14, fontWeight: 800, color: BLUE, letterSpacing: "0.12em" }}>MODULE 01</span>
        </div>

        {/* Sales & */}
        <div style={{ overflow: "hidden", lineHeight: 0.98 }}>
          <div style={{ transform: `translateY(${(1 - t1) * 110}%)` }}>
            <span style={{ display: "block", fontFamily: inter, fontSize: 104, fontWeight: 800, color: NAVY, letterSpacing: "-0.04em", lineHeight: 1.0 }}>Sales &amp;</span>
          </div>
        </div>
        {/* Billing (blue gradient) */}
        <div style={{ overflow: "hidden", lineHeight: 0.98, marginTop: 2 }}>
          <div style={{ transform: `translateY(${(1 - t2) * 110}%)` }}>
            <span style={{
              display: "block", fontFamily: inter, fontSize: 104, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0,
              background: "linear-gradient(100deg, #2563eb 0%, #60a5fa 100%)",
              WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>Billing</span>
          </div>
        </div>

        {/* underline */}
        <div style={{ marginTop: 22, height: 6, width: 116 }}>
          <div style={{ height: "100%", width: "100%", background: BLUE, borderRadius: 3, transform: `scaleX(${underP})`, transformOrigin: "left center" }} />
        </div>

        {/* subheadline */}
        <div style={{ overflow: "hidden", marginTop: 26 }}>
          <div style={{ transform: `translateY(${(1 - subP) * 100}%)` }}>
            <span style={{ display: "block", fontFamily: inter, fontSize: 23, fontWeight: 400, color: GR500, lineHeight: 1.5, maxWidth: 440 }}>
              Quotation to invoice in seconds.<br />GST auto-calculated. Zero errors.
            </span>
          </div>
        </div>

        {/* feature chips */}
        <div style={{ display: "flex", gap: 26, marginTop: 40 }}>
          {CHIPS.map((chip, i) => {
            const cp = easeOutBack(prog(frame, chip.delay, chip.delay + 26));
            return (
              <div key={i} style={{ width: 150, opacity: clamp(cp), transform: `translateY(${(1 - clamp(cp)) * 20}px)` }}>
                <div style={{
                  width: 58, height: 58, borderRadius: 15,
                  background: "linear-gradient(150deg, rgba(255,255,255,0.85) 0%, rgba(224,235,255,0.7) 100%)",
                  border: "1px solid rgba(255,255,255,0.9)",
                  boxShadow: "0 10px 24px rgba(110,150,225,0.16), inset 0 1.5px 0 rgba(255,255,255,1)",
                  display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14,
                }}>
                  {chip.icon}
                </div>
                <div style={{ fontFamily: inter, fontSize: 17, fontWeight: 700, color: NAVY, marginBottom: 5 }}>{chip.title}</div>
                <div style={{ fontFamily: inter, fontSize: 13, fontWeight: 400, color: GR500, lineHeight: 1.5 }}>
                  {chip.desc.map((l, j) => <div key={j}>{l}</div>)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ═══════════ LIGHT STREAKS (chips → podium) ═══════════ */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3 }}>
        <defs>
          <linearGradient id="streak3" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(150,190,255,0)" />
            <stop offset="60%" stopColor="rgba(150,190,255,0.5)" />
            <stop offset="100%" stopColor="rgba(150,190,255,0)" />
          </linearGradient>
        </defs>
        <g opacity={streakP} filter="blur(0.4px)">
          <path d="M560 690 C 720 660, 860 700, 1010 660" stroke="url(#streak3)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M560 720 C 740 720, 900 740, 1040 712" stroke="url(#streak3)" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
      </svg>

      {/* ═══════════ PODIUM ═══════════ */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 4,
        opacity: podLin,
        transform: `translateY(${(1 - podLin) * 40}px) scale(${interpolate(podP, [0, 1], [0.85, 1])})`,
        transformOrigin: `${PCX}px 840px`,
      }}>
        {/* floor shadow */}
        <div style={{ position: "absolute", left: PCX - 290, top: 858, width: 580, height: 90, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(70,100,170,0.18) 0%, transparent 70%)", filter: "blur(6px)" }} />
        {/* base tier */}
        <PodiumTier cx={PCX} topY={824} rx={268} thickness={46}
          topColor="linear-gradient(180deg, #ffffff 0%, #eef3fc 100%)"
          sideColor="linear-gradient(180deg, #e4ebf7 0%, #d2ddf0 100%)" />
        {/* top tier */}
        <PodiumTier cx={PCX} topY={776} rx={188} thickness={42}
          topColor="linear-gradient(180deg, #ffffff 0%, #eaf1ff 100%)"
          sideColor="linear-gradient(180deg, #dde7f8 0%, #cdd9ef 100%)"
          ringColor="rgba(59,130,246,0.4)" />
        {/* glow on top surface */}
        <div style={{ position: "absolute", left: PCX - 130, top: 742, width: 260, height: 64, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(80,140,255,0.22) 0%, transparent 70%)", filter: "blur(4px)" }} />
      </div>

      {/* ═══════════ FLOATING GLASS ICON TILES ═══════════ */}
      <FloatTile x={835} y={452} size={78} delay={44} frame={frame} phase={0}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="13" width="4" height="8" rx="1" fill={BLUE} />
          <rect x="10" y="8" width="4" height="13" rx="1" fill={BLUE} fillOpacity="0.85" />
          <rect x="17" y="4" width="4" height="17" rx="1" fill={BLUE} fillOpacity="0.7" />
        </svg>
      </FloatTile>
      <FloatTile x={1560} y={330} size={72} delay={50} frame={frame} phase={20}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
          <text x="6" y="19" fontFamily={inter} fontSize="20" fontWeight="800" fill={BLUE}>₹</text>
        </svg>
      </FloatTile>
      <FloatTile x={1560} y={600} size={74} delay={56} frame={frame} phase={40}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="3" width="16" height="18" rx="3" fill="none" stroke={BLUE} strokeWidth="2" />
          <path d="M8 12l3 3 5-6" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </FloatTile>

      {/* floating cube */}
      <div style={{
        position: "absolute", left: 400, top: 818, zIndex: 7,
        opacity: clamp(easeOutBack(prog(frame, 50, 74))),
        transform: `translateY(${Math.sin(frame / 26) * 8}px) rotate(${frame * 0.6}deg)`,
      }}>
        <svg width="46" height="52" viewBox="0 0 46 52" fill="none">
          <path d="M23 2 L43 13 V37 L23 49 L3 37 V13 Z" fill="url(#cubeG)" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" />
          <path d="M23 2 L43 13 L23 25 L3 13 Z" fill="#4f8bf5" />
          <path d="M23 25 L43 13 V37 L23 49 Z" fill="#2563eb" />
          <path d="M23 25 L3 13 V37 L23 49 Z" fill="#1d4ed8" />
          <defs><linearGradient id="cubeG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#60a5fa" /><stop offset="100%" stopColor="#1d4ed8" /></linearGradient></defs>
        </svg>
      </div>

      {/* ═══════════ 3D INVOICE CARD ═══════════ */}
      <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", perspective: "1500px", zIndex: 9, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", left: PCX - 268, top: 252, width: 536,
          transform: `translateY(${cardRise + cardFloat}px) rotateY(-9deg) rotateX(3deg)`,
          transformOrigin: "center center",
          opacity: cardOp,
          background: "linear-gradient(150deg, rgba(255,255,255,0.9) 0%, rgba(245,250,255,0.82) 100%)",
          backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)",
          borderRadius: 24, border: "1px solid rgba(255,255,255,0.85)",
          boxShadow: [
            "0 50px 110px rgba(30,60,130,0.22)",
            "0 18px 48px rgba(30,60,130,0.12)",
            "inset 0 2px 0 rgba(255,255,255,0.95)",
          ].join(","),
          padding: "30px 36px 34px",
        }}>
          {/* header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, opacity: headerOp }}>
            <div>
              <div style={{ fontFamily: inter, fontSize: 11, fontWeight: 600, color: GR500, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 9 }}>Tax Invoice</div>
              <div style={{ fontFamily: inter, fontSize: 33, fontWeight: 800, color: NAVY, letterSpacing: "-0.03em", lineHeight: 1 }}>INV-2026-0847</div>
            </div>
            <div style={{
              transform: `scale(${clamp(gstP)})`, transformOrigin: "top right", flexShrink: 0,
              background: "rgba(37,99,235,0.1)", border: "1.5px solid rgba(37,99,235,0.25)",
              borderRadius: 11, padding: "9px 16px",
              fontFamily: inter, fontSize: 13, fontWeight: 700, color: BLUE, whiteSpace: "nowrap",
            }}>GST Auto-Calc</div>
          </div>

          {/* column headers */}
          <div style={{ display: "flex", justifyContent: "space-between", borderTop: `1px solid ${GR300}`, paddingTop: 13, paddingBottom: 6, opacity: colHdrOp }}>
            <span style={{ fontFamily: inter, fontSize: 11, fontWeight: 600, color: GR500, letterSpacing: "0.12em", textTransform: "uppercase" }}>Item</span>
            <span style={{ fontFamily: inter, fontSize: 11, fontWeight: 600, color: GR500, letterSpacing: "0.12em", textTransform: "uppercase" }}>Amount</span>
          </div>

          {/* line items */}
          {LINE_ITEMS.map((row, i) => (
            <LineItem key={i} {...row} frame={frame} showDivider={i < LINE_ITEMS.length - 1} />
          ))}

          {/* total */}
          <div style={{ borderTop: "1.5px solid rgba(37,99,235,0.3)", marginTop: 10, paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: totalP, transform: `translateY(${(1 - totalP) * 12}px)` }}>
            <span style={{ fontFamily: inter, fontSize: 24, fontWeight: 800, color: NAVY, letterSpacing: "-0.02em" }}>Total</span>
            <span style={{ fontFamily: inter, fontSize: 30, fontWeight: 800, color: NAVY, letterSpacing: "-0.025em" }}>Rs. 17,750</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
