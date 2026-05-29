import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { COLORS } from "../shared/theme";

const BAR_DATA = [
    { value: 38000, color: COLORS.accentGreen },
    { value: 3500, color: COLORS.accentGreen },
    { value: 2000, color: COLORS.accentGreen },
    { value: 1500, color: COLORS.accentGreen },
    { value: 800, color: COLORS.accentGreen },
];

export const AnimatedBarChart: React.FC<{
    delay?: number;
    width?: number;
    height?: number;
    barColor?: string;
}> = ({ delay = 0, width = 360, height = 200, barColor }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const maxVal = Math.max(...BAR_DATA.map((d) => d.value));
    const barWidth = Math.min(30, (width - 50) / BAR_DATA.length - 8);

    return (
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
            {/* Y-axis grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((frac, i) => (
                <line
                    key={i}
                    x1={40}
                    y1={10 + (height - 30) * (1 - frac)}
                    x2={width}
                    y2={10 + (height - 30) * (1 - frac)}
                    stroke={COLORS.border}
                    strokeWidth={0.5}
                />
            ))}

            {BAR_DATA.map((bar, i) => {
                const barHeight = spring({
                    frame,
                    fps,
                    delay: delay + i * 5,
                    config: { damping: 200 },
                });
                const h = (bar.value / maxVal) * (height - 40) * barHeight;
                const x = 50 + i * (barWidth + 16);
                const y = height - 20 - h;

                return (
                    <rect
                        key={i}
                        x={x}
                        y={y}
                        width={barWidth}
                        height={h}
                        rx={3}
                        fill={barColor || bar.color}
                    />
                );
            })}
        </svg>
    );
};
