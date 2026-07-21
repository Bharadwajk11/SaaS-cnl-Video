import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { inter } from "../shared/fonts";

// --- Colors ---
const BRAND_BLUE = "#3b6eff";
const BRAND_GREEN = "#25d366";
const TEXT_DARK = "#0f172a";
const TEXT_MUTED = "#64748b";
const clamp = (t: number) => Math.max(0, Math.min(1, t));

const Icons = {
  Wa: <svg viewBox="0 0 24 24" width="30" height="30" fill={BRAND_GREEN}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.663-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>,
  WaWhite: <svg viewBox="0 0 24 24" width="26" height="26" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.663-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>,
  Doc: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  Bell: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>,
  Check: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>,
  Money: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="12" y1="2" x2="12" y2="6"/></svg>,
  Verified: <svg width="16" height="16" viewBox="0 0 24 24" fill={BRAND_GREEN} stroke="white" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>,
  Shield: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>,
  Link: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>,
  Dots: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>,
  Camera: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>,
  Mic: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>,
  Clip: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>,
  Smile: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
};

// ── ABSTRACT LIGHT GLASS SPHERES ──
const GlassSphere = ({ size, left, top, delay, color1, color2, blur }: any) => {
  const frame = useCurrentFrame();
  const floatY = Math.sin((frame + delay) / 50) * 40;
  return (
    <div style={{
      position: "absolute", left, top: top + floatY,
      width: size, height: size, borderRadius: "50%",
      background: `linear-gradient(135deg, ${color1}, ${color2})`,
      filter: `blur(${blur}px)`,
      opacity: 0.8,
      zIndex: 0
    }} />
  );
};

// ── HIGH-END LIGHT BACKGROUND WITH GRITTY TEXTURE ──
const ThemedBackground = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#fafafa", overflow: "hidden" }}>
      {/* Subtle light glowing orbs */}
      <div style={{ position: "absolute", top: -300, left: -200, width: 1400, height: 1400, background: "radial-gradient(circle, rgba(59,110,255,0.06) 0%, transparent 60%)", zIndex: 0 }} />
      <div style={{ position: "absolute", bottom: -400, right: -400, width: 1600, height: 1600, background: "radial-gradient(circle, rgba(37,211,102,0.06) 0%, transparent 60%)", zIndex: 0 }} />
      
      {/* Soft glass spheres to fill space cleanly */}
      <GlassSphere size={500} left={100} top={200} delay={0} color1="rgba(37,211,102,0.15)" color2="rgba(255,255,255,0)" blur={60} />
      <GlassSphere size={600} left={1000} top={-100} delay={100} color1="rgba(59,110,255,0.15)" color2="rgba(255,255,255,0)" blur={80} />
      <GlassSphere size={500} left={1400} top={700} delay={50} color1="rgba(37,211,102,0.15)" color2="transparent" blur={60} />
      <GlassSphere size={400} left={200} top={800} delay={150} color1="rgba(59,110,255,0.1)" color2="transparent" blur={50} />

      {/* Very faint clean grid */}
      <svg width="1920" height="1080" style={{ position: "absolute", top: 0, left: 0, opacity: 0.4, zIndex: 0 }}>
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Gritty Texture Overlay (SVG noise) for a premium matte feel */}
      <div style={{ 
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0, 
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        opacity: 0.04,
        pointerEvents: "none", zIndex: 1
      }} />
    </AbsoluteFill>
  );
};

// ── FLOATING LIGHT CARD (Clean White) ──
const LightCard = ({ iconBg, icon, title, subtitle, left, top, delay, phase }: any) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 15, mass: 1, stiffness: 100 } });
  
  const floatY = Math.sin((frame + phase * 30) / 48) * 12;
  const settled = clamp((frame - delay - 34) / 20);
  const currentScale = interpolate(p, [0, 1], [0.8, 1]);
  const currentY = interpolate(p, [0, 1], [30, 0]);

  return (
    <div style={{
      position: "absolute", left, top,
      background: "rgba(255,255,255,0.9)", backdropFilter: "blur(20px)",
      borderRadius: 20, padding: "18px 24px",
      display: "flex", alignItems: "center", gap: 16,
      boxShadow: "0 20px 40px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,1)",
      border: "1px solid rgba(255,255,255,0.8)",
      transform: `translateY(${currentY + (floatY * settled)}px) scale(${currentScale})`,
      opacity: p, zIndex: 10, width: "max-content",
    }}>
      <div style={{ width: 48, height: 48, borderRadius: 14, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", color: "white", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
        {icon}
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 220 }}>
        <span style={{ fontSize: 16, fontWeight: 800, color: TEXT_DARK, fontFamily: inter, letterSpacing: "-0.01em" }}>{title}</span>
        <span style={{ fontSize: 13, color: TEXT_MUTED, marginTop: 4, lineHeight: 1.3, fontFamily: inter, fontWeight: 500 }}>{subtitle}</span>
      </div>
    </div>
  );
};

