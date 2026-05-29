import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

/**
 * NoiseOverlay - cinematic film grain using SVG feTurbulence.
 * Apply on top of every scene for that premium Apple/Google feel.
 * Very subtle: opacity ~0.035 so it adds texture without distracting.
 */
export const NoiseOverlay: React.FC<{ opacity?: number }> = ({
    opacity = 0.045, // Slightly higher to hide banding
}) => {
    const frame = useCurrentFrame();
    // Cycle through seeds for animated grain
    const seed = Math.floor(frame * 0.5) % 100;

    return (
        <AbsoluteFill
            style={{
                pointerEvents: "none",
                mixBlendMode: "overlay",
                opacity,
                zIndex: 9999,
            }}
        >
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <filter id={`noise-${seed}`}>
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.95"
                        numOctaves={4}
                        seed={seed}
                        stitchTiles="stitch"
                    />
                    <feColorMatrix type="saturate" values="0" />
                </filter>
                <rect
                    width="100%"
                    height="100%"
                    filter={`url(#noise-${seed})`}
                />
            </svg>
        </AbsoluteFill>
    );
};

