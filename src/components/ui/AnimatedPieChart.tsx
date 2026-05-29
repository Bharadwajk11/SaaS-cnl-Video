import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { COLORS } from "../shared/theme";

const SEGMENTS = [
    { value: 45, color: COLORS.accentPink },
    { value: 20, color: COLORS.accentGreen },
    { value: 15, color: COLORS.accentTeal },
    { value: 12, color: COLORS.accentPurple },
    { value: 8, color: COLORS.accentOrange },
];

export const AnimatedPieChart: React.FC<{
    delay?: number;
    size?: number;
}> = ({ delay = 0, size = 180 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const progress = interpolate(frame, [delay, delay + 2 * fps], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    const center = size / 2;
    const radius = size / 2 - 4;
    const total = SEGMENTS.reduce((a, s) => a + s.value, 0);
    let cumulativeAngle = -90;

    return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
            {SEGMENTS.map((seg, i) => {
                const angle = (seg.value / total) * 360 * progress;
                const startAngle = cumulativeAngle;
                cumulativeAngle += (seg.value / total) * 360;
                const endAngle = startAngle + angle;

                const startRad = (startAngle * Math.PI) / 180;
                const endRad = (endAngle * Math.PI) / 180;

                const x1 = center + radius * Math.cos(startRad);
                const y1 = center + radius * Math.sin(startRad);
                const x2 = center + radius * Math.cos(endRad);
                const y2 = center + radius * Math.sin(endRad);

                const largeArc = angle > 180 ? 1 : 0;

                if (angle <= 0) return null;

                return (
                    <path
                        key={i}
                        d={`M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`}
                        fill={seg.color}
                    />
                );
            })}
        </svg>
    );
};