// ── BADGE WIDGET (Clean White) ──
const ShieldBadge = ({ delay }: { delay: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 15, mass: 1, stiffness: 100 } });

  return (
    <div style={{
      background: "rgba(255,255,255,0.9)", backdropFilter: "blur(20px)", borderRadius: 20, padding: "18px 26px",
      display: "flex", alignItems: "center", gap: 16,
      boxShadow: "0 15px 30px rgba(59,110,255,0.08), inset 0 1px 0 rgba(255,255,255,1)",
      border: "1px solid rgba(255,255,255,0.8)",
      opacity: pop,
      transform: `translateY(${interpolate(pop, [0,1], [15,0])}px) scale(${interpolate(pop, [0,1], [0.95,1])})`,
      width: "max-content"
    }}>
      <div style={{ width: 44, height: 44, borderRadius: 22, background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center", color: BRAND_BLUE }}>
        {Icons.Shield}
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 16, fontWeight: 800, color: TEXT_DARK, fontFamily: inter }}>Secure. Reliable. Automated.</span>
        <span style={{ fontSize: 14, color: TEXT_MUTED, marginTop: 4, fontFamily: inter, fontWeight: 500 }}>Built for growing businesses.</span>
      </div>
    </div>
  );
}

// ── SYNCHRONIZED PARALLEL FLOWCHART WIDGET (Clean White) ──
const FlowChartWidget = ({ delay }: { delay: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const s1 = spring({ frame: Math.max(0, frame - (delay + 10)), fps, config: { damping: 15 } });
  const s2 = spring({ frame: Math.max(0, frame - (delay + 25)), fps, config: { damping: 15 } });
  const s3 = spring({ frame: Math.max(0, frame - (delay + 45)), fps, config: { damping: 15 } });
  const s4 = spring({ frame: Math.max(0, frame - (delay + 65)), fps, config: { damping: 15 } });

  const steps = [
    { label: "Invoice\nGenerated", icon: Icons.Doc, bg: "#22c55e", color: "white", pop: s1 },
    { label: "Sent on\nWhatsApp", icon: Icons.WaWhite, bg: "#25d366", color: "white", pop: s2 },
    { label: "Client\nNotified", icon: Icons.Bell, bg: "#ffffff", color: BRAND_GREEN, border: true, pop: s3 },
    { label: "Payment\nReceived", icon: Icons.Check, bg: "#22c55e", color: "white", pop: s4 },
  ];

  return (
    <div style={{
      background: "rgba(255,255,255,0.9)", backdropFilter: "blur(20px)", borderRadius: 50, padding: "20px 36px",
      display: "flex", alignItems: "center", gap: 24,
      boxShadow: "0 20px 40px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,1)",
      border: "1px solid rgba(255,255,255,0.8)",
      width: "max-content"
    }}>
      {steps.map((step, i) => (
        <React.Fragment key={i}>
          <div style={{ 
            display: "flex", alignItems: "center", gap: 16,
            opacity: step.pop, 
            transform: `translateY(${interpolate(step.pop, [0,1], [20,0])}px) scale(${interpolate(step.pop, [0,1], [0.8,1])})`
          }}>
            <div style={{
              width: 56, height: 56, borderRadius: 28, background: step.bg,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: step.color, boxShadow: step.border ? "0 4px 12px rgba(0,0,0,0.08)" : "0 8px 16px rgba(34,197,94,0.3)"
            }}>
              {step.icon}
            </div>
            <div style={{ color: TEXT_DARK, fontSize: 15, fontFamily: inter, lineHeight: 1.3, fontWeight: 800, whiteSpace: "pre-line" }}>
              {step.label}
            </div>
          </div>
          {i < steps.length - 1 && (
            <div style={{ 
                color: "#cbd5e1", fontSize: 24, letterSpacing: -2, fontWeight: 700, display: "flex", alignItems: "center",
                opacity: steps[i+1].pop
            }}>
                ----&gt;
            </div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

// ── 3D CHAT BUBBLES ──
const ChatBubbleBot = ({ children, delay }: any) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 14 } });
  
  const yOffset = interpolate(pop, [0, 1], [30, 0]);
  const rotX = interpolate(pop, [0, 1], [-30, 0]);
  const zOffset = interpolate(pop, [0, 1], [-50, 0]);

  return (
    <div style={{
      display: "flex", justifyContent: "flex-start", gap: 10,
      opacity: pop, 
      transform: `perspective(600px) translateY(${yOffset}px) translateZ(${zOffset}px) rotateX(${rotX}deg)`,
      transformOrigin: "bottom left",
      marginBottom: 10, position: "relative"
    }}>
      <div style={{ width: 28, height: 28, borderRadius: 14, background: BRAND_BLUE, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 9, fontWeight: 800, flexShrink: 0, marginTop: 4, boxShadow: "0 4px 10px rgba(59,110,255,0.4)" }}>
        C&L
      </div>
      <div style={{
        background: "#ffffff", 
        borderRadius: 14, borderTopLeftRadius: 4,
        padding: "10px 14px",
        color: "#111", fontFamily: inter,
        maxWidth: "85%",
        boxShadow: "0 6px 16px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,1)",
        border: "1px solid rgba(0,0,0,0.03)"
      }}>
        {children}
      </div>
    </div>
  );
};

const ChatBubbleUser = ({ children, delay }: any) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 14 } });
  
  const yOffset = interpolate(pop, [0, 1], [30, 0]);
  const rotX = interpolate(pop, [0, 1], [-30, 0]);
  const zOffset = interpolate(pop, [0, 1], [-50, 0]);

  return (
    <div style={{
      display: "flex", justifyContent: "flex-end", gap: 10,
      opacity: pop, 
      transform: `perspective(600px) translateY(${yOffset}px) translateZ(${zOffset}px) rotateX(${rotX}deg)`,
      transformOrigin: "bottom right",
      marginBottom: 10, position: "relative"
    }}>
      <div style={{
        background: "#dcf8c6", 
        borderRadius: 14, borderTopRightRadius: 4,
        padding: "10px 14px",
        color: "#111", fontFamily: inter,
        maxWidth: "85%",
        boxShadow: "0 6px 16px rgba(37,211,102,0.15), inset 0 1px 0 rgba(255,255,255,0.6)",
        border: "1px solid rgba(37,211,102,0.1)"
      }}>
        {children}
      </div>
    </div>
  );
};

