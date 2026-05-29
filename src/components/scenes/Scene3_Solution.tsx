import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    useVideoConfig,
    spring,
    interpolate,
    Sequence,
} from "remotion";
import { COLORS } from "../shared/theme";
import { inter } from "../shared/fonts";

// ===== Glass Feature Card (Matching Reference 3D Style) =====
const GlassFeatureCard: React.FC<{
    delay: number;
    title: string;
    icon: React.ReactNode;
    color: string;
    rotateX: number;
    rotateY: number;
    translateY?: number;
}> = ({ delay, title, icon, color, rotateX, rotateY, translateY = 0 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p = spring({ frame, fps, delay, config: { damping: 12, stiffness: 90 } });
    const scale = interpolate(p, [0, 1], [0.1, 1]);
    const opacity = interpolate(p, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });

    const floatY = Math.sin((frame - delay) * 0.05) * 12; // increased floating amplitude

    return (
        <div style={{
            opacity,
            transform: `translateY(${translateY + floatY}px) scale(${scale}) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
            background: "rgba(255, 255, 255, 0.85)", // Premium glass
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.8)",
            borderRadius: 20,
            padding: "24px 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            width: 280,
            boxShadow: "0 20px 40px rgba(0,0,0,0.15), inset 0 2px 0 rgba(255,255,255,1)",
        }}>
            <div style={{
                width: 64, height: 64, borderRadius: "50%",
                background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center",
                border: `1px solid ${color}30`,
            }}>
                {icon}
            </div>
            <span style={{ fontFamily: inter, fontWeight: 700, fontSize: 22, color: COLORS.textPrimary, textAlign: "center", lineHeight: 1.2 }}>
                {title}
            </span>
        </div>
    );
};

// ===== WhatsApp Chat Bubble =====
const ChatBubble: React.FC<{ text: string; isUser: boolean; delay: number }> = ({ text, isUser, delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const p = spring({ frame, fps, delay, config: { damping: 14, stiffness: 100 } });
    const scale = interpolate(p, [0, 1], [0.7, 1]);
    const y = interpolate(p, [0, 1], [10, 0]);

    return (
        <div style={{
            opacity: p, transform: `scale(${scale}) translateY(${y}px)`,
            alignSelf: isUser ? "flex-end" : "flex-start",
            maxWidth: 300, padding: "12px 18px",
            background: isUser ? "#DCF8C6" : COLORS.white,
            borderRadius: isUser ? "18px 4px 18px 18px" : "4px 18px 18px 18px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}>
            <span style={{ fontFamily: inter, fontSize: 15, fontWeight: 500, color: COLORS.textPrimary }}>{text}</span>
        </div>
    );
};

const WhatsAppLogo: React.FC<{ size?: number }> = ({ size = 28 }) => (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
        <path
            d="M16.02 2.7C8.7 2.7 2.75 8.6 2.75 15.86c0 2.36.64 4.66 1.84 6.68L2.65 29.3l6.96-1.82a13.38 13.38 0 0 0 6.41 1.63c7.32 0 13.27-5.9 13.27-13.17S23.34 2.7 16.02 2.7Z"
            fill="#25D366"
        />
        <path
            d="M23.42 19.64c-.31.87-1.56 1.6-2.19 1.7-.56.08-1.28.12-2.06-.13-.48-.15-1.09-.35-1.87-.69-3.29-1.42-5.44-4.7-5.6-4.91-.16-.22-1.34-1.76-1.34-3.36 0-1.6.85-2.38 1.15-2.7.3-.33.66-.41.88-.41h.63c.2.01.47-.08.73.55.28.66.95 2.27 1.03 2.44.08.16.13.36.03.57-.1.22-.15.35-.31.55-.16.19-.34.43-.48.58-.16.16-.33.34-.14.66.19.33.84 1.37 1.8 2.22 1.24 1.09 2.28 1.43 2.61 1.6.33.16.52.14.72-.08.2-.22.82-.95 1.04-1.28.22-.33.44-.27.75-.16.31.11 1.96.92 2.3 1.08.34.16.56.25.64.38.08.14.08.78-.23 1.65Z"
            fill="white"
        />
    </svg>
);

const WhatsAppBadge: React.FC<{ size?: number; compact?: boolean }> = ({ size = 44, compact = false }) => (
    <div
        style={{
            width: size,
            height: size,
            borderRadius: compact ? 14 : 16,
            background: "linear-gradient(145deg, rgba(37,211,102,0.26), rgba(37,211,102,0.08))",
            border: "1px solid rgba(37,211,102,0.42)",
            boxShadow: "0 14px 34px rgba(37,211,102,0.18), inset 0 1px 0 rgba(255,255,255,0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
        }}
    >
        <WhatsAppLogo size={Math.round(size * 0.58)} />
    </div>
);

// ===== Sales Invoice Mock aligned with Dashboard =====
const InvoiceMock: React.FC<{ delay: number }> = ({ delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const p = spring({ frame, fps, delay, config: { damping: 14, stiffness: 80 } });
    const y = interpolate(p, [0, 1], [50, 0]);
    const hover = Math.sin(frame * 0.03) * 4;

    const C = {
        navy: "#16265d",
        navyLight: "#1e3478",
        bg: "#f4f4f4",
        white: "#ffffff",
        text: "#212529",
        textMuted: "#6c757d",
        textLight: "#858796",
        border: "#e3e6f0",
        blue: "#4e73df",
        teal: "#20c997"
    };

    // Calculation Sequence Timings
    const startCalcFrame = delay + 45;
    const calcDuration = 30;

    // Row staggered entrance
    const getRowP = (i: number) => spring({ frame, fps, delay: delay + 10 + (i * 8), config: { damping: 12, stiffness: 100 } });

    // Calculation Pulse & Glow
    const calcProgress = interpolate(frame, [startCalcFrame, startCalcFrame + calcDuration], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const calcPulse = Math.sin(frame * 0.2) * calcProgress * 0.5;
    const badgeGlow = interpolate(calcProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    // Format numbers with commas
    const fmt = (v: number) => "Rs." + Math.floor(v).toLocaleString();

    const rows = [
        { item: "Premium Plastic Bowl 100", base: 10500 },
        { item: "Stainless Steel Box 50", base: 7250 },
        { item: "CGST @9%", tax: 1597 },
        { item: "SGST @9%", tax: 1597 },
    ];

    const total = 20944;

    return (
        <div style={{
            opacity: p,
            transform: `translateY(${y + hover}px) perspective(800px)`,
            background: C.white,
            borderRadius: 16, width: 440,
            boxShadow: "0 30px 90px rgba(0,0,0,0.4), 0 4px 20px rgba(0,0,0,0.1)",
            position: "relative",
            overflow: "hidden",
            display: "flex", flexDirection: "column"
        }}>
            {/* Navy Header matching Real-Time Dashboard */}
            <div style={{
                background: C.navy,
                padding: "24px 32px",
                display: "flex", justifyContent: "space-between", alignItems: "center"
            }}>
                <div>
                    <span style={{ fontFamily: inter, fontSize: 12, color: "rgba(255,255,255,0.7)", fontWeight: 600, letterSpacing: "0.05em" }}>TAX INVOICE</span>
                    <br />
                    <span style={{ fontFamily: inter, fontSize: 24, fontWeight: 800, color: C.white }}>INV-2026-0847</span>
                </div>
                <div style={{
                    background: interpolate(calcProgress, [0, 1], [0, 1]) > 0.1 ? C.blue : "rgba(255,255,255,0.1)",
                    padding: "8px 16px", borderRadius: 8,
                    boxShadow: badgeGlow > 0 ? `0 0 ${20 * badgeGlow}px ${C.blue}80` : "none",
                    transform: `scale(${1 + calcPulse * 0.1})`,
                    transition: "all 0.2s ease-out",
                }}>
                    <span style={{ fontFamily: inter, fontSize: 13, color: C.white, fontWeight: 700 }}>GST Auto-Calc</span>
                </div>
            </div>

            {/* Invoice Body */}
            <div style={{ padding: "32px", background: C.white }}>
                <div style={{ display: "flex", color: C.textLight, fontSize: 12, fontWeight: 600, marginBottom: 16 }}>
                    <div style={{ flex: 2 }}>ITEM</div>
                    <div style={{ flex: 1, textAlign: "right" }}>AMOUNT</div>
                </div>

                <div style={{ height: 1, background: C.border, marginBottom: 16 }} />

                {rows.map((row, i) => {
                    const rowP = getRowP(i);
                    const isTax = "tax" in row;

                    let displayAmt = "";
                    if (isTax) {
                        const val = interpolate(frame, [startCalcFrame + 5, startCalcFrame + calcDuration], [0, row.tax], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                        displayAmt = fmt(val);
                    } else {
                        displayAmt = fmt(row.base);
                    }

                    return (
                        <div key={i} style={{
                            display: "flex", padding: "12px 0",
                            borderBottom: i < rows.length - 1 ? `1px solid ${C.border}` : "none",
                            opacity: rowP,
                            transform: `translateY(${interpolate(rowP, [0, 1], [10, 0])}px)`,
                        }}>
                            <span style={{
                                flex: 2,
                                fontFamily: inter, fontSize: 15,
                                color: isTax ? (calcProgress > 0.2 ? C.text : C.textMuted) : C.text,
                                fontWeight: isTax ? 600 : 500,
                                transition: "color 0.3s ease",
                            }}>
                                {row.item}
                            </span>
                            <span style={{
                                flex: 1, textAlign: "right",
                                fontFamily: inter, fontSize: 15, fontWeight: 700,
                                color: isTax && calcProgress < 1 ? C.blue : C.text,
                                transition: "color 0.3s ease",
                            }}>
                                {displayAmt}
                            </span>
                        </div>
                    );
                })}

                <div style={{ height: 2, background: C.navyLight, marginTop: 24, marginBottom: 20, opacity: getRowP(3) }} />

                <div style={{
                    display: "flex", justifyContent: "space-between",
                    opacity: getRowP(3),
                    transform: `scale(${interpolate(calcProgress, [0.8, 1], [1, 1.05], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
                }}>
                    <span style={{ fontFamily: inter, fontSize: 22, fontWeight: 900, color: C.navy }}>Total</span>
                    <span style={{ fontFamily: inter, fontSize: 22, fontWeight: 900, color: C.navy }}>
                        {fmt(interpolate(frame, [startCalcFrame + 10, startCalcFrame + calcDuration + 5], [17750, total], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))}
                    </span>
                </div>
            </div>
        </div>
    );
};
export const Scene3_Solution: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Phase 1 animations
    const salesTitle = spring({ frame, fps, delay: 5, config: { damping: 15, stiffness: 100 } });
    const salesTitleY = interpolate(salesTitle, [0, 1], [25, 0]);
    const overlayP = spring({ frame, fps, delay: 80, config: { damping: 200 } });

    // Phase 2 animations
    const waTitle = spring({ frame: Math.max(0, frame - 150), fps, delay: 5, config: { damping: 15, stiffness: 100 } });
    const waTitleY = interpolate(waTitle, [0, 1], [25, 0]);
    const overlay2P = spring({ frame: Math.max(0, frame - 150), fps, delay: 80, config: { damping: 200 } });


    return (
        <AbsoluteFill>

            {/* Phase 1: Sales & Billing */}
            <Sequence durationInFrames={155}>
                <AbsoluteFill style={{
                    display: "flex", flexDirection: "row",
                    alignItems: "center", justifyContent: "center",
                    gap: 60, padding: "0 100px",
                }}>
                    {/* Left text */}
                    <div style={{
                        flex: 1, minWidth: 0,
                        display: "flex", flexDirection: "column", gap: 16,
                        opacity: salesTitle, transform: `translateY(${salesTitleY}px)`,
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{
                                width: 44, height: 44, borderRadius: 12,
                                background: `${COLORS.accentTeal}12`, border: `1px solid ${COLORS.accentTeal}25`,
                                display: "flex", alignItems: "center", justifyContent: "center",
                            }}>
                                <svg width={22} height={22} viewBox="0 0 24 24" fill="none">
                                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" fill={COLORS.accentTeal} />
                                </svg>
                            </div>
                            <span style={{ fontFamily: inter, fontSize: 16, fontWeight: 600, color: COLORS.accentTeal, letterSpacing: "0.15em", textTransform: "uppercase" }}>
                                Module 01
                            </span>
                        </div>
                        <span style={{
                            fontFamily: inter, fontSize: 60, fontWeight: 800, color: COLORS.white, lineHeight: 1.15,
                            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
                        }}>
                            Sales &{"\n"}Billing
                        </span>
                        <span style={{ fontFamily: inter, fontSize: 24, fontWeight: 400, color: "rgba(255,255,255,0.55)", lineHeight: 1.6, maxWidth: 500 }}>
                            Quotation to invoice in seconds.{"\n"}GST auto-calculated. Zero errors.
                        </span>
                        <div style={{
                            opacity: overlayP, padding: "8px 20px",
                            background: "rgba(32,201,151,0.08)",
                            border: `1px solid ${COLORS.accentTeal}25`,
                            borderRadius: 24, alignSelf: "flex-start",
                            backdropFilter: "blur(8px)",
                        }}>
                            <span style={{ fontFamily: inter, fontSize: 14, fontWeight: 600, color: COLORS.accentTeal }}>
                                All-in-one Cloud ERP - GST Ready
                            </span>
                        </div>
                    </div>
                    {/* Right invoice */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <InvoiceMock delay={18} />
                    </div>
                </AbsoluteFill>
            </Sequence>

            {/* Phase 2: WhatsApp Bot */}
            <Sequence from={150} durationInFrames={140}>
                {(() => {
                    // Start fading out at frame 125 of this local sequence (which is frame 275 globally)
                    // The next sequence starts at frame 290, ensuring a clean handoff
                    const phase2Exit = interpolate(frame - 150, [115, 135], [1, 0], { extrapolateRight: "clamp" });
                    return (
                        <AbsoluteFill style={{
                            display: "flex", flexDirection: "row",
                            alignItems: "center", justifyContent: "center",
                            gap: 80, padding: "0 140px",
                            opacity: phase2Exit,
                        }}>
                            {/* Left: WhatsApp mockup with 3D tilt */}
                            {(() => {
                                const waCardP = spring({ frame: Math.max(0, frame - 150), fps, delay: 8, config: { damping: 14, stiffness: 80 } });
                                const waCardY = interpolate(waCardP, [0, 1], [40, 0]);
                                const waCardRotY = interpolate(waCardP, [0, 1], [6, 0]);
                                const waHover = Math.sin(frame * 0.03) * 4;
                                return (
                                    <div style={{
                                        opacity: waCardP,
                                        transform: `translateY(${waCardY + waHover}px) perspective(600px) rotateY(${waCardRotY}deg)`,
                                        width: 380, background: "#E5DDD5",
                                        borderRadius: 24, padding: 18,
                                        display: "flex", flexDirection: "column", gap: 10,
                                        boxShadow: "0 24px 72px rgba(0,0,0,0.35), 0 4px 16px rgba(0,0,0,0.1)",
                                    }}>
                                        <div style={{
                                            background: "linear-gradient(135deg, #075E54 0%, #128C7E 50%, #25D366 140%)", borderRadius: "18px 18px 0 0",
                                            padding: "12px 16px", marginTop: -18, marginLeft: -18, marginRight: -18,
                                            display: "flex", alignItems: "center", gap: 12,
                                            boxShadow: "0 10px 22px rgba(7,94,84,0.2)",
                                        }}>
                                            <div style={{ width: 42, height: 42, borderRadius: "50%", background: "rgba(255,255,255,0.14)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.24)" }}>
                                                <WhatsAppLogo size={27} />
                                            </div>
                                            <div>
                                                <span style={{ fontFamily: inter, fontSize: 16, fontWeight: 700, color: COLORS.white }}>C&L Bot</span>
                                                <br />
                                                <span style={{ fontFamily: inter, fontSize: 11, color: "rgba(255,255,255,0.7)" }}>Online</span>
                                            </div>
                                        </div>
                                        <ChatBubble text="Check my balance" isUser={true} delay={10} />
                                        <ChatBubble text="Your balance is Rs.1,25,340. Last payment: Rs.15,000 on 28 Feb." isUser={false} delay={25} />
                                        <ChatBubble text="Track order #4521" isUser={true} delay={45} />
                                        <ChatBubble text="Order #4521: Shipped. Expected: 6 Mar" isUser={false} delay={60} />
                                        <ChatBubble text="Place new order" isUser={true} delay={80} />
                                        <ChatBubble text="Sure. Send product name & qty. I'll create a sales order 24x7." isUser={false} delay={95} />
                                    </div>
                                );
                            })()}

                            {/* Right: Text */}
                            <div style={{
                                flex: 1, display: "flex", flexDirection: "column", gap: 16,
                                opacity: waTitle, transform: `translateY(${waTitleY}px)`,
                            }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                    <WhatsAppBadge compact />
                                    <span style={{ fontFamily: inter, fontSize: 16, fontWeight: 700, color: "#38d774", letterSpacing: "0.16em", textTransform: "uppercase" }}>
                                        Module 02
                                    </span>
                                </div>
                                <span style={{
                                    fontFamily: inter, fontSize: 60, fontWeight: 800, color: COLORS.white, lineHeight: 1.15,
                                    textShadow: "0 2px 20px rgba(0,0,0,0.3)",
                                }}>
                                    WhatsApp{"\n"}Bot
                                </span>
                                <span style={{ fontFamily: inter, fontSize: 24, fontWeight: 400, color: "rgba(255,255,255,0.55)", lineHeight: 1.6, maxWidth: 500 }}>
                                    AI-powered customer engagement.{"\n"}Check balance, track orders, place orders 24x7.
                                </span>
                                <div style={{
                                    opacity: overlay2P, padding: "8px 20px",
                                    background: "rgba(37,211,102,0.09)",
                                    border: "1px solid rgba(37,211,102,0.24)",
                                    borderRadius: 24, alignSelf: "flex-start",
                                    backdropFilter: "blur(8px)",
                                }}>
                                    <span style={{ fontFamily: inter, fontSize: 14, fontWeight: 700, color: "#38d774" }}>
                                        WhatsApp Automation - 24/7 Support
                                    </span>
                                </div>
                            </div>
                        </AbsoluteFill>
                    )
                })()}
            </Sequence>
        </AbsoluteFill>
    );
};



