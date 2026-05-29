import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS } from "../shared/theme";
import { inter } from "../shared/fonts";

export const FeatureCard: React.FC<{
    icon: string;
    title: string;
    description: string;
    index: number;
}> = ({ icon, title, description, index }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entrance = spring({
        frame,
        fps,
        delay: index * 4,
        config: { damping: 200 },
    });

    const translateX = interpolate(entrance, [0, 1], [60, 0]);

    return (
        <div
            style={{
                opacity: entrance,
                transform: `translateX(${translateX}px)`,
                display: "flex",
                alignItems: "center",
                gap: 40,
                padding: "32px 48px",
                background: COLORS.white,
                borderRadius: 20,
                border: `1px solid ${COLORS.border}`,
                boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
            }}
        >
            <div
                style={{
                    fontSize: 72,
                    width: 110,
                    height: 110,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: `${COLORS.primary}0A`,
                    borderRadius: 24,
                    flexShrink: 0,
                }}
            >
                {icon}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span
                    style={{
                        fontFamily: inter,
                        fontSize: 36,
                        fontWeight: 700,
                        color: COLORS.textPrimary,
                    }}
                >
                    {title}
                </span>
                <span
                    style={{
                        fontFamily: inter,
                        fontSize: 24,
                        fontWeight: 400,
                        color: COLORS.textSecondary,
                        lineHeight: 1.4,
                    }}
                >
                    {description}
                </span>
            </div>
        </div>
    );
};
