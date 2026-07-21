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

// ═══════════════════════════════════════════════════════════════
// ICONS DATA (Matches the 7 orbiting icons from the screenshot)
// ═══════════════════════════════════════════════════════════════
const ICONS = [
    { 
        id: "sales", label: "Sales & Billing", 
        color: "#3b82f6",
        svg: <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0020 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
    },
    { 
        id: "analytics", label: "Analytics", 
        color: "#6366f1",
        svg: <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" />
    },
    { 
        id: "reports", label: "Reports", 
        color: "#f59e0b",
        // Using a pie chart icon for reports
        svg: (
            <>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </>
        )
    },
    { 
        id: "whatsapp", label: "WhatsApp Bot", 
        color: "#10b981",
        svg: <path d="M12 2C6.48 2 2 6.48 2 12c0 1.78.47 3.44 1.28 4.88L2 22l5.22-1.28C8.66 21.53 10.28 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm3.17 14.5c-.21.58-1.15 1.1-1.6 1.15-.41.05-.97.14-2.81-.62-2.22-.92-3.66-3.23-3.77-3.38-.11-.15-.9-1.2-.9-2.29 0-1.09.57-1.62.77-1.84.21-.22.45-.27.6-.27.15 0 .3 0 .43.01.14.01.32-.05.5.38.19.46.66 1.62.72 1.74.06.12.1.26.02.41-.08.15-.12.24-.24.38-.12.14-.25.31-.36.43-.12.12-.24.26-.11.48.13.22.58.95 1.23 1.54.84.76 1.55.99 1.77 1.1.22.11.35.09.48-.05.13-.15.55-.64.7-86.15-.22.18-.54 1.05-.18 1.48.36.43 2.13.91 2.34 1.02.22.11.35.17.4.26.05.09.05.51-.16 1.09z" />
    },
    { 
        id: "production", label: "Production & HR", 
        color: "#8b5cf6",
        svg: <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
    },
    { 
        id: "finance", label: "Finance & GST", 
        color: "#14b8a6",
        // Rupee symbol path
        svg: <path d="M13.66 7c-.51-2.36-2.58-4-5.16-4H4v2h4.5c1.47 0 2.75.81 3.32 2H4v2h7.82c-.57 1.19-1.85 2-3.32 2H4v2l7 7h2.83l-7-7h1.67c2.58 0 4.65-1.64 5.16-4H16v-2h-2.34z" />
    },
    { 
        id: "inventory", label: "Inventory", 
        color: "#06b6d4",
        svg: <path d="M20 2H4c-1 0-2 1-2 2v3c0 .7.4 1.4 1 1.7V20c0 1 1 2 2 2h14c1 0 2-1 2-2V8.7c.6-.3 1-1 1-1.7V4c0-1-1-2-2-2zM9 14h6v2H9v-2zM4 4h16v3H4V4z" />
    }
];

export const Scene5_Features: React.FC = () => {
    return (
        <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#f6f8fb", fontFamily: inter }}>
            {/* Phase 1: Features Carousel (0-135f) */}
            <Sequence durationInFrames={140}>
                <RotatingCarouselPhase />
            </Sequence>

            {/* Phase 2: Stats (135-269f) */}
            <Sequence from={135} durationInFrames={134}>
                <StatsPremium />
            </Sequence>
        </AbsoluteFill>
    );
};