const WaInvoiceCard = ({ delay }: { delay: number }) => (
  <ChatBubbleBot delay={delay}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, borderBottom: "1px solid #f1f5f9", paddingBottom: 8, marginBottom: 8 }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: "#ecfdf5", display: "flex", alignItems: "center", justifyContent: "center", color: BRAND_GREEN }}>
        {Icons.Doc}
      </div>
      <div style={{ fontSize: 13, fontWeight: 800, color: TEXT_DARK }}>Invoice INV-10045</div>
    </div>
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 11, color: TEXT_MUTED, fontWeight: 600 }}>Amount</div>
      <div style={{ fontSize: 18, fontWeight: 900, color: TEXT_DARK }}>₹ 45,230.00</div>
    </div>
    <div style={{ marginBottom: 12 }}>
      <div style={{ fontSize: 11, color: TEXT_MUTED, fontWeight: 600 }}>Due Date</div>
      <div style={{ fontSize: 13, fontWeight: 800, color: TEXT_DARK }}>25 May 2024</div>
    </div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", color: BRAND_GREEN, borderTop: "1px solid #f1f5f9", paddingTop: 8 }}>
      <span style={{ fontSize: 12, fontWeight: 700 }}>View invoice</span>
      {Icons.Link}
    </div>
    <div style={{ fontSize: 10, color: "#9ca3af", textAlign: "right", marginTop: 4, fontWeight: 600 }}>10:30 AM</div>
  </ChatBubbleBot>
);

