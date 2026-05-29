import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    useVideoConfig,
    spring,
    interpolate,
    random,
} from "remotion";
import { COLORS } from "../shared/theme";
import { inter } from "../shared/fonts";

// ===== BLUE DATA PARTICLES =====
const CONFETTI = Array.from({ length: 50 }, (_, i) => ({
    x: random(`particle-x-${i}`) * 1920,
    speed: 1.2 + random(`particle-speed-${i}`) * 2.5,
    size: 3 + random(`particle-size-${i}`) * 7,
    color: [COLORS.accentTeal, COLORS.accentBlue, COLORS.accentCyan, COLORS.primaryLight, COLORS.white][i % 5],
    delay: random(`particle-delay-${i}`) * 25,
    drift: (random(`particle-drift-${i}`) - 0.5) * 2.5,
    rotSpeed: 2 + random(`particle-rot-${i}`) * 4,
}));



export const Scene2_Pain: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();


    // ===== INTRODUCING TEXT =====
    const introP = spring({ frame, fps, delay: 5, config: { damping: 18, stiffness: 80 } });
    const introY = interpolate(introP, [0, 1], [30, 0]);
    const introBlur = interpolate(introP, [0, 1], [10, 0]);

    // ===== BRAND NAME (3D perspective pop) =====
    const brandP = spring({ frame, fps, delay: 18, config: { damping: 12, stiffness: 50 } });
    const brandScale = interpolate(brandP, [0, 1], [0.4, 1]);
    const brandRotX = interpolate(brandP, [0, 1], [15, 0]);
    const brandOpacity = interpolate(frame, [18, 32], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    // Logo pulse
    const pulse = Math.sin(frame * 0.06) * 0.015 + 1;

    // ===== TAGLINE =====
    const tagP = spring({ frame, fps, delay: 50, config: { damping: 15, stiffness: 100 } });
    const tagY = interpolate(tagP, [0, 1], [20, 0]);

    // ===== TEAL LINE =====
    const lineP = spring({ frame, fps, delay: 65, config: { damping: 200 } });
    const lineWidth = interpolate(lineP, [0, 1], [0, 700]);

    // ===== GLASS PILL =====
    const urlP = spring({ frame, fps, delay: 85, config: { damping: 14, stiffness: 90 } });
    const urlScale = interpolate(urlP, [0, 1], [0.85, 1]);

    // ===== CONFETTI =====
    const confettiOp = interpolate(frame, [22, 30, 175, 210], [0, 1, 1, 0], {
        extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });


    return (
        <AbsoluteFill>

            {/* ===== BLUE DATA PARTICLES ===== */}
            <div style={{ position: "absolute", inset: 0, opacity: confettiOp, overflow: "hidden" }}>
                {CONFETTI.map((c, i) => {
                    const yPos = interpolate(frame - c.delay, [0, 200], [-20, 1100], {
                        extrapolateLeft: "clamp", extrapolateRight: "clamp",
                    });
                    return (
                        <div key={i} style={{
                            position: "absolute",
                            left: c.x + Math.sin(frame * 0.025 + i) * 25 * c.drift,
                            top: yPos * c.speed * 0.45,
                            width: c.size, height: c.size * 1.4,
                            background: c.color,
                            borderRadius: c.size > 6 ? 2 : 1,
                            transform: `rotate(${frame * c.rotSpeed + i * 40}deg)`,
                            opacity: 0.32,
                        }} />
                    );
                })}
            </div>

            {/* ===== MAIN CONTENT ===== */}
            <AbsoluteFill style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 12,
            }}>
                {/* "Introducing" - with blur reveal */}
                <div style={{
                    opacity: introP,
                    transform: `translateY(${introY}px)`,
                    filter: `blur(${introBlur}px)`,
                }}>
                    <span style={{
                        fontFamily: inter, fontSize: 30, fontWeight: 300,
                        color: "rgba(255,255,255,0.5)",
                        letterSpacing: "0.3em", textTransform: "uppercase",
                    }}>
                        Introducing
                    </span>
                </div>

                {/* Brand Name - 3D perspective entrance */}
                <div style={{
                    opacity: brandOpacity,
                    transform: `scale(${brandScale * pulse}) perspective(800px) rotateX(${brandRotX}deg)`,
                }}>
                    <span style={{
                        fontFamily: inter, fontSize: 100, fontWeight: 900,
                        color: COLORS.white, letterSpacing: "-0.02em",
                        textShadow: `0 0 80px ${COLORS.accentTeal}20, 0 4px 30px rgba(0,0,0,0.4)`,
                    }}>
                        C&L Accounts Book
                    </span>
                </div>

                {/* Teal accent line */}
                <div style={{
                    width: lineWidth, height: 3,
                    background: `linear-gradient(90deg, transparent, ${COLORS.accentTeal}, transparent)`,
                    boxShadow: `0 0 30px ${COLORS.accentTeal}40`,
                }} />

                {/* Tagline */}
                <div style={{
                    opacity: tagP,
                    transform: `translateY(${tagY}px)`,
                    marginTop: 8,
                }}>
                    <span style={{
                        fontFamily: inter, fontSize: 36, fontWeight: 600,
                        color: "rgba(255,255,255,0.85)",
                    }}>
                        Seamless Business Management,{" "}
                        <span style={{ color: COLORS.accentTeal }}>Simplified!</span>
                    </span>
                </div>

                {/* cnlerp.com - glassmorphism pill */}
                <div style={{
                    opacity: urlP,
                    transform: `scale(${urlScale})`,
                    marginTop: 28,
                    padding: "14px 44px",
                    borderRadius: 50,
                    background: "rgba(255,255,255,0.06)",
                    border: `1.5px solid ${COLORS.accentTeal}35`,
                    backdropFilter: "blur(12px)",
                    boxShadow: `0 8px 32px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.05)`,
                }}>
                    <span style={{
                        fontFamily: inter, fontSize: 24, fontWeight: 500,
                        color: COLORS.accentTeal, letterSpacing: "0.08em",
                    }}>
                        cnlerp.com
                    </span>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};

