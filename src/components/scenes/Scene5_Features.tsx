import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    useVideoConfig,
    spring,
    interpolate,
    Sequence,
} from "remotion";
import { COLORS, GRADIENTS } from "../shared/theme";
import { inter } from "../shared/fonts";
import { SceneBackdrop } from "../shared/SceneBackdrop";

// ===== FEATURES (Bento Box Data) =====
const BENTO_FEATURES = [
    { 
        id: "sales",
        label: "Sales & Billing", 
        sub: "Complete POS & Invoicing system",
        icon: "M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z", 
        span: 2, 
        color: COLORS.accentTeal,
        gradient: `radial-gradient(circle at 80% 20%, ${COLORS.accentTeal}25 0%, transparent 60%)`
    },
    { 
        id: "whatsapp",
        label: "WhatsApp Bot", 
        sub: "Automated alerts",
        icon: "M12 2C6.48 2 2 6.48 2 12c0 1.78.47 3.44 1.28 4.88L2 22l5.22-1.28C8.66 21.53 10.28 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z", 
        span: 1, 
        color: COLORS.accentSky,
        gradient: `radial-gradient(circle at 80% 20%, ${COLORS.accentSky}25 0%, transparent 70%)`
    },
    { 
        id: "inventory",
        label: "Inventory", 
        sub: "Real-time tracking",
        icon: "M20 2H4c-1 0-2 1-2 2v3c0 .7.4 1.4 1 1.7V20c0 1 1 2 2 2h14c1 0 2-1 2-2V8.7c.6-.3 1-1 1-1.7V4c0-1-1-2-2-2zM9 14h6v2H9v-2zM4 4h16v3H4V4z", 
        span: 1, 
        color: COLORS.accentCyan,
        gradient: `radial-gradient(circle at 80% 80%, ${COLORS.accentCyan}25 0%, transparent 70%)`
    },
    { 
        id: "finance",
        label: "Finance & GST", 
        sub: "One-click tax filing",
        icon: "M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z", 
        span: 1, 
        color: COLORS.accentBlue,
        gradient: `radial-gradient(circle at 20% 80%, ${COLORS.accentBlue}25 0%, transparent 70%)`
    },
    { 
        id: "hr",
        label: "Production & HR", 
        sub: "Manage teams",
        icon: "M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z", 
        span: 1, 
        color: COLORS.accentIndigo,
        gradient: `radial-gradient(circle at 80% 80%, ${COLORS.accentIndigo}25 0%, transparent 70%)`
    },
];

const STATS = [
    { value: 47, suffix: "%", label: "Sales Growth", prefix: "+", color: COLORS.accentSky },
    { value: 99, suffix: "%", label: "Stock Accuracy", prefix: "", color: COLORS.accentTeal },
    { value: 60, suffix: "%", label: "Time Saved", prefix: "", color: COLORS.accentBlue },
];

export const Scene5_Features: React.FC = () => {
    return (
        <AbsoluteFill>
            <SceneBackdrop />
            {/* Soft background glow */}
            <div style={{
                position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)",
                width: 800, height: 600, background: `radial-gradient(circle, ${COLORS.accentTeal}15 0%, transparent 70%)`,
                pointerEvents: "none", filter: "blur(60px)",
            }} />

            {/* Phase 1: Features (0-135f) */}
            <Sequence durationInFrames={140}>
                <FeatureBento />
            </Sequence>

            {/* Phase 2: Stats (135-269f) */}
            <Sequence from={135} durationInFrames={134}>
                <StatsPremium />
            </Sequence>
        </AbsoluteFill>
    );
};

