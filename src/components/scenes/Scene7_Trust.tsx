import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    useVideoConfig,
    spring,
    interpolate,
} from "remotion";
import { COLORS } from "../shared/theme";
import { inter } from "../shared/fonts";
import { SceneBackdrop } from "../shared/SceneBackdrop";

export const Scene7_Trust: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Unified entrance zoom
    const zoomP = spring({ frame, fps, delay: 0, config: { damping: 15, stiffness: 60 } });
    const zoom = interpolate(zoomP, [0, 1], [1.1, 1]);

    // CTA headline
    const ctaP = spring({ frame, fps, delay: 10, config: { damping: 14, stiffness: 90 } });
    const ctaY = interpolate(ctaP, [0, 1], [40, 0]);
    const ctaRotX = interpolate(ctaP, [0, 1], [15, 0]);

    // Accent line
    const lineP = spring({ frame, fps, delay: 20, config: { damping: 200 } });
    const lineWidth = interpolate(lineP, [0, 1], [0, 480]);

    // Button
    const btnP = spring({ frame, fps, delay: 32, config: { damping: 12, stiffness: 70 } });
    const btnScale = interpolate(btnP, [0, 1], [0.5, 1]);
    const glowPulse = Math.sin(frame * 0.05) * 0.3 + 0.7;
    const btnHover = Math.sin(frame * 0.04) * 3;

    // URL
    const urlP = spring({ frame, fps, delay: 48, config: { damping: 200 } });
    const urlY = interpolate(urlP, [0, 1], [15, 0]);

    // Phone
    const phoneP = spring({ frame, fps, delay: 60, config: { damping: 200 } });
    const phoneY = interpolate(phoneP, [0, 1], [15, 0]);

    // Fade out for transition into Scene 8
    // Sequence is 251 frames, overlap transition is 30 frames.
    const fadeOut = interpolate(frame, [221, 236], [1, 0], {
        extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });

    return (
        <AbsoluteFill>
            <SceneBackdrop />

            {/* Content Container with Zoom and FadeOut */}
            <AbsoluteFill style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 20,
                transform: `scale(${zoom})`,
                perspective: 1000,
                opacity: fadeOut,
            }}>
                {/* CTA headline - 3D perspective */}
                <div style={{
                    opacity: ctaP,
                    transform: `translateY(${ctaY}px) rotateX(${ctaRotX}deg)`,
                    textAlign: "center",
                }}>
                    <span style={{
                        fontFamily: inter, fontSize: 60, fontWeight: 800,
                        color: "#0b1a38", lineHeight: 1.2, letterSpacing: "-0.02em",
                    }}>
                        Transform Your Business{"\n"}
                        <span style={{ color: COLORS.accentBlue }}>Today</span>
                    </span>
                </div>

                {/* Accent line */}
                <div style={{
                    width: lineWidth, height: 3,
                    background: `linear-gradient(90deg, transparent, ${COLORS.accentTeal}, transparent)`,
                    boxShadow: `0 0 25px ${COLORS.accentTeal}35`,
                }} />

                {/* CTA Button - Glass with glow */}
                <div style={{
                    opacity: btnP,
                    transform: `scale(${btnScale}) translateY(${btnHover}px)`,
                    marginTop: 18,
                }}>
                    <div style={{
                        padding: "20px 64px",
                        background: `linear-gradient(135deg, ${COLORS.accentTeal}, ${COLORS.accentBlue})`,
                        borderRadius: 14,
                        boxShadow: `0 0 ${55 * glowPulse}px ${COLORS.accentTeal}50, 0 12px 40px rgba(0,0,0,0.3)`,
                        border: "1px solid rgba(255,255,255,0.2)",
                    }}>
                        <span style={{
                            fontFamily: inter, fontSize: 28, fontWeight: 700,
                            color: COLORS.white,
                            textShadow: "0 1px 0 rgba(255,255,255,0.2)",
                        }}>
                            Request a Demo
                        </span>
                    </div>
                </div>

                {/* Website - glass pill */}
                <div style={{
                    opacity: urlP,
                    transform: `translateY(${urlY}px)`,
                    marginTop: 16,
                    padding: "10px 32px",
                    borderRadius: 30,
                    background: "rgba(255,255,255,0.75)",
                    border: `1px solid ${COLORS.accentBlue}30`,
                    backdropFilter: "blur(8px)",
                    boxShadow: "0 8px 22px rgba(80,115,200,0.12), inset 0 1px 0 rgba(255,255,255,0.9)",
                }}>
                    <span style={{
                        fontFamily: inter, fontSize: 24, fontWeight: 600,
                        color: COLORS.accentBlue, letterSpacing: "0.06em",
                    }}>
                        cnlerp.com
                    </span>
                </div>

                {/* Phone number - with icon */}
                <div style={{
                    opacity: phoneP,
                    transform: `translateY(${phoneY}px)`,
                    display: "flex", alignItems: "center", gap: 14, marginTop: 8,
                    padding: "8px 24px",
                    borderRadius: 30,
                    background: "rgba(255,255,255,0.6)",
                    border: "1px solid rgba(190,210,245,0.7)",
                }}>
                    {/* Phone icon */}
                    <svg width={18} height={18} viewBox="0 0 24 24" fill="none">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="#5a6b8a" />
                    </svg>
                    <span style={{ fontFamily: inter, fontSize: 20, fontWeight: 600, color: "#1a2840" }}>
                        +91 98866 75666
                    </span>
                    {/* WhatsApp icon */}
                    <div style={{ width: 1, height: 16, background: "rgba(120,140,180,0.3)" }} />
                    <span style={{ fontFamily: inter, fontSize: 14, fontWeight: 400, color: "#7787a3" }}>
                        Call / WhatsApp
                    </span>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
