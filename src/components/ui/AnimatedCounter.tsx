import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS } from "../shared/theme";
import { inter } from "../shared/fonts";

export const AnimatedCounter: React.FC<{
    value: number;
    prefix?: string;
    suffix?: string;
    color?: string;
    fontSize?: number;
    delay?: number;
}> = ({
    value,
    prefix = "",
    suffix = "",
    color = COLORS.textPrimary,
    fontSize = 48,
    delay = 0,
}) => {
        const frame = useCurrentFrame();
        const { fps } = useVideoConfig();

        const progress = spring({
            frame,
            fps,
            delay,
            config: { damping: 200 },
            durationInFrames: Math.round(1.5 * fps),
        });

        const currentValue = Math.round(interpolate(progress, [0, 1], [0, value]));

        const formatted =
            currentValue >= 100000
                ? `${(currentValue / 100000).toFixed(1)}L`
                : currentValue >= 1000
                    ? `${(currentValue / 1000).toFixed(1)}K`
                    : currentValue.toLocaleString("en-IN");

        return (
            <span
                style={{
                    fontFamily: inter,
                    fontSize,
                    fontWeight: 700,
                    color,
                    letterSpacing: "-0.02em",
                }}
            >
                {prefix}
                {formatted}
                {suffix}
            </span>
        );
    };