const RotatingCarouselPhase: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // The whole scene is tilted 60 degrees in X to give it the isometric top-down look
    const TILT_ANGLE = 62;
    const ORBIT_RADIUS = 520;
    // Rotation speed for the orbiting elements
    const ORBIT_SPEED = 0.006; 

    // Calculate spring entrance for the entire 3D rig
    const entranceP = spring({ frame, fps, delay: 0, config: { damping: 18, mass: 1.2 } });
    const rigScale = interpolate(entranceP, [0, 1], [0.8, 1]);
    const rigY = interpolate(entranceP, [0, 1], [150, 0]);
    
    // Fade out for transition into Stats phase
    const fadeOut = interpolate(frame, [120, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const rigOpacity = entranceP * fadeOut;

    // Center text entrance
    const titleP = spring({ frame, fps, delay: 15, config: { damping: 16 } });
    const titleY = interpolate(titleP, [0, 1], [40, 0]);

    return (
        <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", perspective: 2400 }}>
            
            {/* Soft background glow directly behind the rig */}
            <div style={{
                position: "absolute", width: 900, height: 900,
                background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, rgba(255,255,255,0) 65%)",
                opacity: entranceP * fadeOut,
            }} />

            {/* ── 3D ISOMETRIC RIG ── */}
            {/* CRITICAL: Never put opacity on a preserve-3d container, it flattens the entire 3D space! */}
            <div style={{
                width: 1400, height: 1400,
                position: "relative",
                display: "flex", alignItems: "center", justifyContent: "center",
                transformStyle: "preserve-3d",
                transform: `translateY(${rigY}px) rotateX(${TILT_ANGLE}deg) scale(${rigScale})`,
            }}>
                
                {/* 1. Orbiting Thin Rings (The glass circles) */}
                <div style={{
                    position: "absolute", width: ORBIT_RADIUS * 2, height: ORBIT_RADIUS * 2,
                    borderRadius: "50%", border: "2px solid rgba(100,140,220,0.15)",
                    boxShadow: "0 0 20px rgba(100,140,220,0.1)",
                    opacity: rigOpacity,
                }} />
                <div style={{
                    position: "absolute", width: ORBIT_RADIUS * 2 + 160, height: ORBIT_RADIUS * 2 + 160,
                    borderRadius: "50%", border: "1.5px dashed rgba(100,140,220,0.15)",
                    opacity: rigOpacity,
                }} />

                {/* 2. Central Glowing Glass Disc */}
                <div style={{
                    position: "absolute", width: 620, height: 620,
                    borderRadius: "50%",
                    background: "rgba(235, 245, 255, 0.4)",
                    border: "3px solid rgba(255, 255, 255, 0.9)",
                    boxShadow: [
                        "inset 0 0 50px rgba(59, 130, 246, 0.15)",
                        "0 30px 60px rgba(10, 30, 70, 0.1)",
                        "0 0 0 15px rgba(59, 130, 246, 0.04)",
                    ].join(","),
                    backdropFilter: "blur(8px)",
                    transform: "translateZ(1px)", // very slight elevation
                    opacity: rigOpacity,
                }}>
                    {/* Inner blue ring of the disc */}
                    <div style={{
                        position: "absolute", inset: 24, borderRadius: "50%",
                        border: "4px solid #3b82f6",
                        background: "radial-gradient(circle, rgba(59, 130, 246, 0.03) 0%, rgba(59, 130, 246, 0.12) 100%)",
                        boxShadow: "0 0 40px rgba(59, 130, 246, 0.4), inset 0 0 30px rgba(59, 130, 246, 0.3)",
                    }} />
                    {/* Secondary inner ring */}
                    <div style={{
                        position: "absolute", inset: 40, borderRadius: "50%",
                        border: "1.5px solid rgba(59, 130, 246, 0.3)",
                    }} />
                </div>

                {/* 3. Upright Central Text ("Everything You Need. One Platform.") */}
                {/* We counter-rotate X by exactly -TILT_ANGLE. 
                    Using center center origin keeps it perfectly centered inside the glowing disc. */}
                <div style={{
                    position: "absolute",
                    transformStyle: "preserve-3d",
                    transform: `translateZ(20px) translateY(${titleY}px) rotateX(${-TILT_ANGLE}deg)`,
                    transformOrigin: "center center",
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                    opacity: titleP * fadeOut,
                }}>
                    <span style={{
                        fontFamily: inter, fontSize: 72, fontWeight: 900,
                        color: "#111827", letterSpacing: "-0.04em", lineHeight: 1.05,
                        textAlign: "center"
                    }}>
                        Everything<br/>You Need.
                    </span>
                    <span style={{
                        fontFamily: inter, fontSize: 62, fontWeight: 900,
                        background: "linear-gradient(135deg, #3b82f6 0%, #0ea5e9 100%)",
                        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                        letterSpacing: "-0.03em", lineHeight: 1,
                        paddingTop: 8,
                    }}>
                        One Platform.
                    </span>
                    
                    {/* Cloud Based pill below text */}
                    <div style={{
                        marginTop: 20, padding: "8px 20px", borderRadius: 30,
                        background: "#fff", border: "1px solid #e2e8f0",
                        boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
                        display: "flex", alignItems: "center", gap: 10,
                    }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#3b82f6" }} />
                        <span style={{ fontFamily: inter, fontSize: 14, fontWeight: 600, color: "#64748b" }}>
                            Cloud Based
                        </span>
                    </div>
                </div>

                {/* 4. Orbiting Feature Tiles */}
                {ICONS.map((item, i) => {
                    // Staggered pop-up entrance for each tile
                    const tileEntrance = spring({ frame, fps, delay: 20 + i * 8, config: { damping: 14 } });
                    
                    // The continuous rotation angle for this specific tile
                    const angleOffset = (i / ICONS.length) * Math.PI * 2;
                    const currentAngle = angleOffset + (frame * ORBIT_SPEED);

                    // X, Y position on the floor (since we are inside a rotateX container, Y acts as depth)
                    const x = Math.cos(currentAngle) * ORBIT_RADIUS;
                    const y = Math.sin(currentAngle) * ORBIT_RADIUS;

                    const scale = interpolate(tileEntrance, [0, 1], [0.01, 1]);
                    const upShift = interpolate(tileEntrance, [0, 1], [80, 0]); // pops up from the floor

                    return (
                        <div key={item.id} style={{
                            position: "absolute",
                            left: "50%", top: "50%",
                            marginLeft: -90, marginTop: -90, // center the 180x180 tile
                            width: 180, height: 180,
                            // We position it on the floor, then rotateX negatively so it stands up perfectly straight
                            transform: `translate(${x}px, ${y}px) translateZ(40px) rotateX(${-TILT_ANGLE}deg) translateY(${upShift}px) scale(${scale})`,
                            background: "#ffffff",
                            borderRadius: 36,
                            // Chunky 3D drop shadow to mimic the thick extruded blocks in the reference
                            boxShadow: [
                                "0 40px 60px rgba(20,40,90,0.08)", 
                                "0 15px 25px rgba(20,40,90,0.04)",
                                "0 8px 0px #e2e8f0", // The 3D thickness lip at the bottom
                                "inset 0 2px 0 rgba(255,255,255,1)"
                            ].join(","),
                            border: "1px solid #f1f5f9",
                            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16,
                            transformStyle: "preserve-3d",
                            opacity: fadeOut,
                        }}>
                            {/* Icon container */}
                            <div style={{
                                width: 72, height: 72, borderRadius: 20,
                                background: `${item.color}15`,
                                display: "flex", alignItems: "center", justifyContent: "center",
                            }}>
                                <svg width={36} height={36} viewBox="0 0 24 24" fill={item.color}>
                                    {item.svg}
                                </svg>
                            </div>
                            
                            {/* Label */}
                            <span style={{
                                fontFamily: inter, fontSize: 16, fontWeight: 700, 
                                color: "#0f172a", textAlign: "center", lineHeight: 1.2,
                                padding: "0 12px"
                            }}>
                                {item.label}
                            </span>
                        </div>
                    );
                })}

                {/* 5. Floating Accent Objects (Little spheres / lightning bolts) */}
                {/* We can place them around the outer orbit line */}
                {[
                    { a: 0.5, r: ORBIT_RADIUS + 100, s: 20, col: "#3b82f6" }, // Blue dot
                    { a: 2.1, r: ORBIT_RADIUS - 60,  s: 14, col: "#10b981" }, // Green dot
                    { a: 4.2, r: ORBIT_RADIUS + 80,  s: 18, col: "#f59e0b" }, // Orange dot
                    { a: 5.8, r: ORBIT_RADIUS - 90,  s: 16, col: "#8b5cf6" }, // Purple dot
                ].map((acc, i) => {
                    const accEnt = spring({ frame, fps, delay: 35 + i * 5, config: { damping: 15 } });
                    // Bobbing effect
                    const bob = Math.sin(frame * 0.05 + i) * 15;
                    const x = Math.cos(acc.a + frame * ORBIT_SPEED * 0.5) * acc.r;
                    const y = Math.sin(acc.a + frame * ORBIT_SPEED * 0.5) * acc.r;
                    const sc = interpolate(accEnt, [0, 1], [0, 1]);
                    
                    return (
                        <div key={`acc-${i}`} style={{
                            position: "absolute", left: "50%", top: "50%",
                            marginLeft: -acc.s/2, marginTop: -acc.s/2,
                            width: acc.s, height: acc.s,
                            borderRadius: "50%",
                            background: acc.col,
                            boxShadow: `0 8px 16px ${acc.col}60`,
                            transform: `translate(${x}px, ${y}px) rotateX(${-TILT_ANGLE}deg) translateY(${bob}px) scale(${sc})`,
                            opacity: fadeOut,
                        }} />
                    )
                })}
            </div>
        </AbsoluteFill>
    );
};

const STATS = [
    { value: 47, suffix: "%", label: "Sales Growth", prefix: "+", color: COLORS.accentSky },
    { value: 99, suffix: "%", label: "Stock Accuracy", prefix: "", color: COLORS.accentTeal },
    { value: 60, suffix: "%", label: "Time Saved", prefix: "", color: COLORS.accentBlue },
];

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
