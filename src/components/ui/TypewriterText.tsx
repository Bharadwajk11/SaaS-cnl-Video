import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { inter } from "../shared/fonts";
import { COLORS } from "../shared/theme";

export const TypewriterText: React.FC<{
    text: string;
    fontSize?: number;
    color?: string;
    delay?: number;
    speed?: number;
}> = ({
    text,
    fontSize = 42,
    color = COLORS.textPrimary,
    delay = 0,
    speed = 2,
}) => {
        const frame = useCurrentFrame();

        const charsToShow = interpolate(
            frame,
            [delay, delay + text.length * speed],
            [0, text.length],
            {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.linear,
            }
        );

        const displayedText = text.slice(0, Math.round(charsToShow));
        const cursorOpacity = frame > delay ? (Math.sin(frame * 0.3) > 0 ? 1 : 0) : 0;

        return (
            <span
                style={{
                    fontFamily: inter,
                    fontSize,
                    fontWeight: 500,
                    color,
                    letterSpacing: "-0.01em",
                }}
            >
                {displayedText}
                <span style={{ opacity: cursorOpacity, color: COLORS.primary }}>|</span>
            </span>
        );
    };
