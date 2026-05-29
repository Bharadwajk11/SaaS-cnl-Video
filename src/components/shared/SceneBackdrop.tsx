import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { inter } from "./fonts";

// ─── easing ───
const clamp = (t: number) => Math.max(0, Math.min(1, t));
const easeOutBack = (t: number) => { const c = clamp(t); const s = 1.7 * 1.1; return 1 + (s + 1) * Math.pow(c - 1, 3) + s * Math.pow(c - 1, 2); };
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp(t), 3);

// ─── one floating glass icon tile ───
const FloatTile: React.FC<{
  x: number; y: number; size: number; delay: number; phase: number; frame: number; children: React.ReactNode;
}> = ({ x, y, size, delay, phase, frame, children }) => {
  const p = easeOutBack(clamp((frame - delay) / 26));
  const fy = Math.sin((frame + phase) / 26) * 8;
  return (
    <div style={{
      position: "absolute", left: x, top: y, width: size, height: size, borderRadius: size * 0.26,
      background: "linear-gradient(135deg, rgba(255,255,255,0.92), rgba(240,245,255,0.78))",
      backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
      border: "1px solid rgba(255,255,255,0.85)",
      boxShadow: "0 18px 42px rgba(80,120,210,0.16), 0 6px 14px rgba(80,120,210,0.08), inset 0 1.5px 0 rgba(255,255,255,0.95)",
      display: "flex", alignItems: "center", justifyContent: "center",
      transform: `translateY(${fy}px) scale(${clamp(p)})`,
      opacity: clamp(p) * 0.96,
    }}>
      {children}
    </div>
  );
};

/**
 * SceneBackdrop — shared premium light backdrop (gradient + dot grid + glows +
 * floating glass icon tiles) so every scene matches the early scenes' texture.
 */
export const SceneBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* light gradient base */}
      <AbsoluteFill style={{ background: "linear-gradient(165deg, #eef3ff 0%, #e8eeff 44%, #f5f9ff 100%)" }}>
        {/* dot grid */}
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(circle, #aec1e8 1.1px, transparent 1.1px)",
          backgroundSize: "32px 32px", opacity: 0.3,
        }}/>
        {/* center glow */}
        <div style={{
          position: "absolute", left: "14%", right: "14%", top: "14%", bottom: "14%",
          background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0) 66%)",
          filter: "blur(46px)", pointerEvents: "none",
        }}/>
        {/* corner glows */}
        <div style={{ position: "absolute", right: -120, top: -90, width: 540, height: 540, borderRadius: "50%", background: "radial-gradient(circle, rgba(188,214,255,0.32) 0%, transparent 70%)" }}/>
        <div style={{ position: "absolute", left: -120, bottom: -120, width: 560, height: 560, borderRadius: "50%", background: "radial-gradient(circle, rgba(198,220,255,0.3) 0%, transparent 70%)" }}/>
      </AbsoluteFill>

      {/* floating particles */}
      {[
        { x: 360, y: 220, s: 6, sp: 28, ph: 0 }, { x: 1560, y: 250, s: 5, sp: 34, ph: 12 },
        { x: 1500, y: 840, s: 7, sp: 24, ph: 22 }, { x: 320, y: 880, s: 6, sp: 30, ph: 34 },
        { x: 960, y: 160, s: 4, sp: 26, ph: 46 },
      ].map((p, i) => (
        <div key={i} style={{
          position: "absolute",
          left: p.x + Math.sin((frame + p.ph * 18) / p.sp) * 12,
          top: p.y + Math.cos((frame + p.ph * 18) / (p.sp * 1.2)) * 10,
          width: p.s, height: p.s, borderRadius: "50%",
          background: "rgba(150,185,255,0.5)", boxShadow: "0 0 10px rgba(150,185,255,0.55)",
          opacity: interpolate(easeOutCubic(clamp((frame - 6) / 40)), [0, 1], [0, 0.6]),
        }}/>
      ))}

      {/* floating glass icon tiles around the edges */}
      <FloatTile x={108} y={300} size={72} delay={6} phase={0} frame={frame}>
        <svg width="32" height="30" viewBox="0 0 24 22" fill="none">
          <rect x="2" y="12" width="4" height="10" rx="1.5" fill="#2563eb"/>
          <rect x="8" y="7" width="4" height="15" rx="1.5" fill="#2563eb" fillOpacity="0.85"/>
          <rect x="14" y="4" width="4" height="18" rx="1.5" fill="#2563eb" fillOpacity="0.7"/>
          <rect x="20" y="9" width="4" height="13" rx="1.5" fill="#2563eb" fillOpacity="0.55"/>
        </svg>
      </FloatTile>

      <FloatTile x={158} y={770} size={66} delay={12} phase={20} frame={frame}>
        <div style={{ position: "relative" }}>
          <svg width="24" height="26" viewBox="0 0 24 26" fill="none">
            <path d="M12 2a7 7 0 00-7 7v6l-2 3h18l-2-3V9a7 7 0 00-7-7z" fill="#2563eb" fillOpacity="0.9"/>
            <path d="M9 18a3 3 0 006 0" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round"/>
          </svg>
          <div style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, borderRadius: "50%", background: "#ef4444", border: "1.5px solid white" }}/>
        </div>
      </FloatTile>

      <FloatTile x={1700} y={272} size={70} delay={9} phase={40} frame={frame}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#e2e8f0"/>
          <path d="M12 12 L12 2 A10 10 0 0 1 22 12 Z" fill="#2563eb"/>
          <path d="M12 12 L22 12 A10 10 0 0 1 7.5 20.5 Z" fill="#10b981"/>
          <path d="M12 12 L7.5 20.5 A10 10 0 0 1 2 12 Z" fill="#f59e0b"/>
          <path d="M12 12 L2 12 A10 10 0 0 1 12 2 Z" fill="#ef4444"/>
        </svg>
      </FloatTile>

      <FloatTile x={1716} y={730} size={66} delay={15} phase={60} frame={frame}>
        <svg width="30" height="26" viewBox="0 0 26 20" fill="none">
          <path d="M2 16 L8 10 L13 13 L20 4 L24 6" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M19 4 L24 4 L24 9" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </FloatTile>

      <FloatTile x={1648} y={508} size={58} delay={18} phase={80} frame={frame}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <text x="5" y="18" fontFamily={inter} fontSize="18" fontWeight="800" fill="#2563eb">₹</text>
        </svg>
      </FloatTile>

      <FloatTile x={236} y={520} size={58} delay={21} phase={100} frame={frame}>
        <svg width="24" height="26" viewBox="0 0 24 26" fill="none">
          <rect x="4" y="2" width="16" height="22" rx="3" fill="#eef5ff" stroke="#2563eb" strokeWidth="1.6"/>
          <rect x="8" y="8" width="8" height="1.8" rx="0.9" fill="#2563eb"/>
          <rect x="8" y="12" width="8" height="1.8" rx="0.9" fill="#93b4ec"/>
          <rect x="8" y="16" width="5" height="1.8" rx="0.9" fill="#93b4ec"/>
        </svg>
      </FloatTile>
    </AbsoluteFill>
  );
};
