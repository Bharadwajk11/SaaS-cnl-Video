import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { inter } from "../components/shared/fonts";

// ═══════════════════════════════════════════════════════════════
// LAYOUT  (1920 × 1080)
// ═══════════════════════════════════════════════════════════════
const W = 1920;
const H = 1080;
const SIDEBAR_W = 240;
const CX = 925;
const CY = 540;
const HUB_R = 134;
const CW = 404;
const CH = 152;

// ═══════════════════════════════════════════════════════════════
// COLORS
// ═══════════════════════════════════════════════════════════════
const NAVY = "#0f1f44";
const BLUE = "#2563eb";
const MUTED = "#7184a6";

// ═══════════════════════════════════════════════════════════════
// EASING / PROGRESS
// ═══════════════════════════════════════════════════════════════
const clamp = (t: number) => Math.max(0, Math.min(1, t));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp(t), 3);

// ═══════════════════════════════════════════════════════════════
// ROTATING SPIRAL PATH (Archimedean, centered in 540×540 viewBox)
// ═══════════════════════════════════════════════════════════════
const SPIRAL_D = (() => {
  const cx = 270, cy = 270, turns = 3.4, startR = 60, endR = 252, pts = 240;
  const total = turns * 2 * Math.PI;
  let d = "";
  for (let i = 0; i <= pts; i++) {
    const t = i / pts;
    const a = t * total;
    const r = startR + (endR - startR) * t;
    const x = cx + r * Math.cos(a);
    const y = cy + r * Math.sin(a);
    d += i === 0 ? `M${x.toFixed(1)},${y.toFixed(1)}` : ` L${x.toFixed(1)},${y.toFixed(1)}`;
  }
  return d;
})();

// ═══════════════════════════════════════════════════════════════
// CARD DATA
// ═══════════════════════════════════════════════════════════════
type LogoType = "gst" | "tally" | "excel" | "paytm" | "amazon" | "hdfc";
type CardPos = "top-left" | "top-right" | "mid-left" | "mid-right" | "bot-left" | "bot-right";

interface CardDef {
  id: number;
  titleLines: string[];
  subtitle: string;
  logo: LogoType;
  cx: number;
  cy: number;
  pos: CardPos;
  startFrame: number;
}

const CARDS: CardDef[] = [
  { id: 0, titleLines: ["GST Return", "Failed"], subtitle: "GSTR-3B filing unsuccessful", logo: "gst", cx: 488, cy: 212, pos: "top-left", startFrame: 16 },
  { id: 1, titleLines: ["Data Not", "Syncing"], subtitle: "Tally data mismatch", logo: "tally", cx: 1362, cy: 212, pos: "top-right", startFrame: 24 },
  { id: 2, titleLines: ["Manual Excel", "Errors"], subtitle: "Reports not accurate", logo: "excel", cx: 488, cy: 540, pos: "mid-left", startFrame: 32 },
  { id: 3, titleLines: ["Payment", "Pending"], subtitle: "3 Payments pending", logo: "paytm", cx: 1362, cy: 540, pos: "mid-right", startFrame: 40 },
  { id: 4, titleLines: ["Low Stock", "Alert"], subtitle: "12 items below reorder level", logo: "amazon", cx: 488, cy: 868, pos: "bot-left", startFrame: 48 },
  { id: 5, titleLines: ["Bank", "Reconciliation Error"], subtitle: "3 transactions to reconcile", logo: "hdfc", cx: 1362, cy: 868, pos: "bot-right", startFrame: 56 },
];

const CARD_3D: Record<CardPos, { rX: number; rY: number; tX: number; tY: number }> = {
  "top-left":  { rX: -20, rY:  16, tX: -30, tY: -40 },
  "top-right": { rX: -20, rY: -16, tX:  30, tY: -40 },
  "mid-left":  { rX:   0, rY:  24, tX: -54, tY:   0 },
  "mid-right": { rX:   0, rY: -24, tX:  54, tY:   0 },
  "bot-left":  { rX:  20, rY:  16, tX: -30, tY:  40 },
  "bot-right": { rX:  20, rY: -16, tX:  30, tY:  40 },
};

