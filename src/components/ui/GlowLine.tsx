import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS } from "../shared/theme";

export const GlowLine: React.FC<{
    delay?: number;
    width?: number;
    color?: string;
}> = ({ delay = 0, width = 600, color = COLORS.primary }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const progress = spring({
        frame,
        fps,
        delay,
        config: { damping: 200 },
    });

    const lineWidth = interpolate(progress, [0, 1], [0, width]);

    return (
        <div
            style={{
                width: lineWidth,
                height: 3,
                background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
                borderRadius: 2,
                boxShadow: `0 0 16px ${color}44`,
            }}
        />
    );
};