// ── TILTED SMARTPHONE ──
const TiltedPhone = ({ delay }: { delay: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 15, mass: 1.1, stiffness: 100 } });
  
  const scale = interpolate(intro, [0, 1], [0.7, 1]);
  const y = interpolate(intro, [0, 1], [150, 0]);

  const floatY = Math.sin((frame + 60) / 50) * 10;
  const floatRot = Math.sin(frame / 60) * 1.5;

  const msg1Delay = delay + 10; 
  const msg2Delay = delay + 25; 
  const msg3Delay = delay + 45; 
  const msg4Delay = delay + 65; 

  const scrollOffset = 0; 

  return (
    <div style={{
      width: 440, height: 860,
      background: "#0a0a0a",
      borderRadius: 60, padding: 16,
      border: "4px solid #27272a",
      boxShadow: "60px 80px 100px rgba(0,0,0,0.25), inset 0 0 0 2px #18181b", 
      transform: `perspective(1800px) translateY(${y + floatY}px) rotateY(-16deg) rotateX(2deg) rotateZ(${3 + floatRot}deg) scale(${scale})`,
      opacity: intro,
      display: "flex", flexDirection: "column", position: "relative", zIndex: 20
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "100%", borderRadius: 60, background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 30%)", pointerEvents: "none", zIndex: 50 }} />
      <div style={{ position: "absolute", top: 28, left: "50%", transform: "translateX(-50%)", width: 120, height: 34, background: "black", borderRadius: 18, zIndex: 30 }} />
      
      <div style={{ flex: 1, background: "#ffffff", borderRadius: 44, overflow: "hidden", display: "flex", flexDirection: "column", position: "relative" }}>
        
        {/* Header */}
        <div style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)", paddingTop: 64, paddingBottom: 16, paddingLeft: 18, paddingRight: 18, display: "flex", alignItems: "center", gap: 14, zIndex: 20, boxShadow: "0 2px 10px rgba(0,0,0,0.05)" }}>
          <span style={{ color: TEXT_DARK, fontSize: 20 }}>&lt;</span>
          <div style={{ width: 44, height: 44, borderRadius: 22, background: BRAND_BLUE, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 13, fontWeight: 900 }}>
            C&L
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ color: TEXT_DARK, fontSize: 18, fontWeight: 800, fontFamily: inter }}>C&L ERP Bot</span>
              {Icons.Verified}
            </div>
            <div style={{ color: TEXT_MUTED, fontSize: 13, fontFamily: inter, marginTop: 2, fontWeight: 600 }}>Business Account</div>
          </div>
          <div style={{ color: TEXT_DARK, display: "flex", gap: 16 }}>
            {Icons.Dots}
          </div>
        </div>

        {/* Chat Area */}
        <div style={{ flex: 1, backgroundColor: "#efeae2", backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')", backgroundSize: "cover", overflow: "hidden", zIndex: 10, position: "relative" }}>
          <div style={{ padding: "16px 14px", display: "flex", flexDirection: "column", transform: `translateY(${scrollOffset}px)` }}>
            <ChatBubbleBot delay={msg1Delay}>
              <div style={{ fontSize: 14, lineHeight: 1.4, color: TEXT_DARK }}>
                <b>Hi Rahul</b> 👋<br/>
                Your Invoice <b>INV-10045</b><br/>
                has been generated<br/>
                successfully.
              </div>
              <div style={{ fontSize: 9, color: TEXT_MUTED, textAlign: "right", marginTop: 4 }}>10:30 AM</div>
            </ChatBubbleBot>
            <WaInvoiceCard delay={msg2Delay} />
            <ChatBubbleUser delay={msg3Delay}>
              <div style={{ fontSize: 14, lineHeight: 1.4, color: TEXT_DARK }}>
                Thanks! 🙏<br/>
                I just made the payment.
              </div>
              <div style={{ fontSize: 9, color: TEXT_MUTED, textAlign: "right", marginTop: 4 }}>11:42 AM</div>
            </ChatBubbleUser>
            <ChatBubbleBot delay={msg4Delay}>
              <div style={{ fontSize: 14, lineHeight: 1.4, color: TEXT_DARK }}>
                Payment of ₹ 45,230.00 received<br/>
                for Invoice <b>INV-10045</b>.<br/>
                Thanks for your business!
              </div>
              <div style={{ fontSize: 9, color: TEXT_MUTED, textAlign: "right", marginTop: 4 }}>11:45 AM</div>
            </ChatBubbleBot>
          </div>
        </div>

        {/* Input Bar */}
        <div style={{ padding: "14px 18px 24px", background: "#f8f9fa", display: "flex", alignItems: "center", gap: 14, zIndex: 20 }}>
          <div style={{ flex: 1, background: "#ffffff", borderRadius: 24, padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, border: "1px solid #e5e7eb", boxShadow: "inset 0 2px 4px rgba(0,0,0,0.02)" }}>
            <span style={{ color: TEXT_MUTED }}>{Icons.Smile}</span>
            <span style={{ flex: 1, color: "#9ca3af", fontSize: 16, fontFamily: inter }}>Message</span>
            <span style={{ color: TEXT_MUTED }}>{Icons.Clip}</span>
            <span style={{ color: TEXT_MUTED }}>{Icons.Camera}</span>
          </div>
          <div style={{ width: 48, height: 48, borderRadius: 24, background: BRAND_GREEN, display: "flex", alignItems: "center", justifyContent: "center", color: "white", boxShadow: "0 6px 16px rgba(37,211,102,0.4)", flexShrink: 0 }}>
            {Icons.Mic}
          </div>
        </div>
        
      </div>
    </div>
  );
};

