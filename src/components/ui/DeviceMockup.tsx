import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { COLORS } from "../shared/theme";

export const DeviceMockup: React.FC<{
    type: "mac" | "tablet" | "phone";
    delay?: number;
    children: React.ReactNode;
}> = ({ type, delay = 0, children }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entrance = spring({
        frame,
        fps,
        delay,
        config: { damping: 200 },
    });

    const translateY = interpolate(entrance, [0, 1], [50, 0]);

    const dimensions = {
        mac: { width: 700, height: 440, bezel: 10, bottomBar: 28 },
        tablet: { width: 320, height: 440, bezel: 10, bottomBar: 0 },
        phone: { width: 170, height: 340, bezel: 8, bottomBar: 0 },
    };

    const d = dimensions[type];

    return (
        <div
            style={{
                opacity: entrance,
                transform: `translateY(${translateY}px)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            {/* Mac-style frame */}
            <div
                style={{
                    background: type === "mac"
                        ? "linear-gradient(180deg, #E8E8ED 0%, #D2D2D7 100%)"
                        : "#2D3748",
                    borderRadius: type === "phone" ? 28 : type === "tablet" ? 16 : "12px 12px 0 0",
                    padding: type === "mac" ? `${d.bezel + 16}px ${d.bezel}px ${d.bezel}px` : d.bezel,
                    position: "relative",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
                }}
            >
                {/* Mac traffic lights */}
                {type === "mac" && (
                    <div
                        style={{
                            position: "absolute",
                            top: 10,
                            left: 14,
                            display: "flex",
                            gap: 6,
                        }}
                    >
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FF5F57" }} />
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#FFBD2E" }} />
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28CA41" }} />
                    </div>
                )}

                {/* Screen */}
                <div
                    style={{
                        width: d.width,
                        height: d.height,
                        borderRadius: type === "mac" ? 4 : type === "phone" ? 20 : 8,
                        overflow: "hidden",
                        background: COLORS.background,
                        position: "relative",
                    }}
                >
                    {children}
                </div>
            </div>

            {/* Mac base/stand */}
            {type === "mac" && (
                <>
                    <div
                        style={{
                            width: d.width + 20,
                            height: 4,
                            background: "linear-gradient(180deg, #C9C9CE, #B8B8BD)",
                        }}
                    />
                    <div
                        style={{
                            width: 160,
                            height: d.bottomBar,
                            background: "linear-gradient(180deg, #D5D5DA 0%, #BBBBC0 100%)",
                            borderRadius: "0 0 4px 4px",
                        }}
                    />
                </>
            )}
        </div>
    );
};