// ═══════════════════════════════════════════════════════════════
// CONNECTOR GEOMETRY (rect card edge → circular hub edge)
// ═══════════════════════════════════════════════════════════════
function getConnector(cardCx: number, cardCy: number) {
  const dx = CX - cardCx, dy = CY - cardCy;
  const dist = Math.hypot(dx, dy);
  const nx = dx / dist, ny = dy / dist;
  const hw = CW / 2, hh = CH / 2;
  let t = Infinity;
  if (Math.abs(nx) > 1e-4) { const tt = (nx > 0 ? hw : -hw) / nx; if (tt > 0 && Math.abs(ny * tt) <= hh + 1) t = Math.min(t, tt); }
  if (Math.abs(ny) > 1e-4) { const tt = (ny > 0 ? hh : -hh) / ny; if (tt > 0 && Math.abs(nx * tt) <= hw + 1) t = Math.min(t, tt); }
  if (!isFinite(t)) t = hw;
  const sx = cardCx + nx * t, sy = cardCy + ny * t;
  const ex = CX - nx * HUB_R, ey = CY - ny * HUB_R;
  const len = Math.hypot(ex - sx, ey - sy);
  return { sx, sy, ex, ey, len };
}

// ═══════════════════════════════════════════════════════════════
// LOGOS — inside frosted white circle
// ═══════════════════════════════════════════════════════════════
const circleStyle: React.CSSProperties = {
  width: 86, height: 86, borderRadius: "50%",
  background: "rgba(255,255,255,0.94)",
  border: "1px solid rgba(255,255,255,0.95)",
  boxShadow: "0 6px 18px rgba(90,120,200,0.14), inset 0 1px 0 rgba(255,255,255,1)",
  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
};

