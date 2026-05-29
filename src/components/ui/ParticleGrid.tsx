import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { COLORS } from "../shared/theme";

const DOT_COUNT_X = 20;
const DOT_COUNT_Y = 12;

export const ParticleGrid: React.FC<{
    delay?: number;
    color?: string;
}> = ({ delay = 0, color = COLORS.primary }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame, [delay, delay + fps], [0, 0.08], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    const dots: React.ReactNode[] = [];
    for (let y = 0; y < DOT_COUNT_Y; y++) {
        for (let x = 0; x < DOT_COUNT_X; x++) {
            const wave = Math.sin((frame - delay) * 0.05 + x * 0.3 + y * 0.2);
            const dotOpacity = interpolate(wave, [-1, 1], [0.3, 1]);
            const dotScale = interpolate(wave, [-1, 1], [0.6, 1.2]);

            dots.push(
                <circle
                    key={`${x}-${y}`}
                    cx={x * (1920 / DOT_COUNT_X) + 48}
                    cy={y * (1080 / DOT_COUNT_Y) + 45}
                    r={2 * dotScale}
                    fill={color}
                    opacity={dotOpacity}
                />
            );
        }
    }

    return (
        <svg
            width={1920}
            height={1080}
            style={{ position: "absolute", top: 0, left: 0, opacity }}
        >
            {dots}
        </svg>
    );
};
