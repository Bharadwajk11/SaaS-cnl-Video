import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS } from "../shared/theme";
import { inter } from "../shared/fonts";

export const KPICard: React.FC<{
    title: string;
    value: number;
    prefix?: string;
    color: string;
    index: number;
}> = ({ title, value, prefix = "Rs.", color, index }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entrance = spring({
        frame,
        fps,
        delay: index * 6,
        config: { damping: 200 },
    });

    const counterProgress = spring({
        frame,
        fps,
        delay: index * 6 + 15,
        config: { damping: 200 },
        durationInFrames: Math.round(1.2 * fps),
    });

    const currentValue = Math.round(interpolate(counterProgress, [0, 1], [0, value]));
    const formatted =
        currentValue >= 100000
            ? `${prefix} ${(currentValue / 100000).toFixed(1)}L`
            : currentValue >= 1000
                ? `${prefix} ${(currentValue / 1000).toFixed(1)}K`
                : `${prefix} ${currentValue.toLocaleString("en-IN")}`;

    const translateY = interpolate(entrance, [0, 1], [40, 0]);

    return (
        <div
            style={{
                opacity: entrance,
                transform: `translateY(${translateY}px)`,
                background: color,
                borderRadius: 12,
                padding: "14px 20px",
                minWidth: 180,
                display: "flex",
                flexDirection: "column",
                gap: 8,
                boxShadow: `0 4px 16px ${color}33`,
            }}
        >
            <span
                style={{
                    fontFamily: inter,
                    fontSize: 16,
                    fontWeight: 600,
                    color: COLORS.white,
                    textAlign: "center",
                    letterSpacing: "0.02em",
                }}
            >
                {title}
            </span>
            <div
                style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.2)",
                    margin: "0 auto",
                }}
            />
            <span
                style={{
                    fontFamily: inter,
                    fontSize: 24,
                    fontWeight: 700,
                    color: COLORS.white,
                    textAlign: "center",
                }}
            >
                {formatted}
            </span>
            <span
                style={{
                    fontFamily: inter,
                    fontSize: 11,
                    fontWeight: 400,
                    color: "rgba(255,255,255,0.7)",
                    textAlign: "center",
                }}
            >
                0% from last week
            </span>
        </div>
    );
};
