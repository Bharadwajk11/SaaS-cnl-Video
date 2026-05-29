import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    useVideoConfig,
    spring,
    interpolate,
} from "remotion";
import { COLORS } from "../shared/theme";
import { inter } from "../shared/fonts";
import { SceneBackdrop } from "../shared/SceneBackdrop";
import { CodedDashboard, CodedDashboardMobile } from "../ui/CodedDashboard";

// Renders the right layout per device and scales it to fit (no awkward cropping).
// Desktop → full dashboard fit-to-contain & centered. Mobile/tablet → portrait
// app fit-to-width, top-aligned (shows the top of the page, like a real scroll).
const DeviceScreen: React.FC<{ w: number; h: number; mobile?: boolean }> = ({ w, h, mobile }) => {
    const DW = mobile ? 360 : 1100;
    const DH = mobile ? 720 : 580;
    const s = mobile ? w / DW : Math.min(w / DW, h / DH);
    const left = (w - DW * s) / 2;
    const top = mobile ? 0 : (h - DH * s) / 2;
    return (
        <div style={{ width: w, height: h, overflow: "hidden", position: "relative", background: "#fff" }}>
            <div style={{
                position: "absolute", width: DW, height: DH,
                transform: `scale(${s})`, transformOrigin: "top left",
                left, top,
            }}>
                {mobile ? <CodedDashboardMobile /> : <CodedDashboard />}
            </div>
        </div>
    );
};

export const Scene6_MultiDevice: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const titleP = spring({ frame, fps, delay: 5, config: { damping: 15, stiffness: 100 } });
    const titleY = interpolate(titleP, [0, 1], [25, 0]);
    const titleRotX = interpolate(titleP, [0, 1], [5, 0]);

    // Unified entrance zoom-out
    const zoomP = spring({ frame, fps, delay: 0, config: { damping: 15, stiffness: 60 } });
    const zoom = interpolate(zoomP, [0, 1], [1.1, 1]);

    // Devices - smoother springs + floating
    const macEntrance = spring({ frame, fps, delay: 10, config: { damping: 14, stiffness: 80 } });
    const tabletEntrance = spring({ frame, fps, delay: 20, config: { damping: 14, stiffness: 80 } });
    const phoneEntrance = spring({ frame, fps, delay: 25, config: { damping: 14, stiffness: 80 } });

    const float = (i: number) => Math.sin(frame * 0.04 + i) * 10;

    // Trust stats
    const statsEntrance = spring({ frame, fps, delay: 40, config: { damping: 200 } });

    // Demo badge
    const badgeP = spring({ frame, fps, delay: 55, config: { damping: 14, stiffness: 90 } });
    const badgeScale = interpolate(badgeP, [0, 1], [0.85, 1]);

    return (
        <AbsoluteFill>
            <SceneBackdrop />
            <AbsoluteFill style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center", gap: 30,
                transform: `scale(${zoom})`,
                perspective: 1200,
            }}>

                {/* Title - 3D perspective */}
                <div style={{
                    opacity: titleP,
                    transform: `translateY(${titleY}px) rotateX(${titleRotX}deg)`,
                }}>
                    <span style={{
                        fontFamily: inter, fontSize: 48, fontWeight: 800, color: "#0b1a38",
                        letterSpacing: "-0.02em",
                    }}>
                        Access{" "}<span style={{ color: COLORS.accentBlue }}>Anywhere</span>, Any Device
                    </span>
                </div>

                {/* Devices */}
                <div style={{ display: "flex", alignItems: "flex-end", gap: 30, transformStyle: "preserve-3d" }}>
                    {/* Phone */}
                    <div style={{
                        opacity: phoneEntrance,
                        transform: `translateY(${interpolate(phoneEntrance, [0, 1], [40, float(0)])}px) rotateY(-10deg) translateZ(50px)`
                    }}>
                        <div style={{ background: "#16203a", borderRadius: 24, padding: 6, boxShadow: "0 24px 60px rgba(30,60,120,0.28)" }}>
                            <div style={{ width: 140, height: 280, borderRadius: 20, overflow: "hidden" }}>
                                <DeviceScreen w={140} h={280} mobile />
                            </div>
                        </div>
                    </div>

                    {/* Mac */}
                    <div style={{
                        opacity: macEntrance,
                        transform: `translateY(${interpolate(macEntrance, [0, 1], [40, float(1)])}px) rotateX(5deg)`
                    }}>
                        <div style={{
                            background: "linear-gradient(180deg, #E8E8ED 0%, #D2D2D7 100%)",
                            borderRadius: "10px 10px 0 0",
                            padding: "12px 8px 8px", // Slimmer top bar
                            boxShadow: "0 40px 90px rgba(30,60,120,0.3)",
                            position: "relative",
                        }}>
                            <div style={{ position: "absolute", top: 4, left: 14, display: "flex", gap: 5 }}>
                                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF5F57" }} />
                                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#FFBD2E" }} />
                                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#28CA41" }} />
                            </div>
                            <div style={{ width: 560, height: 340, borderRadius: 4, overflow: "hidden" }}>
                                <DeviceScreen w={560} h={340} />
                            </div>
                        </div>
                        <div style={{ width: 576, height: 4, background: "#B8B8BD", margin: "0 auto" }} />
                        <div style={{ width: 140, height: 12, background: "#C9C9CE", borderRadius: "0 0 4px 4px", margin: "0 auto" }} />
                    </div>

                    {/* Tablet */}
                    <div style={{
                        opacity: tabletEntrance,
                        transform: `translateY(${interpolate(tabletEntrance, [0, 1], [40, float(2)])}px) rotateY(10deg) translateZ(30px)`
                    }}>
                        <div style={{ background: "#26324a", borderRadius: 14, padding: 8, boxShadow: "0 24px 60px rgba(30,60,120,0.28)" }}>
                            <div style={{ width: 260, height: 360, borderRadius: 8, overflow: "hidden" }}>
                                <DeviceScreen w={260} h={360} mobile />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trust bar + Demo badge */}
                <div style={{ display: "flex", alignItems: "center", gap: 40, opacity: statsEntrance }}>
                    <div style={{ display: "flex", gap: 30 }}>
                        {[
                            { n: "10+", l: "Modules" },
                            { n: "500+", l: "Businesses" },
                            { n: "24/7", l: "Support" },
                        ].map((s, i) => (
                            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                                <span style={{ fontFamily: inter, fontSize: 32, fontWeight: 900, color: "#0b1a38" }}>{s.n}</span>
                                <span style={{ fontFamily: inter, fontSize: 13, fontWeight: 500, color: "#64748b" }}>{s.l}</span>
                            </div>
                        ))}
                    </div>

                    <div style={{
                        opacity: badgeP,
                        transform: `scale(${badgeScale})`,
                        padding: "10px 28px",
                        border: `1.5px solid ${COLORS.accentBlue}33`,
                        borderRadius: 30,
                        background: "rgba(255,255,255,0.75)",
                        backdropFilter: "blur(8px)",
                        boxShadow: `0 8px 22px rgba(80,115,200,0.14), inset 0 1px 0 rgba(255,255,255,0.9)`,
                    }}>
                        <span style={{ fontFamily: inter, fontSize: 16, fontWeight: 700, color: COLORS.accentBlue }}>
                            Schedule a Personalized Demo
                        </span>
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};

