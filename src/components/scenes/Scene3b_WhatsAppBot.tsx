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
const GR500 = "#6e7fa3";
const WA_GREEN = "#25d366";
const WA_HEADER = "#075e54";
const WA_TEAL = "#128c7e";
const USER_BUBBLE = "#dcf8c6";
const CHAT_BG = "#e6ddd4";

// ═══════════════════════════════════════════════════════════════
// WHATSAPP LOGO
// ═══════════════════════════════════════════════════════════════
const WhatsAppLogo: React.FC<{ size?: number }> = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
    <path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.1 1.6 5.9L4 29l8.3-1.6C14 28.4 15 28.6 16 28.6c6.6 0 12-5.4 12-12S22.6 3 16 3z" fill="#25d366" />
    <path d="M21.6 18.3c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2s-.8 1-.9 1.2c-.2.2-.3.2-.6.1-1.8-.9-3-1.6-4.2-3.6-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.6s-.7-1.6-.9-2.2c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.3 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.4z" fill="#fff" />
  </svg>
);

// ═══════════════════════════════════════════════════════════════
// FEATURE CHIP ICONS
// ═══════════════════════════════════════════════════════════════
const BellIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9" fill={WA_TEAL} />
    <path d="M13.7 21a2 2 0 01-3.4 0" stroke={WA_TEAL} strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const ClockIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" fill={WA_TEAL} />
    <path d="M12 7v5l3.5 2" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const ChatIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
    <path d="M21 11.5a8.38 8.38 0 01-9 8.4 9.5 9.5 0 01-4-1L3 20l1.1-4A8.38 8.38 0 0121 11.5z" fill={WA_TEAL} />
    <circle cx="9" cy="12" r="1.2" fill="white" /><circle cx="13" cy="12" r="1.2" fill="white" /><circle cx="17" cy="12" r="1.2" fill="white" />
  </svg>
);

const CHIPS = [
  { icon: <BellIcon />, title: "Instant Alerts", desc: ["Real-time updates", "on WhatsApp"], delay: 34 },
  { icon: <ClockIcon />, title: "Auto Reminders", desc: ["Never miss a", "due date"], delay: 41 },
  { icon: <ChatIcon />, title: "24/7 Support", desc: ["Always available", "for customers"], delay: 48 },
];

// ═══════════════════════════════════════════════════════════════
// FLOATING GLASS TILE
// ═══════════════════════════════════════════════════════════════
const FloatTile: React.FC<{
  x: number; y: number; size: number; delay: number; frame: number; phase: number; children: React.ReactNode;
}> = ({ x, y, size, delay, frame, phase, children }) => {
  const p = easeOutBack(prog(frame, delay, delay + 26));
  const fy = Math.sin((frame + phase) / 24) * 7;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: size, height: size, borderRadius: size * 0.26,
      background: "linear-gradient(150deg, rgba(255,255,255,0.7) 0%, rgba(224,245,235,0.5) 100%)",
      backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
      border: "1px solid rgba(255,255,255,0.8)",
      boxShadow: "0 16px 40px rgba(40,180,120,0.16), inset 0 1.5px 0 rgba(255,255,255,0.9)",
      display: "flex", alignItems: "center", justifyContent: "center",
      opacity: clamp(p), transform: `translateY(${fy}px) scale(${clamp(p)})`, zIndex: 8,
    }}>
      {children}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// CHAT BUBBLE