export const Scene3b_WhatsAppBot: React.FC = () => {
  const frame = useCurrentFrame();
  const textP = interpolate(frame, [0, 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: inter }}>
      
      <ThemedBackground />

      <div style={{ position: "absolute", left: 80, top: 120, width: 850, zIndex: 10 }}>
        
        {/* Top Badge */}
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 28, opacity: textP, transform: `translateY(${(1 - textP) * 16}px)` }}>
          <div style={{ background: BRAND_BLUE, borderRadius: 12, padding: "10px 16px", color: "white", fontSize: 24, fontWeight: 900, lineHeight: 1.1, boxShadow: "0 8px 16px rgba(59,110,255,0.3), inset 0 1px 0 rgba(255,255,255,0.4)" }}>
            C&L<br/><span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 2 }}>ERP</span>
          </div>
        </div>

        {/* WhatsApp Bot Label */}
        <div style={{ color: BRAND_GREEN, fontSize: 18, fontWeight: 900, letterSpacing: "0.15em", marginBottom: 16, opacity: textP }}>
          WHATSAPP BOT
        </div>

        {/* High-End Clean Light Typography */}
        <div style={{ opacity: textP, transform: `translateY(${(1 - textP) * 16}px)` }}>
          <div style={{ 
            fontSize: 82, fontWeight: 900, color: TEXT_DARK, lineHeight: 1.12, letterSpacing: "-0.03em" 
          }}>
            <span style={{ color: BRAND_GREEN }}>
              Instant Alerts
            </span><br/>
            & Reminders<br/>
            on WhatsApp <span style={{ display: "inline-block", transform: "translateY(10px)", filter: "drop-shadow(0 10px 15px rgba(37,211,102,0.3))" }}>
              {Icons.Wa}
            </span>
          </div>
        </div>
        
        {/* Paragraph */}
        <p style={{ fontSize: 24, color: TEXT_MUTED, marginTop: 28, lineHeight: 1.5, opacity: interpolate(frame, [15,25], [0,1]), maxWidth: 660, fontWeight: 500 }}>
          Automate your invoices and close payments faster.
        </p>

        {/* Shield Badge */}
        <div style={{ marginTop: 50 }}>
          <ShieldBadge delay={20} />
        </div>

        {/* Parallel Animated Flowchart Widget */}
        <div style={{ marginTop: 70 }}>
          <FlowChartWidget delay={15} />
        </div>
      </div>

      <div style={{ position: "absolute", left: 1100, top: 110, zIndex: 5 }}>
        <TiltedPhone delay={15} />
      </div>

      <LightCard delay={25} phase={1} iconBg="#22c55e" icon={Icons.Doc} title="Automated Invoices" subtitle="Send invoices instantly" left={860} top={340} />
      <LightCard delay={35} phase={2.5} iconBg="#818cf8" icon={Icons.Bell} title="Smart Reminders" subtitle="Never miss a due date" left={890} top={600} />
      
      <LightCard delay={40} phase={3.5} iconBg="#3b82f6" icon={Icons.Money} title="Payment Alerts" subtitle="Instant payment notifications" left={1460} top={280} />
      <LightCard delay={45} phase={1.5} iconBg="#22c55e" icon={Icons.Check} title="Payment Received" subtitle="Payment of ₹ 45,230.00 received. Thank you!" left={1540} top={520} />
      <LightCard delay={55} phase={3.2} iconBg="#25d366" icon={Icons.WaWhite} title="On WhatsApp" subtitle="Real-time updates where your clients are active" left={1480} top={740} />

    </AbsoluteFill>
  );
};
