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

export const Scene8_CTA: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Logo entrance
    const logoP = spring({ frame, fps, delay: 0, config: { damping: 14, stiffness: 80 } });
    const entranceScale = interpolate(logoP, [0, 1], [0.7, 1]);
    const continuousZoom = interpolate(frame, [0, 85], [1, 1.05]);
    const logoScale = entranceScale * continuousZoom;
    const logoRotX = interpolate(logoP, [0, 1], [15, 0]);

    // Line
    const lineP = spring({ frame, fps, delay: 5, config: { damping: 200 } });
    const lineWidth = interpolate(lineP, [0, 1], [0, 320]);

    // Tagline
    const tagP = spring({ frame, fps, delay: 10, config: { damping: 15, stiffness: 100 } });
    const tagY = interpolate(tagP, [0, 1], [12, 0]);


    // Fade to black
    const fadeOut = interpolate(frame, [65, 85], [0, 1], {
        extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });

    return (
        <AbsoluteFill>
            <SceneBackdrop />

            {/* Content */}
            <AbsoluteFill style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 12,
            }}>
                {/* Logo - 3D perspective */}
                <div style={{
                    opacity: logoP,
                    transform: `scale(${logoScale}) perspective(500px) rotateX(${logoRotX}deg)`,
                }}>
                    <span style={{
                        fontFamily: inter, fontSize: 88, fontWeight: 900,
                        color: "#0b1a38", letterSpacing: "-0.02em",
                        textShadow: `0 0 50px ${COLORS.accentBlue}22`,
                    }}>
                        C&L
                    </span>
                </div>

                {/* Line */}
                <div style={{
                    width: lineWidth, height: 2,
                    background: `linear-gradient(90deg, transparent, ${COLORS.accentTeal}, transparent)`,
                    boxShadow: `0 0 20px ${COLORS.accentTeal}30`,
                }} />

                {/* Tagline */}
                <div style={{ opacity: tagP, transform: `translateY(${tagY}px)` }}>
                    <span style={{
                        fontFamily: inter, fontSize: 26, fontWeight: 600,
                        color: COLORS.accentBlue,
                        letterSpacing: "0.05em",
                    }}>
                        Step Up to Success!
                    </span>
                </div>
            </AbsoluteFill>

            {/* Fade to white (stays in the light theme) */}
            <AbsoluteFill style={{ background: "#f4f8ff", opacity: fadeOut }} />
        </AbsoluteFill>
    );
};