// ═══════════════════════════════════════════════════════════════
const Bubble: React.FC<{
  text: string; time: string; isUser: boolean; delay: number; frame: number;
}> = ({ text, time, isUser, delay, frame }) => {
  const p = easeOutBack(prog(frame, delay, delay + 22));
  const ty = interpolate(clamp(p), [0, 1], [16, 0]);
  return (
    <div style={{
      display: "flex", justifyContent: isUser ? "flex-end" : "flex-start",
      opacity: clamp(p), transform: `translateY(${ty}px)`, marginBottom: 10,
    }}>
      <div style={{
        maxWidth: "78%",
        background: isUser ? USER_BUBBLE : "#ffffff",
        borderRadius: isUser ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
        padding: "8px 11px 6px",
        boxShadow: "0 1px 2px rgba(0,0,0,0.12)",
        position: "relative",
      }}>
        <div style={{ fontFamily: inter, fontSize: 13.5, color: "#0b1a1a", lineHeight: 1.4 }}>{text}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 3, marginTop: 2 }}>
          <span style={{ fontFamily: inter, fontSize: 9.5, color: "#8a9a93" }}>{time}</span>
          {isUser && (
            <svg width="14" height="10" viewBox="0 0 16 11" fill="none">
              <path d="M1 6l3 3 6-7M6 9l6-7" stroke="#34b7f1" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// PODIUM TIER
// ═══════════════════════════════════════════════════════════════
const PodiumTier: React.FC<{
  cx: number; topY: number; rx: number; thickness: number; topColor: string; sideColor: string; ringColor?: string;
}> = ({ cx, topY, rx, thickness, topColor, sideColor, ringColor }) => {
  const ry = rx * 0.22;
  return (
    <>
      <div style={{ position: "absolute", left: cx - rx, top: topY, width: rx * 2, height: thickness, background: sideColor, borderRadius: `0 0 ${rx}px ${rx}px / 0 0 ${ry}px ${ry}px` }} />
      <div style={{ position: "absolute", left: cx - rx, top: topY - ry, width: rx * 2, height: ry * 2, borderRadius: "50%", background: topColor, boxShadow: "inset 0 2px 8px rgba(255,255,255,0.9), 0 2px 6px rgba(40,160,110,0.12)" }} />
      {ringColor && <div style={{ position: "absolute", left: cx - rx * 0.66, top: topY - ry * 0.66, width: rx * 1.32, height: ry * 1.32, borderRadius: "50%", border: `2px solid ${ringColor}`, opacity: 0.5 }} />}
    </>
  );
};

// ═══════════════════════════════════════════════════════════════
// MAIN  (150 frames @ 30fps)
// ═══════════════════════════════════════════════════════════════
export const Scene3b_WhatsAppBot: React.FC = () => {
  const frame = useCurrentFrame();

  const cam = interpolate(easeOutCubic(prog(frame, 0, 60)), [0, 1], [1.04, 1.0]);

  // left typography
  const badgeP = easeOutExpo(prog(frame, 4, 24));
  const t1 = easeOutExpo(prog(frame, 8, 40));
  const t2 = easeOutExpo(prog(frame, 13, 45));
  const underP = easeOutCubic(prog(frame, 30, 52));
  const subP = easeOutExpo(prog(frame, 18, 48));

  // arch + podium
  const archP = easeOutCubic(prog(frame, 0, 36));
  const podP = easeOutBack(prog(frame, 12, 44));
  const podLin = easeOutCubic(prog(frame, 12, 38));

  // phone
  const phoneP = easeOutCubic(prog(frame, 20, 56));
  const phoneRise = interpolate(phoneP, [0, 1], [110, 0]);
  const phoneOp = interpolate(phoneP, [0, 0.3, 1], [0, 0.5, 1]);
  const phoneFloat = phoneP * Math.sin(frame / 32) * 6;

  const streakP = easeOutCubic(prog(frame, 40, 78));
  const PCX = 1250; // podium / phone center x

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: inter, transform: `scale(${cam})`, transformOrigin: "50% 52%" }}>
      {/* BACKGROUND */}
      <AbsoluteFill style={{ background: "linear-gradient(150deg, #eef6f2 0%, #e7f1ee 44%, #f4faf7 100%)" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle, #b3d8c8 1.1px, transparent 1.1px)", backgroundSize: "32px 32px", opacity: 0.2 }} />
        <div style={{ position: "absolute", left: "42%", top: "20%", width: 900, height: 760, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,255,255,0.75) 0%, transparent 64%)", filter: "blur(40px)" }} />
      </AbsoluteFill>

      {/* ARCH RING */}
      <div style={{
        position: "absolute", right: 250, top: -360, width: 940, height: 940, borderRadius: "50%",
        border: "78px solid rgba(255,255,255,0.55)",
        boxShadow: "0 50px 130px rgba(80,180,140,0.18), inset 0 6px 26px rgba(255,255,255,0.85), inset 0 -10px 40px rgba(180,235,210,0.3)",
        opacity: archP * 0.92, transform: `rotate(${frame * 0.08}deg)`, pointerEvents: "none",
      }} />

      {/* particles */}
      {[
        { x: 900, y: 430, s: 6, sp: 26, ph: 0 }, { x: 1520, y: 380, s: 5, sp: 32, ph: 10 },
        { x: 1450, y: 720, s: 7, sp: 22, ph: 20 }, { x: 820, y: 700, s: 5, sp: 28, ph: 30 },
        { x: 1640, y: 540, s: 6, sp: 24, ph: 40 }, { x: 1080, y: 360, s: 4, sp: 30, ph: 50 },
      ].map((p, i) => (
        <div key={i} style={{
          position: "absolute",
          left: p.x + Math.sin((frame + p.ph * 18) / p.sp) * 12,
          top: p.y + Math.cos((frame + p.ph * 18) / (p.sp * 1.2)) * 10,
          width: p.s, height: p.s, borderRadius: "50%",
          background: "rgba(60,200,140,0.5)", boxShadow: "0 0 10px rgba(60,200,140,0.6)",
          opacity: interpolate(easeOutCubic(prog(frame, 30, 60)), [0, 1], [0, 0.7]),
        }} />
      ))}

      {/* LEFT TYPOGRAPHY */}
      <div style={{ position: "absolute", left: 120, top: 0, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", paddingBottom: 30 }}>
        {/* MODULE 02 pill */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 11,
          background: "rgba(255,255,255,0.6)", backdropFilter: "blur(10px)",
          border: "1px solid rgba(37,211,102,0.28)", borderRadius: 11,
          padding: "8px 18px 8px 8px", width: "fit-content", marginBottom: 26,
          opacity: badgeP, transform: `translateY(${(1 - badgeP) * -18}px)`,
          boxShadow: "0 6px 18px rgba(40,180,120,0.1)",
        }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "0 2px 6px rgba(40,180,120,0.2)" }}>
            <WhatsAppLogo size={20} />
          </div>
          <span style={{ fontFamily: inter, fontSize: 14, fontWeight: 800, color: WA_TEAL, letterSpacing: "0.12em" }}>MODULE 02</span>
        </div>

        {/* WhatsApp (green gradient) */}
        <div style={{ overflow: "hidden", lineHeight: 0.98 }}>
          <div style={{ transform: `translateY(${(1 - t1) * 110}%)` }}>
            <span style={{
              display: "block", fontFamily: inter, fontSize: 100, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1.0,
              background: "linear-gradient(100deg, #25d366 0%, #128c7e 100%)",
              WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>WhatsApp</span>
          </div>
        </div>
        {/* Bot (navy) */}
        <div style={{ overflow: "hidden", lineHeight: 0.98, marginTop: 2 }}>
          <div style={{ transform: `translateY(${(1 - t2) * 110}%)` }}>
            <span style={{ display: "block", fontFamily: inter, fontSize: 104, fontWeight: 800, color: NAVY, letterSpacing: "-0.04em", lineHeight: 1.0 }}>Bot</span>
          </div>
        </div>

        {/* underline */}
        <div style={{ marginTop: 22, height: 6, width: 116 }}>
          <div style={{ height: "100%", width: "100%", background: WA_GREEN, borderRadius: 3, transform: `scaleX(${underP})`, transformOrigin: "left center" }} />
        </div>

        {/* subheadline */}
        <div style={{ overflow: "hidden", marginTop: 26 }}>
          <div style={{ transform: `translateY(${(1 - subP) * 100}%)` }}>
            <span style={{ display: "block", fontFamily: inter, fontSize: 23, fontWeight: 400, color: GR500, lineHeight: 1.5, maxWidth: 450 }}>
              Invoices, payment reminders, and order<br />updates — sent automatically, 24/7.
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
                  background: "linear-gradient(150deg, rgba(255,255,255,0.85) 0%, rgba(224,245,235,0.7) 100%)",
                  border: "1px solid rgba(255,255,255,0.9)",
                  boxShadow: "0 10px 24px rgba(40,180,120,0.16), inset 0 1.5px 0 rgba(255,255,255,1)",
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

      {/* LIGHT STREAKS */}
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3 }}>
        <defs>
          <linearGradient id="wstreak" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(80,210,150,0)" />
            <stop offset="60%" stopColor="rgba(80,210,150,0.5)" />
            <stop offset="100%" stopColor="rgba(80,210,150,0)" />
          </linearGradient>
        </defs>
        <g opacity={streakP} filter="blur(0.4px)">
          <path d="M560 690 C 730 660, 880 700, 1030 660" stroke="url(#wstreak)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M560 720 C 750 720, 920 740, 1060 712" stroke="url(#wstreak)" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
      </svg>

      {/* PODIUM */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 4, opacity: podLin,
        transform: `translateY(${(1 - podLin) * 40}px) scale(${interpolate(podP, [0, 1], [0.85, 1])})`,
        transformOrigin: `${PCX}px 850px`,
      }}>
        <div style={{ position: "absolute", left: PCX - 250, top: 868, width: 500, height: 80, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(40,120,90,0.18) 0%, transparent 70%)", filter: "blur(6px)" }} />
        <PodiumTier cx={PCX} topY={838} rx={232} thickness={44}
          topColor="linear-gradient(180deg, #ffffff 0%, #eef7f2 100%)"
          sideColor="linear-gradient(180deg, #e4f0ea 0%, #d2e7dd 100%)" />
        <PodiumTier cx={PCX} topY={794} rx={160} thickness={40}
          topColor="linear-gradient(180deg, #ffffff 0%, #eafaf2 100%)"
          sideColor="linear-gradient(180deg, #ddefe6 0%, #cde6da 100%)"
          ringColor="rgba(37,211,102,0.4)" />
      </div>

      {/* FLOATING GLASS TILES */}
      <FloatTile x={880} y={400} size={76} delay={46} frame={frame} phase={0}>
        <WhatsAppLogo size={36} />
      </FloatTile>
      <FloatTile x={1592} y={300} size={70} delay={52} frame={frame} phase={20}>
        <BellIcon />
      </FloatTile>
      <FloatTile x={1600} y={620} size={72} delay={58} frame={frame} phase={40}>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="none" stroke={WA_TEAL} strokeWidth="2" />
          <path d="M8 12l3 3 5-6" stroke={WA_TEAL} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </FloatTile>

      {/* 3D PHONE WITH WHATSAPP CHAT */}
      <div style={{ position: "absolute", inset: 0, perspective: "1500px", zIndex: 9, pointerEvents: "none" }}>
        <div style={{
          position: "absolute", left: PCX - 172, top: 168, width: 344, height: 624,
          transform: `translateY(${phoneRise + phoneFloat}px) rotateY(-9deg) rotateX(3deg)`,
          transformOrigin: "center center", opacity: phoneOp,
          borderRadius: 42, background: "#0c1a16",
          padding: 9,
          boxShadow: [
            "0 50px 110px rgba(20,70,50,0.28)",
            "0 18px 48px rgba(20,70,50,0.16)",
            "inset 0 2px 0 rgba(255,255,255,0.15)",
          ].join(","),
        }}>
          {/* screen */}
          <div style={{ width: "100%", height: "100%", borderRadius: 34, overflow: "hidden", background: CHAT_BG, display: "flex", flexDirection: "column", position: "relative" }}>
            {/* WhatsApp header */}
            <div style={{ background: `linear-gradient(180deg, ${WA_TEAL} 0%, ${WA_HEADER} 100%)`, padding: "16px 14px 12px", display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
              <svg width="9" height="16" viewBox="0 0 9 16" fill="none" style={{ flexShrink: 0 }}><path d="M7 1L1 8l6 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <div style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontFamily: inter, fontSize: 13, fontWeight: 800, color: "#fff" }}>C&L</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: inter, fontSize: 14, fontWeight: 700, color: "#fff", lineHeight: 1.2 }}>C&L Accounts Book</div>
                <div style={{ fontFamily: inter, fontSize: 10.5, color: "rgba(255,255,255,0.75)" }}>online</div>
              </div>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M23 7l-7 5 7 5V7zM1 5h15v14H1z" /></svg>
            </div>

            {/* chat area */}
            <div style={{
              flex: 1, padding: "16px 12px 14px", display: "flex", flexDirection: "column", justifyContent: "flex-start",
              backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.025) 1px, transparent 1px)", backgroundSize: "16px 16px",
            }}>
              {/* date pill */}
              <div style={{ alignSelf: "center", background: "rgba(255,255,255,0.85)", borderRadius: 8, padding: "3px 10px", marginBottom: 14, opacity: easeOutCubic(prog(frame, 34, 48)) }}>
                <span style={{ fontFamily: inter, fontSize: 9.5, color: "#5a6b63", fontWeight: 600 }}>TODAY</span>
              </div>
              <Bubble isUser={false} delay={42} frame={frame} time="10:24" text="🧾 Invoice INV-2026-0847 created — ₹17,750" />
              <Bubble isUser={false} delay={54} frame={frame} time="10:25" text="💳 Payment received — ₹24,500 for INV-2024-001" />
              <Bubble isUser={true} delay={66} frame={frame} time="10:26" text="Perfect, thank you! 👍" />
              <Bubble isUser={false} delay={80} frame={frame} time="10:26" text="🔔 Reminder: GST return due in 3 days" />
            </div>

            {/* input bar */}
            <div style={{ padding: "8px 10px", display: "flex", alignItems: "center", gap: 8, flexShrink: 0, opacity: easeOutCubic(prog(frame, 90, 104)) }}>
              <div style={{ flex: 1, background: "#fff", borderRadius: 20, padding: "8px 14px", display: "flex", alignItems: "center" }}>
                <span style={{ fontFamily: inter, fontSize: 12, color: "#9aa8a2" }}>Type a message</span>
              </div>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: WA_GREEN, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff"><path d="M2 21l21-9L2 3v7l15 2-15 2z" /></svg>
              </div>
            </div>
          </div>
          {/* notch */}
          <div style={{ position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)", width: 96, height: 20, borderRadius: 12, background: "#0c1a16" }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
