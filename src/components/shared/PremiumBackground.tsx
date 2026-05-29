import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { NoiseOverlay } from "./NoiseOverlay";

// ===================================================================
// ALIGNBOOKS EXACT BRAND BACKGROUND
// Deep navy gradient with bottom-left cinematic light flare and noise.
// ===================================================================

const BASE = {
    darkNavy: "#061022",
    midNavy: "#0f2042",
    flare: "#ffffff",
} as const;

interface PremiumBackgroundProps {
    children?: React.ReactNode;
}

export const PremiumBackground: React.FC<PremiumBackgroundProps> = ({
    children,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Subtle breath animation for the background focal point
    const focalX = interpolate(Math.sin(frame * 0.005), [-1, 1], [45, 55]);
    const focalY = interpolate(Math.cos(frame * 0.004), [-1, 1], [40, 50]);

    // Bottom-left Flare animation
    const flareP = spring({ frame, fps, delay: 0, config: { damping: 30, stiffness: 60 } });
    const flareScale = interpolate(flareP, [0, 1], [0.8, 1]);
    const flareOpacity = interpolate(flareP, [0, 1], [0, 0.4]);

    return (
        <AbsoluteFill
            style={{
                // Base smooth gradient
                background: `radial-gradient(ellipse at ${focalX}% ${focalY}%, ${BASE.midNavy} 0%, ${BASE.darkNavy} 100%)`,
                overflow: "hidden",
                zIndex: 0,
            }}
        >
            {/* Cinematic Bottom-Left Flare (like in AlignBooks screenshot) */}
            <div
                style={{
                    position: "absolute",
                    left: "-10%",
                    bottom: "-20%",
                    width: 1000,
                    height: 800,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${BASE.flare} 0%, ${BASE.midNavy} 40%, transparent 70%)`,
                    filter: "blur(120px)",
                    transform: `scale(${flareScale})`,
                    opacity: flareOpacity,
                    pointerEvents: "none",
                }}
            />

            {/* Subtle Right Side highlight */}
            <div
                style={{
                    position: "absolute",
                    right: "-10%",
                    top: "10%",
                    width: 600,
                    height: 800,
                    borderRadius: "50%",
                    background: `radial-gradient(ellipse, #1c366e 0%, transparent 60%)`,
                    filter: "blur(100px)",
                    opacity: 0.3,
                    pointerEvents: "none",
                }}
            />

            {/* Content goes here */}
            <div style={{ position: "relative", width: "100%", height: "100%", zIndex: 1 }}>
                {children}
            </div>

            {/* Consistent cinematic film grain over EVERYTHING */}
            <NoiseOverlay opacity={0.05} />
        </AbsoluteFill>
    );
};