const GSTLogo: React.FC = () => (
  <div style={circleStyle}>
    <svg width="60" height="46" viewBox="0 0 80 58">
      <text x="40" y="34" textAnchor="middle" fontFamily="Arial Black,sans-serif" fontSize="29" fontWeight="900" fill="#16357d">GST</text>
      <path d="M16 42 Q40 54 64 42" stroke="#2e9e5b" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <path d="M58 39 L65 42 L59 47" stroke="#e8821e" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

const TallyLogo: React.FC = () => (
  <div style={circleStyle}>
    <svg width="64" height="34" viewBox="0 0 84 40">
      <text x="4" y="28" fontFamily="Georgia,'Times New Roman',serif" fontStyle="italic" fontWeight="700" fontSize="27" fill="#c0392b">Tally</text>
      <path d="M6 33 Q40 40 78 31" stroke="#c0392b" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  </div>
);

const ExcelLogo: React.FC = () => (
  <div style={circleStyle}>
    <div style={{
      width: 52, height: 52, borderRadius: 11,
      background: "linear-gradient(145deg,#21a366,#107c41)",
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: "0 3px 10px rgba(16,124,65,0.3)",
    }}>
      <svg width="30" height="34" viewBox="0 0 30 34">
        <rect x="0" y="6" width="30" height="22" rx="2" fill="rgba(255,255,255,0.16)" />
        <text x="15" y="25" textAnchor="middle" fontFamily="Arial Black,sans-serif" fontSize="22" fontWeight="900" fill="white">X</text>
      </svg>
    </div>
  </div>
);

const PaytmLogo: React.FC = () => (
  <div style={circleStyle}>
    <svg width="68" height="30" viewBox="0 0 92 36">
      <text x="2" y="27" fontFamily="Arial,sans-serif" fontSize="25" fontWeight="800">
        <tspan fill="#00b9f1">Pay</tspan>
        <tspan fill="#002970">tm</tspan>
      </text>
    </svg>
  </div>
);

const AmazonLogo: React.FC = () => (
  <div style={circleStyle}>
    <svg width="68" height="40" viewBox="0 0 90 50">
      <text x="2" y="26" fontFamily="'Helvetica Neue',Arial,sans-serif" fontSize="23" fontWeight="700" fill="#232f3e">amazon</text>
      <path d="M6 36 Q45 54 84 36" stroke="#ff9900" strokeWidth="3.6" fill="none" strokeLinecap="round" />
      <path d="M77 33 L84 36 L79 41" stroke="#ff9900" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </div>
);

const HDFCLogo: React.FC = () => (
  <div style={circleStyle}>
    <svg width="66" height="44" viewBox="0 0 84 50">
      {/* HDFC mark: red + blue square */}
      <rect x="2" y="10" width="26" height="26" rx="2" fill="#ed232a" />
      <rect x="9" y="17" width="12" height="12" fill="#fff" />
      <rect x="13" y="21" width="9" height="9" fill="#004c8f" />
      <text x="34" y="24" fontFamily="Arial Black,sans-serif" fontSize="13" fontWeight="900" fill="#004c8f">HDFC</text>
      <text x="34" y="37" fontFamily="Arial,sans-serif" fontSize="9" fontWeight="700" fill="#ed232a" letterSpacing="1">BANK</text>
    </svg>
  </div>
);

const LOGOS: Record<LogoType, React.FC> = {
  gst: GSTLogo, tally: TallyLogo, excel: ExcelLogo,
  paytm: PaytmLogo, amazon: AmazonLogo, hdfc: HDFCLogo,
};

// ═══════════════════════════════════════════════════════════════
// FACTORY ICON
// ═══════════════════════════════════════════════════════════════
const FactoryIcon: React.FC = () => (
  <svg width="128" height="128" viewBox="0 0 100 100" fill="none">
    <rect x="10" y="52" width="80" height="42" rx="4" fill="#2563eb" />
    <rect x="16" y="42" width="68" height="14" rx="2" fill="#1d4ed8" />
    <rect x="20" y="16" width="14" height="30" rx="3" fill="#1d4ed8" />
    <rect x="44" y="24" width="13" height="22" rx="3" fill="#1d4ed8" />
    <rect x="18" y="60" width="16" height="18" rx="3" fill="white" fillOpacity="0.94" />
    <rect x="42" y="60" width="16" height="18" rx="3" fill="white" fillOpacity="0.94" />
    <rect x="66" y="60" width="16" height="18" rx="3" fill="white" fillOpacity="0.94" />
    <ellipse cx="27" cy="10" rx="6" ry="7.5" fill="#93c5fd" fillOpacity="0.75" />
    <ellipse cx="37" cy="5" rx="4.5" ry="6" fill="#bfdbfe" fillOpacity="0.52" />
    <ellipse cx="50" cy="18" rx="5.5" ry="7" fill="#93c5fd" fillOpacity="0.68" />
    <ellipse cx="60" cy="12" rx="4" ry="5" fill="#bfdbfe" fillOpacity="0.46" />
  </svg>
);

// ═══════════════════════════════════════════════════════════════
// ALERT BADGE
// ═══════════════════════════════════════════════════════════════
const AlertBadge: React.FC<{ frame: number; triggerFrame: number; fps: number }> = ({ frame, triggerFrame, fps }) => {
  const relF = frame - triggerFrame;
  const prog = spring({ frame: relF, fps, config: { mass: 0.36, stiffness: 225, damping: 11 } });
  const scale = relF < 0 ? 0 : prog;
  const ringProg = interpolate(Math.max(0, relF), [4, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ringScale = interpolate(ringProg, [0, 1], [1, 2.0]);
  const ringOpacity = interpolate(ringProg, [0, 0.25, 1], [0, 0.5, 0]);
  return (
    <div style={{ position: "relative", width: 34, height: 34, flexShrink: 0 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "2px solid #ef4444", transform: `scale(${ringScale})`, opacity: ringOpacity }} />
      <div style={{
        width: 34, height: 34, borderRadius: "50%",
        background: "linear-gradient(145deg,#f87171,#ef4444)",
        display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${scale})`,
        boxShadow: "0 4px 14px rgba(239,68,68,0.45), inset 0 1px 0 rgba(255,190,190,0.5)",
      }}>
        <span style={{ color: "white", fontSize: 19, fontWeight: 900, lineHeight: 1, marginTop: -1 }}>!</span>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// GLASS ALERT CARD (3D entrance + idle float)
// ═══════════════════════════════════════════════════════════════
const AlertCard: React.FC<{ card: CardDef; frame: number; fps: number }> = ({ card, frame, fps }) => {
  const relF = frame - card.startFrame;
  const cfg = CARD_3D[card.pos];
  const cardSpr = spring({ frame: relF, fps, config: { mass: 0.56, stiffness: 122, damping: 14 } });
  const rX = interpolate(cardSpr, [0, 1], [cfg.rX, 0]);
  const rY = interpolate(cardSpr, [0, 1], [cfg.rY, 0]);
  const tX = interpolate(cardSpr, [0, 1], [cfg.tX, 0]);
  const tY = interpolate(cardSpr, [0, 1], [cfg.tY, 0]);
  const tZ = interpolate(cardSpr, [0, 1], [-260, 0]);
  const opacity = interpolate(Math.max(0, relF), [0, 9], [0, 1], { extrapolateRight: "clamp" });

  // idle float once landed
  const floatY = cardSpr * Math.sin((frame + card.id * 16) / 40) * 5;

  const logoSpr = spring({ frame: relF, fps, config: { mass: 0.46, stiffness: 148, damping: 13 } });
  const logoScale = interpolate(logoSpr, [0, 1], [0.7, 1.0]);
  const logoRot = interpolate(logoSpr, [0, 1], [-12, 0]);

  const Logo = LOGOS[card.logo];

  return (
    <div style={{
      position: "absolute",
      left: card.cx - CW / 2,
      top: card.cy - CH / 2,
      width: CW, height: CH,
      opacity,
      transform: `rotateX(${rX}deg) rotateY(${rY}deg) translate3d(${tX}px, ${tY + floatY}px, ${tZ}px)`,
      transformStyle: "preserve-3d",
      willChange: "transform,opacity",
    }}>
      <div style={{
        width: "100%", height: "100%",
        background: "rgba(255,255,255,0.55)",
        backdropFilter: "blur(22px)",
        WebkitBackdropFilter: "blur(22px)",
        borderRadius: 26,
        border: "1px solid rgba(255,255,255,0.75)",
        boxShadow: [
          "0 24px 56px rgba(80,115,200,0.16)",
          "0 8px 20px rgba(80,115,200,0.08)",
          "inset 0 2px 0 rgba(255,255,255,0.92)",
          "inset 0 -1px 0 rgba(255,255,255,0.32)",
        ].join(","),
        display: "flex", alignItems: "center", padding: "0 26px", gap: 22,
      }}>
        <div style={{ transform: `scale(${logoScale}) rotate(${logoRot}deg)`, transformOrigin: "center" }}>
          <Logo />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{ flex: 1, fontFamily: inter, fontSize: 23, fontWeight: 800, color: NAVY, lineHeight: 1.18, letterSpacing: "-0.02em" }}>
              {card.titleLines.map((ln, i) => <div key={i}>{ln}</div>)}
            </div>
            <AlertBadge frame={frame} triggerFrame={card.startFrame + 4} fps={fps} />
          </div>
          <div style={{ fontFamily: inter, fontSize: 14, fontWeight: 400, color: MUTED, marginTop: 8, lineHeight: 1.4 }}>
            {card.subtitle}
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// CONNECTORS — blue dotted, shoot toward hub + end dots
// ═══════════════════════════════════════════════════════════════
const ConnectorLines: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => (
  <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 2 }} viewBox={`0 0 ${W} ${H}`}>
    {CARDS.map((card) => {
      const { sx, sy, ex, ey } = getConnector(card.cx, card.cy);
      const relF = frame - card.startFrame;
      const p = spring({ frame: relF, fps, config: { mass: 0.5, stiffness: 100, damping: 16 } });
      const alpha = interpolate(Math.max(0, relF), [0, 6], [0, 1], { extrapolateRight: "clamp" });
      const curEx = sx + (ex - sx) * p;
      const curEy = sy + (ey - sy) * p;
      const dotS = interpolate(p, [0.1, 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const endDotS = interpolate(p, [0.75, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      return (
        <g key={card.id} opacity={alpha}>
          <line x1={sx} y1={sy} x2={curEx} y2={curEy}
            stroke={BLUE} strokeWidth={2.4} strokeDasharray="0.5 9"
            strokeLinecap="round" opacity={0.55} />
          <circle cx={sx} cy={sy} r={5.5 * dotS} fill={BLUE} />
          <circle cx={ex} cy={ey} r={5 * endDotS} fill={BLUE} opacity={0.85} />
        </g>
      );
    })}
  </svg>
);

// ═══════════════════════════════════════════════════════════════
// CENTER HUB — frosted circle + rotating spiral + radar rings
// ═══════════════════════════════════════════════════════════════
const CenterHub: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const hubSpr = spring({ frame, fps, config: { mass: 0.5, stiffness: 150, damping: 14 } });
  const breath = 1 + Math.sin(Math.max(0, frame - 22) * 0.04) * 0.012;
  const hubScale = hubSpr * (frame > 22 ? breath : 1);

  const sysAlpha = interpolate(frame, [4, 30], [0, 1], { extrapolateRight: "clamp" });

  // entrance ripples
  const r1p = interpolate(frame, [0, 80], [0, 1], { extrapolateRight: "clamp" });
  const r2p = interpolate(Math.max(0, frame - 18), [0, 80], [0, 1], { extrapolateRight: "clamp" });

  // orbiting dots
  const orbitDots = [0, 1, 2].map((i) => {
    const ang = (frame * 0.9 + i * 120) * (Math.PI / 180);
    const rr = 196;
    return { x: CX + rr * Math.cos(ang), y: CY + rr * Math.sin(ang) };
  });

  return (
    <>
      {/* Soft glow + ripple rings */}
      <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 1 }} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={CX} cy={CY} r={340} fill="url(#hubGlow)" opacity={hubSpr} />
        {/* entrance ripples */}
        <circle cx={CX} cy={CY} r={HUB_R * interpolate(r1p, [0, 1], [1, 2.0])} fill="none" stroke="#3b82f6" strokeWidth={2} opacity={interpolate(r1p, [0, 0.1, 1], [0, 0.4, 0])} />
        <circle cx={CX} cy={CY} r={HUB_R * interpolate(r2p, [0, 1], [1, 2.5])} fill="none" stroke="#93c5fd" strokeWidth={1.5} opacity={interpolate(r2p, [0, 0.1, 1], [0, 0.26, 0])} />
        {/* static faint concentric radar rings */}
        <g opacity={sysAlpha}>
          <circle cx={CX} cy={CY} r={172} fill="none" stroke="rgba(91,140,255,0.16)" strokeWidth={1.5} />
          <circle cx={CX} cy={CY} r={216} fill="none" stroke="rgba(91,140,255,0.10)" strokeWidth={1.5} />
          <circle cx={CX} cy={CY} r={262} fill="none" stroke="rgba(91,140,255,0.07)" strokeWidth={1.5} />
        </g>
        {/* orbiting dots */}
        <g opacity={sysAlpha}>
          {orbitDots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={4} fill="#3b82f6" opacity={0.5} />
          ))}
        </g>
      </svg>

      {/* Rotating SPIRAL */}
      <svg
        width="540" height="540" viewBox="0 0 540 540"
        style={{
          position: "absolute", left: CX - 270, top: CY - 270,
          transform: `rotate(${frame * 0.55}deg)`,
          transformOrigin: "center center",
          opacity: sysAlpha * 0.9, pointerEvents: "none", zIndex: 1,
        }}
      >
        <path d={SPIRAL_D} fill="none" stroke="rgba(91,140,255,0.18)" strokeWidth={2} strokeLinecap="round" />
      </svg>

      {/* Rotating dashed ring (outer, counter-rotates) */}
      <svg
        width="500" height="500" viewBox="0 0 500 500"
        style={{
          position: "absolute", left: CX - 250, top: CY - 250,
          transform: `rotate(${-frame * 0.38}deg)`,
          transformOrigin: "center center",
          opacity: sysAlpha, pointerEvents: "none", zIndex: 1,
        }}
      >
        <circle cx="250" cy="250" r="236" fill="none" stroke="rgba(59,130,246,0.28)" strokeWidth="2" strokeDasharray="2 14" strokeLinecap="round" />
      </svg>

      {/* Rotating dashed ring (inner) */}
      <svg
        width="380" height="380" viewBox="0 0 380 380"
        style={{
          position: "absolute", left: CX - 190, top: CY - 190,
          transform: `rotate(${frame * 0.8}deg)`,
          transformOrigin: "center center",
          opacity: sysAlpha, pointerEvents: "none", zIndex: 1,
        }}
      >
        <circle cx="190" cy="190" r="178" fill="none" stroke="rgba(59,130,246,0.22)" strokeWidth="2" strokeDasharray="3 12" strokeLinecap="round" />
      </svg>

      {/* Frosted hub circle */}
      <div style={{
        position: "absolute",
        left: CX - HUB_R, top: CY - HUB_R,
        width: HUB_R * 2, height: HUB_R * 2,
        borderRadius: "50%",
        background: "linear-gradient(160deg, rgba(255,255,255,0.96) 0%, rgba(244,249,255,0.9) 100%)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.95)",
        boxShadow: [
          "0 36px 90px rgba(59,130,246,0.20)",
          "0 12px 34px rgba(0,0,0,0.07)",
          "0 0 0 8px rgba(255,255,255,0.5)",
          "inset 0 2px 0 rgba(255,255,255,1)",
        ].join(","),
        display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${hubScale})`,
        transformOrigin: "center",
        zIndex: 3,
        willChange: "transform",
      }}>
        <FactoryIcon />
      </div>
    </>
  );
};

// ═══════════════════════════════════════════════════════════════
// LEFT SIDEBAR (glass)
// ═══════════════════════════════════════════════════════════════
const NAV_ITEMS = [
  { label: "Dashboard",   active: true,  d: "M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" },
  { label: "Sales",       active: false, d: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" },
  { label: "Purchase",    active: false, d: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" },
  { label: "Receivables", active: false, d: "M12 22V12m0 0l-4 4m4-4l4 4M20 5H4a1 1 0 00-1 1v3a1 1 0 001 1h16a1 1 0 001-1V6a1 1 0 00-1-1z" },
  { label: "Payables",    active: false, d: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
  { label: "Cash / Bank", active: false, d: "M3 6l3 1m0 0l-3 9a5 5 0 006.9 4.9M6 7l3 9M18 7l3-1m-3 1l-3 9a5 5 0 006.9 4.9M18 7l-6-2m0-2v2m0 16V5" },
  { label: "Inventory",   active: false, d: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { label: "Reports",     active: false, d: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { label: "Settings",    active: false, d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z" },
];

const LeftSidebar: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const spr = spring({ frame, fps, config: { mass: 0.5, stiffness: 132, damping: 18 } });
  const tx = interpolate(spr, [0, 1], [-SIDEBAR_W * 0.5, 0]);
  // Ghosted background layer — just a hint (matches right-side panels)
  const alpha = interpolate(spr, [0, 0.5], [0, 0.5], { extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: SIDEBAR_W, height: "100%", transform: `translateX(${tx}px)`, opacity: alpha, zIndex: 4, pointerEvents: "none" }}>
      <div style={{
        width: "100%", height: "100%",
        background: "rgba(255,255,255,0.18)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRight: "1px solid rgba(255,255,255,0.32)",
      }}>
        <div style={{ padding: "30px 24px 20px" }}>
          <div style={{ fontFamily: inter, fontSize: 28, fontWeight: 800, color: "#3a558f", letterSpacing: "-0.03em" }}>C&L</div>
          <div style={{ fontFamily: inter, fontSize: 11.5, fontWeight: 400, color: "#aab6cc", marginTop: 2 }}>Accounts Book</div>
        </div>
        <div style={{ padding: "0 14px" }}>
          {NAV_ITEMS.map((item, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "11px 14px", marginBottom: 4, borderRadius: 12,
              background: item.active ? "rgba(255,255,255,0.45)" : "transparent",
              border: item.active ? "1px solid rgba(255,255,255,0.5)" : "1px solid transparent",
            }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke={item.active ? "#6f8bc4" : "#aeb9cc"} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.d} />
              </svg>
              <span style={{ fontFamily: inter, fontSize: 13, fontWeight: item.active ? 600 : 500, color: item.active ? "#6f8bc4" : "#a3aec2" }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// GHOSTED RIGHT ANALYTICS (translucent floating depth)
// ═══════════════════════════════════════════════════════════════
const GhostAnalytics: React.FC<{ frame: number }> = ({ frame }) => {
  const alpha = interpolate(frame, [10, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const panel: React.CSSProperties = {
    position: "absolute",
    background: "rgba(255,255,255,0.34)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",
    borderRadius: 18,
    border: "1px solid rgba(255,255,255,0.5)",
    boxShadow: "0 16px 40px rgba(90,120,200,0.06)",
    padding: "16px 18px",
  };
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 4, opacity: alpha * 0.62, pointerEvents: "none" }}>
      {/* Receivables */}
      <div style={{ ...panel, right: 40, top: 120, width: 230 }}>
        <div style={{ fontFamily: inter, fontSize: 10, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Receivables</div>
        <div style={{ fontFamily: inter, fontSize: 24, fontWeight: 800, color: NAVY, marginTop: 6 }}>₹ 1,250,000</div>
        <div style={{ fontFamily: inter, fontSize: 11, color: "#16a34a", marginTop: 4 }}>↗ 5.2% from last week</div>
      </div>
      {/* Cash Flow donut */}
      <div style={{ ...panel, right: 40, top: 300, width: 230 }}>
        <div style={{ fontFamily: inter, fontSize: 10, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, marginBottom: 8 }}>Cash Flow</div>
        <svg width="120" height="100" viewBox="0 0 120 100">
          <circle cx="56" cy="50" r="34" fill="none" stroke="#e2e8f0" strokeWidth="16" />
          <circle cx="56" cy="50" r="34" fill="none" stroke="#3b82f6" strokeWidth="16" strokeDasharray="128 214" strokeDashoffset="54" transform="rotate(-90 56 50)" />
          <circle cx="56" cy="50" r="34" fill="none" stroke="#bfdbfe" strokeWidth="16" strokeDasharray="86 214" strokeDashoffset="-75" transform="rotate(-90 56 50)" />
          <circle cx="98" cy="36" r="4" fill="#3b82f6" /><text x="105" y="40" fontFamily={inter} fontSize="9" fill="#64748b">Inflow</text>
          <circle cx="98" cy="56" r="4" fill="#bfdbfe" /><text x="105" y="60" fontFamily={inter} fontSize="9" fill="#94a3b8">Outflow</text>
        </svg>
      </div>
      {/* Payables */}
      <div style={{ ...panel, right: 40, top: 560, width: 230 }}>
        <div style={{ fontFamily: inter, fontSize: 10, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Payables</div>
        <div style={{ fontFamily: inter, fontSize: 24, fontWeight: 800, color: NAVY, marginTop: 6 }}>₹ 980,000</div>
        <div style={{ fontFamily: inter, fontSize: 11, color: "#ea580c", marginTop: 4 }}>↗ 3.1% from last week</div>
      </div>
      {/* Bar chart */}
      <div style={{ ...panel, right: 40, top: 740, width: 230 }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 72 }}>
          {[40, 58, 32, 74, 50, 78, 45, 62].map((h, i) => (
            <div key={i} style={{ flex: 1, height: h, background: i === 5 ? "#3b82f6" : i === 6 ? "#93c5fd" : "#dbeafe", borderRadius: "4px 4px 0 0" }} />
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// BACKGROUND (gradient + dots + ghosted area chart)
// ═══════════════════════════════════════════════════════════════
const Background: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(158deg,#eef3ff 0%,#e8eeff 40%,#f2f6ff 70%,#f6f9ff 100%)" }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle,#b3c4e6 1.3px,transparent 1.3px)", backgroundSize: "30px 30px", opacity: 0.22 }} />
    {/* ghosted dashboard area chart at bottom */}
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, opacity: 0.05, pointerEvents: "none" }}>
      <path d="M0 880 C 300 820, 520 900, 760 840 S 1280 760, 1560 800 S 1860 760, 1920 770 L 1920 1080 L 0 1080 Z" fill="#3b82f6" />
      <path d="M0 940 C 320 900, 560 960, 820 910 S 1320 850, 1600 880 L 1920 870 L 1920 1080 L 0 1080 Z" fill="#1d4ed8" />
    </svg>
    <div style={{ position: "absolute", left: CX - 420, top: CY - 370, width: 840, height: 740, borderRadius: "50%", background: "radial-gradient(ellipse,rgba(255,255,255,0.6) 0%,transparent 66%)", filter: "blur(40px)", pointerEvents: "none" }} />
  </AbsoluteFill>
);

// ═══════════════════════════════════════════════════════════════
// MAIN COMPOSITION (96 frames @ 30fps)
// ═══════════════════════════════════════════════════════════════
export const CLDashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const camScale = interpolate(easeOutCubic(clamp(frame / 60)), [0, 1], [1.07, 1.0]);
  const sceneAlpha = interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: inter, opacity: sceneAlpha, transform: `scale(${camScale})`, transformOrigin: "center center" }}>
      <Background />
      <GhostAnalytics frame={frame} />
      <LeftSidebar frame={frame} fps={fps} />
      <ConnectorLines frame={frame} fps={fps} />
      <CenterHub frame={frame} fps={fps} />
      {/* 3D card stage */}
      <div style={{ position: "absolute", inset: 0, perspective: "1700px", perspectiveOrigin: "50% 48%", zIndex: 6 }}>
        {CARDS.map((card) => (
          <AlertCard key={card.id} card={card} frame={frame} fps={fps} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