// ===== HIGH-END BENTO BOX LAYOUT =====
const FeatureBento: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const titleP = spring({ frame, fps, delay: 5, config: { damping: 20, stiffness: 120 } });
    const titleY = interpolate(titleP, [0, 1], [30, 0]);
    const titleScale = interpolate(titleP, [0, 1], [0.9, 1]);

    // Fade out
    const fadeOut = interpolate(frame, [120, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const scaleOut = interpolate(frame, [120, 135], [1, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", gap: 40,
            opacity: fadeOut, transform: `scale(${scaleOut})`,
            padding: "0 60px"
        }}>
            {/* Premium Title */}
            <div style={{ 
                opacity: titleP, transform: `translateY(${titleY}px) scale(${titleScale})`, 
                textAlign: "center", display: "flex", flexDirection: "column", gap: 8 
            }}>
                <span style={{
                    fontFamily: inter, fontSize: 56, fontWeight: 800, letterSpacing: "-1.5px",
                    background: GRADIENTS.premiumText,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>
                    Everything You Need.
                </span>
                <span style={{
                    fontFamily: inter, fontSize: 56, fontWeight: 800, letterSpacing: "-1.5px",
                    background: GRADIENTS.blueText,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                    marginTop: -15
                }}>
                    One Platform.
                </span>
            </div>

            {/* Bento Grid */}
            <div style={{ 
                display: "grid", gridTemplateColumns: "repeat(3, 240px)", gridTemplateRows: "repeat(2, 140px)", 
                gap: 20, perspective: 1200 
            }}>
                {BENTO_FEATURES.map((f, i) => {
                    // Staggered cinematic entrance
                    const entrance = spring({ frame, fps, delay: 15 + i * 5, config: { damping: 18, stiffness: 100 } });
                    const scale = interpolate(entrance, [0, 1], [0.95, 1]);
                    const y = interpolate(entrance, [0, 1], [40, 0]);
                    const rotX = interpolate(entrance, [0, 1], [10, 0]);
                    
                    return (
                        <div key={f.id} style={{
                            gridColumn: `span ${f.span}`,
                            opacity: entrance,
                            transform: `translateY(${y}px) scale(${scale}) rotateX(${rotX}deg)`,
                            background: GRADIENTS.glass,
                            border: `1px solid ${COLORS.border}`,
                            borderRadius: 16,
                            overflow: "hidden",
                            position: "relative",
                            display: "flex", flexDirection: "column",
                            justifyContent: "center", padding: "0 28px",
                            boxShadow: "0 20px 50px rgba(80,115,200,0.12), inset 0 1.5px 0 rgba(255,255,255,0.9)",
                        }}>
                            {/* Inner Gradient Glow */}
                            <div style={{
                                position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
                                background: f.gradient, pointerEvents: "none", zIndex: 0
                            }} />
                            
                            <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: f.span === 2 ? "row" : "column", alignItems: f.span === 2 ? "center" : "flex-start", gap: f.span === 2 ? 24 : 16 }}>
                                {/* Icon container */}
                                <div style={{
                                    width: 48, height: 48, borderRadius: 14,
                                    background: `${f.color}15`,
                                    border: `1px solid ${f.color}30`,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    boxShadow: `0 8px 16px ${f.color}20`,
                                }}>
                                    <svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                                        <path d={f.icon} fill={f.color} />
                                    </svg>
                                </div>
                                {/* Text */}
                                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                                    <span style={{ fontFamily: inter, fontSize: f.span === 2 ? 22 : 18, fontWeight: 700, color: "#061022", letterSpacing: "-0.5px" }}>
                                        {f.label}
                                    </span>
                                    <span style={{ fontFamily: inter, fontSize: 13, fontWeight: 500, color: "#5a6b8a" }}>
                                        {f.sub}
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            
            {/* Bottom pills (sleeker) */}
            <div style={{ display: "flex", gap: 16, marginTop: 10 }}>
                {["Cloud Based", "GST Compliant", "Mobile App Ready"].map((t, i) => {
                    const fade = spring({ frame, fps, delay: 60 + i * 5, config: { damping: 20 } });
                    return (
                        <div key={i} style={{
                            opacity: fade, display: "flex", alignItems: "center", gap: 8,
                            padding: "6px 16px", borderRadius: 20,
                            background: "rgba(239,246,255,0.95)",
                            border: `1px solid ${COLORS.border}`,
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        }}>
                            <div style={{ width: 6, height: 6, borderRadius: "50%", background: COLORS.accentTeal }} />
                            <span style={{ fontFamily: inter, fontSize: 12, fontWeight: 600, color: "#061022" }}>
                                {t}
                            </span>
                        </div>
                    );
                })}
            </div>
        </AbsoluteFill>
    );
};

// ===== STATS PREMIUM (Apple-style huge typography) =====
const StatsPremium: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const titleP = spring({ frame, fps, delay: 5, config: { damping: 20, stiffness: 100 } });
    const titleY = interpolate(titleP, [0, 1], [30, 0]);

    // Demo badge
    const badgeP = spring({ frame, fps, delay: 60, config: { damping: 15, stiffness: 100 } });
    const badgeScale = interpolate(badgeP, [0, 1], [0.9, 1]);

    return (
        <AbsoluteFill style={{
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center", gap: 60,
        }}>
            {/* Premium Title */}
            <div style={{ opacity: titleP, transform: `translateY(${titleY}px)`, textAlign: "center" }}>
                <span style={{
                    fontFamily: inter, fontSize: 48, fontWeight: 700, letterSpacing: "-1px",
                    background: GRADIENTS.premiumText,
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                }}>
                    Results that speak for themselves.
                </span>
            </div>

            {/* Stat columns */}
            <div style={{ display: "flex", gap: 80, alignItems: "center" }}>
                {STATS.map((stat, i) => {
                    const entrance = spring({ frame, fps, delay: 15 + i * 8, config: { damping: 16, stiffness: 90 } });
                    const count = Math.round(interpolate(frame, [15 + i * 8, 70 + i * 8], [0, stat.value], {
                        extrapolateLeft: "clamp", extrapolateRight: "clamp",
                    }));
                    const y = interpolate(entrance, [0, 1], [40, 0]);
                    
                    return (
                        <div key={i} style={{
                            opacity: entrance,
                            transform: `translateY(${y}px)`,
                            display: "flex", flexDirection: "column",
                            alignItems: "center", gap: 4,
                            position: "relative"
                        }}>
                            {/* Number Glow Behind */}
                            <div style={{
                                position: "absolute", top: "40%", left: "50%", transform: "translate(-50%, -50%)",
                                width: 100, height: 100, background: stat.color, filter: "blur(60px)", opacity: 0.15,
                                zIndex: 0
                            }} />
                            
                            <span style={{
                                fontFamily: inter, fontSize: 96, fontWeight: 800, letterSpacing: "-3px",
                                background: `linear-gradient(180deg, ${stat.color} 0%, #1e3a8a 135%)`,
                                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                                zIndex: 1
                            }}>
                                {stat.prefix}{count}{stat.suffix}
                            </span>
                            <span style={{
                                fontFamily: inter, fontSize: 20, fontWeight: 500,
                                color: "#64748b", zIndex: 1
                            }}>
                                {stat.label}
                            </span>
                        </div>
                    );
                })}
            </div>

            {/* Demo badge (Sleek Apple style button) */}
            <div style={{
                opacity: badgeP, transform: `scale(${badgeScale})`,
                marginTop: 20, padding: "2px",
                background: `linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%)`,
                borderRadius: 40,
            }}>
                <div style={{
                    background: GRADIENTS.blueButton, padding: "14px 40px", borderRadius: 40,
                    border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(20px)",
                    display: "flex", alignItems: "center", gap: 12
                }}>
                    <span style={{ fontFamily: inter, fontSize: 18, fontWeight: 700, color: COLORS.white }}>
                        Book a Product Demo
                    </span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: COLORS.white }}>
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                </div>
            </div>
        </AbsoluteFill>
    );
};


