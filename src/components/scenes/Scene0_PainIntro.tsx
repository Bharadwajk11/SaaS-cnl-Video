import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { inter } from "../shared/fonts";

// ═══════════════════════════════════════════════════════════════
// EASING
// ═══════════════════════════════════════════════════════════════
const clamp = (t: number) => Math.max(0, Math.min(1, t));
const easeOutExpo = (t: number): number => {
  const c = clamp(t);
  return c === 1 ? 1 : 1 - Math.pow(2, -10 * c);
};
const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp(t), 3);
const easeOutBack = (t: number): number => {
  const c = clamp(t);
  const s = 1.70158 * 1.05;
  return 1 + (s + 1) * Math.pow(c - 1, 3) + s * Math.pow(c - 1, 2);
};
const prog = (frame: number, start: number, end: number): number =>
  clamp((frame - start) / (end - start));

// ═══════════════════════════════════════════════════════════════
// COLORS
// ═══════════════════════════════════════════════════════════════
const NAVY = "#0b1733";
const BLUE = "#2563eb";
const MUTED = "#7787a3";

// ═══════════════════════════════════════════════════════════════
// CARD ICONS — large, polished
// ═══════════════════════════════════════════════════════════════
const MessyIcon: React.FC = () => (
  <svg width="118" height="112" viewBox="0 0 118 112" fill="none">
    {/* paper stack, slightly tilted */}
    <g transform="rotate(-5 52 50)">
      <rect x="26" y="14" width="50" height="64" rx="8" fill="#f3d9dc" stroke="#ecbcc0" strokeWidth="1.6" />
      <rect x="22" y="8" width="50" height="64" rx="8" fill="#fcecee" stroke="#f3cace" strokeWidth="1.6" />
      <rect x="31" y="22" width="32" height="4" rx="2" fill="#dc9197" />
      <rect x="31" y="33" width="25" height="4" rx="2" fill="#e4a8ad" />
      <rect x="31" y="44" width="28" height="4" rx="2" fill="#ecbfc3" />
    </g>
    {/* tangled thread knot */}
    <g stroke="#222d4d" strokeWidth="2.6" fill="none" strokeLinecap="round" opacity="0.94">
      <ellipse cx="70" cy="62" rx="20" ry="12" transform="rotate(24 70 62)" />
      <ellipse cx="70" cy="62" rx="20" ry="12" transform="rotate(-22 70 62)" />
      <ellipse cx="70" cy="62" rx="19" ry="11" transform="rotate(68 70 62)" />
      <ellipse cx="70" cy="62" rx="17" ry="9" transform="rotate(-58 70 62)" />
    </g>
    {/* red ✕ badge */}
    <circle cx="92" cy="82" r="15" fill="#ef4444" stroke="white" strokeWidth="3.4" />
    <path d="M87 77l10 10M97 77l-10 10" stroke="white" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

const LawIcon: React.FC = () => (
  <svg width="118" height="112" viewBox="0 0 118 112" fill="none">
    <defs>
      <linearGradient id="lawBeam" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>
    {/* base */}
    <rect x="40" y="86" width="38" height="6" rx="3" fill="#1d4ed8" />
    <rect x="55" y="30" width="8" height="58" rx="4" fill="#1d4ed8" />
    {/* top knob */}
    <circle cx="59" cy="26" r="7" fill="url(#lawBeam)" />
    {/* beam */}
    <rect x="20" y="30" width="78" height="6" rx="3" fill="url(#lawBeam)" transform="rotate(-4 59 33)" />
    {/* left pan */}
    <line x1="28" y1="33" x2="28" y2="28" stroke="#1d4ed8" strokeWidth="2" />
    <path d="M14 50 a14 9 0 0 0 28 0 Z" fill="#c2d6fb" stroke="#2563eb" strokeWidth="2" />
    <line x1="28" y1="33" x2="14" y2="50" stroke="#3b82f6" strokeWidth="1.6" />
    <line x1="28" y1="33" x2="42" y2="50" stroke="#3b82f6" strokeWidth="1.6" />
    {/* right pan */}
    <line x1="90" y1="27" x2="90" y2="22" stroke="#1d4ed8" strokeWidth="2" />
    <path d="M76 44 a14 9 0 0 0 28 0 Z" fill="#dbe7fd" stroke="#2563eb" strokeWidth="2" />
    <line x1="90" y1="27" x2="76" y2="44" stroke="#3b82f6" strokeWidth="1.6" />
    <line x1="90" y1="27" x2="104" y2="44" stroke="#3b82f6" strokeWidth="1.6" />
    {/* blue ✓ badge */}
    <circle cx="92" cy="84" r="15" fill="#2563eb" stroke="white" strokeWidth="3.4" />
    <path d="M85 84.5l5 5 9-10" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

const GstIcon: React.FC = () => (
  <svg width="128" height="112" viewBox="0 0 128 112" fill="none">
    {/* document */}
    <rect x="14" y="20" width="52" height="66" rx="8" fill="#eef5ff" stroke="#c9ddff" strokeWidth="1.8" />
    <path d="M54 20 L66 32 H58 a4 4 0 0 1 -4 -4 Z" fill="#c9ddff" />
    <text x="24" y="50" fontFamily={inter} fontSize="18" fontWeight="800" fill="#2563eb">GST</text>
    <rect x="24" y="58" width="32" height="3.6" rx="1.8" fill="#a3c3f2" />
    <rect x="24" y="67" width="25" height="3.6" rx="1.8" fill="#c0d6f6" />
    <rect x="24" y="76" width="28" height="3.6" rx="1.8" fill="#d2e2f9" />
    {/* multi-color donut */}
    <g transform="translate(98 52)">
      <circle r="20" fill="none" stroke="#e6eef8" strokeWidth="8.5" />
      <circle r="20" fill="none" stroke="#20c997" strokeWidth="8.5"
        strokeDasharray="126" strokeDashoffset="42" transform="rotate(-90)" strokeLinecap="round" />
      <circle r="20" fill="none" stroke="#34d399" strokeWidth="8.5"
        strokeDasharray="126" strokeDashoffset="92" transform="rotate(58)" strokeLinecap="round" />
      <circle r="20" fill="none" stroke="#4e9bf5" strokeWidth="8.5"
        strokeDasharray="126" strokeDashoffset="108" transform="rotate(168)" strokeLinecap="round" />
    </g>
  </svg>
);

const GrowthIcon: React.FC = () => (
  <svg width="118" height="112" viewBox="0 0 118 112" fill="none">
    <defs>
      <linearGradient id="growthBar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#9b80f8" />
        <stop offset="100%" stopColor="#6d4ee0" />
      </linearGradient>
    </defs>
    <rect x="26" y="58" width="17" height="30" rx="4" fill="url(#growthBar)" opacity="0.74" />
    <rect x="50" y="44" width="17" height="44" rx="4" fill="url(#growthBar)" opacity="0.88" />
    <rect x="74" y="28" width="17" height="60" rx="4" fill="url(#growthBar)" />
    {/* trend arrow */}
    <path d="M24 50 L48 34 L66 42 L94 16" stroke="#6d28d9" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M84 14 L96 14 L96 26" stroke="#6d28d9" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

// ═══════════════════════════════════════════════════════════════
// CARD CONFIG
// ═══════════════════════════════════════════════════════════════
interface CardCfg {
  title: string;
  lines: string[];
  left: number;
  top: number;
  width: number;
  height: number;
  tint: string;
  edge: string;
  glow: string;
  delay: number;
  fromX: number;
  fromY: number;
  hero?: boolean;
  icon: React.ReactNode;
}

const CARD_W = 330;
const CARDS: CardCfg[] = [
  {
    title: "Messy Accounts",
    lines: ["Scattered data, manual", "entries, and spreadsheets", "slowing you down."],
    left: 150, top: 412, width: CARD_W, height: 348,
    tint: "linear-gradient(158deg, rgba(255,234,236,0.58) 0%, rgba(255,244,247,0.46) 100%)",
    edge: "rgba(255,206,210,0.7)",
    glow: "rgba(248,165,170,0.32)",
    delay: 54, fromX: -80, fromY: 38,
    icon: <MessyIcon />,
  },
  {
    title: "Complex Indian Laws",
    lines: ["GST, TDS, E-Invoicing,", "E-Way Bill and more — hard", "to keep up and stay compliant."],
    left: 580, top: 396, width: CARD_W, height: 376,
    tint: "linear-gradient(158deg, rgba(226,237,255,0.62) 0%, rgba(238,245,255,0.5) 100%)",
    edge: "rgba(196,219,255,0.78)",
    glow: "rgba(140,182,255,0.36)",
    delay: 61, fromX: 0, fromY: 66,
    icon: <LawIcon />,
  },
  {
    title: "GST Return Filing",
    lines: ["Return filing, validations,", "and notices causing delays", "and penalties."],
    left: 1010, top: 380, width: CARD_W, height: 398,
    tint: "linear-gradient(158deg, rgba(214,246,243,0.74) 0%, rgba(228,245,255,0.6) 100%)",
    edge: "rgba(158,228,222,0.9)",
    glow: "rgba(96,212,205,0.5)",
    delay: 68, fromX: 0, fromY: -60, hero: true,
    icon: <GstIcon />,
  },
  {
    title: "Growth Challenges",
    lines: ["Limited insights and reports", "making it difficult to scale", "with confidence."],
    left: 1440, top: 404, width: CARD_W, height: 360,
    tint: "linear-gradient(158deg, rgba(237,232,255,0.6) 0%, rgba(245,243,255,0.48) 100%)",
    edge: "rgba(212,201,255,0.74)",
    glow: "rgba(174,150,250,0.34)",
    delay: 75, fromX: 80, fromY: 34,
    icon: <GrowthIcon />,
  },
];

// chevron connector x-centers (between cards)
const CHEVRONS = [530, 960, 1390];

// ═══════════════════════════════════════════════════════════════
// MAIN COMPOSITION — 150 frames @ 30fps (5s)
// ═══════════════════════════════════════════════════════════════
export const Scene0_PainIntro: React.FC = () => {
  const frame = useCurrentFrame();

  // Cinematic dolly-out
  const dolly = easeOutCubic(prog(frame, 0, 125));
  const camScale = interpolate(dolly, [0, 1], [1.08, 1.0]);
  const camFloat = Math.sin(frame / 44) * 4;

  // Eyebrow
  const eyebrowP = easeOutExpo(prog(frame, 6, 30));

  // Headline word reveals (rise from blur)
  const word = (start: number) => {
    const p = easeOutExpo(prog(frame, start, start + 30));
    return {
      display: "inline-block",
      opacity: p,
      filter: `blur(${(1 - p) * 13}px)`,
      transform: `translateY(${(1 - p) * 44}px) scale(${0.91 + p * 0.09})`,
    } as React.CSSProperties;
  };

  // Subheadline + dots
  const subP = easeOutCubic(prog(frame, 38, 60));
  const dotsP = easeOutCubic(prog(frame, 50, 66));

  // Flowing ribbons
  const ribbonsP = easeOutCubic(prog(frame, 46, 96));
  const ribbonFlow = Math.sin(frame / 50) * 16;

  // Top arrow streak
  const streakLen = 1500;
  const streakP = easeOutCubic(prog(frame, 60, 132));
  const streakOffset = interpolate(streakP, [0, 1], [streakLen, 0]);
  const nodeP = easeOutCubic(prog(frame, 108, 126));

  // Hexagon badge
  const hexP = easeOutBack(prog(frame, 100, 134));
  const hexLin = easeOutCubic(prog(frame, 100, 128));
  const beamP = easeOutCubic(prog(frame, 96, 124));

  // Bottom pill
  const pillP = easeOutCubic(prog(frame, 112, 138));
  const pillY = interpolate(pillP, [0, 1], [26, 0]);

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: inter }}>
      {/* ═══════════════ DEEP BACKGROUND ═══════════════ */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(168deg, #eef3ff 0%, #e8eeff 40%, #f5f9ff 100%)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "radial-gradient(circle, #aac1e8 1.1px, transparent 1.1px)",
            backgroundSize: "32px 32px",
            opacity: 0.24,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: "20%",
            top: "26%",
            width: 1000,
            height: 760,
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(255,255,255,0.78) 0%, transparent 64%)",
            filter: "blur(46px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -90,
            width: 560,
            height: 560,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(186,212,255,0.34) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -120,
            bottom: -140,
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(198,220,255,0.3) 0%, transparent 70%)",
          }}
        />
      </AbsoluteFill>

      {/* Floating particles */}
      {[
        { x: 300, y: 250, s: 7, sp: 30, ph: 0 },
        { x: 1640, y: 320, s: 9, sp: 40, ph: 1 },
        { x: 1520, y: 780, s: 6, sp: 26, ph: 2 },
        { x: 380, y: 840, s: 8, sp: 34, ph: 3 },
        { x: 920, y: 200, s: 5, sp: 22, ph: 4 },
        { x: 1760, y: 580, s: 7, sp: 38, ph: 5 },
        { x: 180, y: 520, s: 6, sp: 28, ph: 6 },
      ].map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.x + Math.sin((frame + p.ph * 20) / p.sp) * 14,
            top: p.y + Math.cos((frame + p.ph * 20) / (p.sp * 1.3)) * 12,
            width: p.s,
            height: p.s,
            borderRadius: "50%",
            background: "rgba(150,185,255,0.5)",
            boxShadow: "0 0 12px rgba(150,185,255,0.6)",
            opacity: interpolate(easeOutCubic(prog(frame, 10, 50)), [0, 1], [0, 0.7]),
          }}
        />
      ))}

      {/* ═══════════════ CAMERA WRAPPER ═══════════════ */}
      <AbsoluteFill
        style={{
          transform: `scale(${camScale}) translateY(${camFloat}px)`,
          transformOrigin: "50% 48%",
        }}
      >
        {/* ── Flowing light ribbons (behind cards) ── */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 1,
            pointerEvents: "none",
            transform: `translateX(${ribbonFlow}px)`,
            opacity: ribbonsP,
          }}
        >
          <defs>
            <filter id="ribBlur" x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <linearGradient id="ribA" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="45%" stopColor="rgba(255,255,255,0.85)" />
              <stop offset="100%" stopColor="rgba(190,215,255,0)" />
            </linearGradient>
            <linearGradient id="ribB" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(170,200,255,0)" />
              <stop offset="50%" stopColor="rgba(150,190,255,0.6)" />
              <stop offset="100%" stopColor="rgba(150,190,255,0)" />
            </linearGradient>
          </defs>
          <g filter="url(#ribBlur)">
            <path d="M250 560 C 640 470, 1120 430, 1560 330 S 1880 270, 1980 250" stroke="url(#ribA)" strokeWidth="13" fill="none" strokeLinecap="round" />
            <path d="M300 600 C 700 520, 1180 470, 1600 360 S 1900 300, 2000 285" stroke="url(#ribB)" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M280 470 C 680 410, 1160 380, 1580 300 S 1860 250, 1960 235" stroke="url(#ribA)" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.7" />
            <path d="M340 640 C 760 560, 1220 520, 1620 410" stroke="url(#ribB)" strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.6" />
          </g>
        </svg>

        {/* ── Top energy arrow streak ── */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: "absolute", inset: 0, zIndex: 2, pointerEvents: "none" }}
        >
          <defs>
            <linearGradient id="streakGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(120,165,255,0)" />
              <stop offset="55%" stopColor="rgba(120,165,255,0.4)" />
              <stop offset="100%" stopColor="rgba(120,165,255,0.62)" />
            </linearGradient>
          </defs>
          <path
            d="M500 470 C 820 360, 1240 300, 1620 268 S 1850 250, 1890 240"
            fill="none"
            stroke="url(#streakGrad)"
            strokeWidth="2.2"
            strokeDasharray={streakLen}
            strokeDashoffset={streakOffset}
            strokeLinecap="round"
          />
          <g opacity={easeOutCubic(prog(frame, 122, 136))} transform="translate(1890 240)">
            <path d="M-15 -9 L0 0 L-15 9" fill="none" stroke="rgba(120,165,255,0.72)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* glowing node */}
          <circle cx="1300" cy="320" r="7" fill="rgba(255,255,255,0.95)" stroke="rgba(150,190,255,0.7)" strokeWidth="2" opacity={nodeP} />
        </svg>

        {/* ── Eyebrow tag ── */}
        <div
          style={{
            position: "absolute",
            top: 96,
            left: 0,
            right: 0,
            textAlign: "center",
            zIndex: 5,
            opacity: eyebrowP,
            transform: `translateY(${(1 - eyebrowP) * 14}px)`,
          }}
        >
          <span
            style={{
              fontFamily: inter,
              fontSize: 18,
              fontWeight: 700,
              color: BLUE,
              letterSpacing: "0.34em",
              textTransform: "uppercase",
            }}
          >
            For Businesses in India
          </span>
        </div>

        {/* ── Headline ── */}
        <div
          style={{
            position: "absolute",
            top: 128,
            left: 0,
            right: 0,
            textAlign: "center",
            lineHeight: 1.0,
            zIndex: 5,
          }}
        >
          <div style={{ fontFamily: inter, fontSize: 94, fontWeight: 800, color: NAVY, letterSpacing: "-0.035em" }}>
            <span style={word(10)}>Running</span>{" "}
            <span style={word(15)}>a</span>{" "}
            <span style={word(20)}>business</span>
          </div>
          <div style={{ fontFamily: inter, fontSize: 94, fontWeight: 800, letterSpacing: "-0.035em", marginTop: 6 }}>
            <span style={{ ...word(26), color: NAVY }}>in</span>{" "}
            <span style={{ ...word(31), color: BLUE }}>India?</span>
          </div>
        </div>

        {/* ── Subheadline ── */}
        <div
          style={{
            position: "absolute",
            top: 320,
            left: 0,
            right: 0,
            textAlign: "center",
            zIndex: 5,
            opacity: subP,
            transform: `translateY(${(1 - subP) * 12}px)`,
          }}
        >
          <span style={{ fontFamily: inter, fontSize: 24, fontWeight: 400, color: MUTED, letterSpacing: "-0.01em" }}>
            Tired of messy accounts, filing errors, and compliance stress?
          </span>
        </div>

        {/* ── Pagination dots ── */}
        <div
          style={{
            position: "absolute",
            top: 364,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            gap: 8,
            zIndex: 5,
            opacity: dotsP,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ width: i === 0 ? 36 : 22, height: 4, borderRadius: 2, background: i === 0 ? BLUE : "rgba(150,175,225,0.4)" }} />
          ))}
        </div>

        {/* ═══════════════ 3D CARD STAGE ═══════════════ */}
        <div style={{ position: "absolute", inset: 0, perspective: "1600px", perspectiveOrigin: "50% 45%", zIndex: 3 }}>
          {/* Chevron connectors */}
          {CHEVRONS.map((cx, i) => {
            const cP = easeOutCubic(prog(frame, 86 + i * 6, 104 + i * 6));
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: cx - 20,
                  top: 542,
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.88)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  border: "1px solid rgba(210,228,255,0.85)",
                  boxShadow: "0 5px 16px rgba(110,150,225,0.18), inset 0 1px 0 rgba(255,255,255,0.95)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: cP,
                  transform: `scale(${interpolate(cP, [0, 1], [0.55, 1])})`,
                  zIndex: 14,
                }}
              >
                <svg width="10" height="15" viewBox="0 0 10 15" fill="none">
                  <path d="M2 2L8 7.5l-6 5.5" stroke={BLUE} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            );
          })}

          {/* Cards */}
          {CARDS.map((c, i) => {
            const pBack = easeOutBack(prog(frame, c.delay, c.delay + 38));
            const pLin = easeOutCubic(prog(frame, c.delay, c.delay + 24));
            const pZ = easeOutCubic(prog(frame, c.delay, c.delay + 38));
            const tx = (1 - pBack) * c.fromX;
            const ty = (1 - pBack) * c.fromY;
            const tz = (1 - pZ) * -440;
            const floatY = pLin * Math.sin((frame + i * 18) / 40) * 5;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: c.left,
                  top: c.top,
                  width: c.width,
                  height: c.height,
                  borderRadius: 28,
                  background: c.tint,
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                  border: `1px solid ${c.edge}`,
                  boxShadow: [
                    `0 36px 80px ${c.glow}`,
                    "0 10px 30px rgba(80,115,200,0.1)",
                    "inset 0 2px 0 rgba(255,255,255,0.92)",
                    "inset 0 -1px 0 rgba(255,255,255,0.3)",
                  ].join(","),
                  opacity: pLin,
                  transform: `translate3d(${tx}px, ${ty + floatY}px, ${tz}px)`,
                  transformStyle: "preserve-3d",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: c.hero ? "46px 30px 34px" : "40px 30px 32px",
                  zIndex: c.hero ? 11 : 6,
                }}
              >
                <div style={{ marginBottom: 26 }}>{c.icon}</div>
                <div
                  style={{
                    fontFamily: inter,
                    fontSize: 25,
                    fontWeight: 800,
                    color: NAVY,
                    letterSpacing: "-0.022em",
                    textAlign: "center",
                    marginBottom: 14,
                  }}
                >
                  {c.title}
                </div>
                <div style={{ fontFamily: inter, fontSize: 15.5, fontWeight: 400, color: MUTED, textAlign: "center", lineHeight: 1.55 }}>
                  {c.lines.map((ln, j) => (
                    <div key={j}>{ln}</div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* ═══════════════ HEXAGON SOLUTION BADGE ═══════════════ */}
        <div
          style={{
            position: "absolute",
            left: 960 - 75,
            top: 720,
            width: 150,
            height: 92,
            background: "linear-gradient(to bottom, rgba(150,195,255,0.3) 0%, rgba(150,195,255,0) 100%)",
            clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)",
            opacity: beamP,
            pointerEvents: "none",
            zIndex: 4,
          }}
        />
        <div style={{ position: "absolute", left: 960, top: 814, transform: "translate(-50%, -50%)", opacity: hexLin, zIndex: 4 }}>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%,-50%)",
              width: 210,
              height: 210,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(140,185,255,0.32) 0%, transparent 64%)",
            }}
          />
          {[160, 118].map((d, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%,-50%)",
                width: d,
                height: d,
                borderRadius: "50%",
                border: "1.5px solid rgba(150,190,255,0.42)",
              }}
            />
          ))}
        </div>
        <div
          style={{
            position: "absolute",
            left: 960,
            top: 814,
            transform: `translate(-50%, -50%) scale(${hexP}) translateY(${(1 - hexLin) * 18}px)`,
            opacity: hexLin,
            zIndex: 5,
          }}
        >
          <svg width="80" height="88" viewBox="0 0 80 88" fill="none">
            <defs>
              <linearGradient id="hexGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
            <path d="M40 3 L75 23 V65 L40 85 L5 65 V23 Z" fill="url(#hexGrad)" stroke="white" strokeWidth="2.8" />
            <path d="M27 44 L36 53 L54 33" stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </svg>
        </div>

        {/* ═══════════════ BOTTOM PILL ═══════════════ */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 902,
            display: "flex",
            justifyContent: "center",
            zIndex: 5,
            opacity: pillP,
            transform: `translateY(${pillY}px)`,
          }}
        >
          <div
            style={{
              padding: "16px 48px",
              borderRadius: 18,
              background: "rgba(255,255,255,0.74)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(220,232,255,0.85)",
              boxShadow: "0 12px 38px rgba(110,150,225,0.16), inset 0 1.5px 0 rgba(255,255,255,0.92)",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: inter, fontSize: 23, fontWeight: 800, color: BLUE, letterSpacing: "-0.02em" }}>
              One ERP. Complete Control.
            </div>
            <div style={{ fontFamily: inter, fontSize: 15, fontWeight: 400, color: MUTED, marginTop: 4 }}>
              Save time. Stay compliant. Grow your business.
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
