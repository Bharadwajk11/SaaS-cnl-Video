import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { inter } from "./fonts";

/**
 * BrandBackdrop — premium C&L brand background.
 * Layered: brand gradient base → soft mesh-gradient glow blobs → grid + dot
 * texture → diagonal light rays → large brand arc → fine grain → vignette.
 * Built in the app's blue/navy/white palette, the way premium SaaS launch
 * films build their backdrops.
 */
export const BrandBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 70) * 18;
  const drift2 = Math.cos(frame / 90) * 14;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* 1 — brand gradient base */}
      <AbsoluteFill style={{
        background: "linear-gradient(150deg, #eaf1ff 0%, #e3ebff 38%, #eef4ff 66%, #f6f9ff 100%)",
      }}/>

      {/* 2 — soft mesh-gradient glow blobs (brand colors) */}
      <div style={{ position: "absolute", left: -240 + drift, top: -200, width: 900, height: 900, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(37,99,235,0.20) 0%, transparent 62%)", filter: "blur(20px)" }}/>
      <div style={{ position: "absolute", right: -260 - drift, top: -160, width: 820, height: 820, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(56,189,248,0.18) 0%, transparent 62%)", filter: "blur(20px)" }}/>
      <div style={{ position: "absolute", left: -200, bottom: -300 + drift2, width: 880, height: 880, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(79,70,229,0.16) 0%, transparent 64%)", filter: "blur(24px)" }}/>
      <div style={{ position: "absolute", right: -200, bottom: -260 - drift2, width: 820, height: 820, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(32,201,151,0.13) 0%, transparent 64%)", filter: "blur(24px)" }}/>
      {/* central bloom */}
      <div style={{ position: "absolute", left: "22%", right: "22%", top: "20%", bottom: "22%",
        background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0) 65%)", filter: "blur(40px)" }}/>

      {/* 3 — grid lines (very faint brand blue) */}
      <div style={{ position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(70,110,200,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(70,110,200,0.06) 1px, transparent 1px)",
        backgroundSize: "80px 80px", maskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)", WebkitMaskImage: "radial-gradient(ellipse at center, black 35%, transparent 80%)" }}/>
      {/* dot texture */}
      <div style={{ position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle, rgba(90,130,210,0.16) 1.1px, transparent 1.1px)",
        backgroundSize: "30px 30px", opacity: 0.5 }}/>

      {/* 4 — diagonal light rays */}
      <div style={{ position: "absolute", inset: "-20%",
        background: "repeating-linear-gradient(120deg, transparent 0px, transparent 70px, rgba(255,255,255,0.5) 71px, transparent 74px)",
        opacity: 0.25, transform: `translateX(${drift}px)`, pointerEvents: "none" }}/>

      {/* 5 — large brand arc ring (depth) */}
      <div style={{ position: "absolute", right: 180, top: -380, width: 1000, height: 1000, borderRadius: "50%",
        border: "82px solid rgba(255,255,255,0.5)",
        boxShadow: "0 50px 140px rgba(60,110,220,0.14), inset 0 8px 30px rgba(255,255,255,0.8), inset 0 -14px 50px rgba(150,185,255,0.28)",
        opacity: 0.85, pointerEvents: "none" }}/>

      {/* particles */}
      {[
        { x: 360, y: 230, s: 6, ph: 0 }, { x: 1560, y: 300, s: 5, ph: 14 },
        { x: 1480, y: 820, s: 7, ph: 28 }, { x: 320, y: 840, s: 6, ph: 40 },
        { x: 980, y: 170, s: 4, ph: 52 }, { x: 700, y: 620, s: 5, ph: 64 },
      ].map((p, i) => (
        <div key={i} style={{
          position: "absolute",
          left: p.x + Math.sin((frame + p.ph * 18) / 30) * 12,
          top: p.y + Math.cos((frame + p.ph * 18) / 36) * 10,
          width: p.s, height: p.s, borderRadius: "50%",
          background: "rgba(120,165,255,0.55)", boxShadow: "0 0 12px rgba(120,165,255,0.6)",
          opacity: interpolate(Math.sin(frame / 40 + i), [-1, 1], [0.35, 0.8]),
        }}/>
      ))}

      {/* 6 — fine grain texture */}
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.05, pointerEvents: "none", mixBlendMode: "overlay" }}>
        <filter id="brandNoise"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/></filter>
        <rect width="100%" height="100%" filter="url(#brandNoise)"/>
      </svg>

      {/* 7 — soft vignette */}
      <AbsoluteFill style={{
        background: "radial-gradient(ellipse at center, transparent 55%, rgba(40,70,140,0.07) 100%)",
        pointerEvents: "none",
      }}/>
    </AbsoluteFill>
  );
};

// Preview still — backdrop + sample headline + a glass card to show depth/legibility
export const BrandBackdropPreview: React.FC = () => (
  <AbsoluteFill style={{ fontFamily: inter }}>
    <BrandBackdrop />
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26 }}>
      <span style={{ fontFamily: inter, fontSize: 17, fontWeight: 700, color: "#2563eb", letterSpacing: "0.34em", textTransform: "uppercase" }}>
        For Businesses in India
      </span>
      <div style={{ textAlign: "center", lineHeight: 1.02 }}>
        <div style={{ fontFamily: inter, fontSize: 92, fontWeight: 800, color: "#0b1a38", letterSpacing: "-0.035em" }}>C&L Cloud ERP</div>
        <div style={{ fontFamily: inter, fontSize: 92, fontWeight: 800, letterSpacing: "-0.035em",
          background: "linear-gradient(100deg, #2563eb, #38bdf8)", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", marginTop: 4 }}>
          One Platform.
        </div>
      </div>
      {/* glass card to show texture interaction */}
      <div style={{
        marginTop: 14, padding: "20px 34px", borderRadius: 20,
        background: "rgba(255,255,255,0.55)", backdropFilter: "blur(22px)", WebkitBackdropFilter: "blur(22px)",
        border: "1px solid rgba(255,255,255,0.75)",
        boxShadow: "0 24px 56px rgba(80,115,200,0.16), inset 0 2px 0 rgba(255,255,255,0.92)",
      }}>
        <span style={{ fontFamily: inter, fontSize: 20, fontWeight: 600, color: "#1a2840" }}>
          Seamless Business Management, <span style={{ color: "#2563eb" }}>Simplified.</span>
        </span>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
