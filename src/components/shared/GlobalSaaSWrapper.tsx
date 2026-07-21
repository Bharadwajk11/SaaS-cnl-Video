import React from "react";
import { AbsoluteFill } from "remotion";
import { APP_BG } from "./theme";

/**
 * GlobalSaaSWrapper — consistent light background across all scenes.
 */
export const GlobalSaaSWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <AbsoluteFill
            style={{
                background: APP_BG,
                overflow: "hidden",
            }}
        >
            {/* Subtle dot grid */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: "radial-gradient(circle, #b0c2ee 1px, transparent 1px)",
                    backgroundSize: "34px 34px",
                    opacity: 0.30,
                    pointerEvents: "none",
                }}
            />
            {/* Soft center glow */}
            <div
                style={{
                    position: "absolute",
                    left: "10%", right: "10%",
                    top: "8%", bottom: "8%",
                    background: "radial-gradient(ellipse at 50% 42%, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0) 68%)",
                    filter: "blur(48px)",
                    pointerEvents: "none",
                }}
            />
            {/* Children (scenes) render on top */}
            <AbsoluteFill style={{ zIndex: 2 }}>
                {children}
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
