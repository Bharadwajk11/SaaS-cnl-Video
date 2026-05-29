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

// ===== PREMIUM PILL NODE (MATCHING REFERENCE) =====
const PillNode: React.FC<{
    delay: number;
    text: string;
    icon: React.ReactNode;
    startX: number;
    startY: number;
    endX: number;
    endY: number;
}> = ({ delay, text, icon, startX, startY, endX, endY }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // 1. Line Drawing
    const length = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
    const lineProgress = spring({ frame, fps, delay, config: { damping: 20, stiffness: 60 } });
    const strokeDashoffset = interpolate(lineProgress, [0, 1], [length, 0]);

    // 2. Pill Pop In (starts slightly after line begins drawing)
    const popProgress = spring({ frame, fps, delay: delay + 5, config: { damping: 12, stiffness: 150 } });
    const scale = interpolate(popProgress, [0, 1], [0.5, 1]);
    const opacity = interpolate(popProgress, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });

    // 3. Gentle float (sine wave)
    const floatY = Math.sin((frame - delay) * 0.05) * 8;

    return (
        <>
            {/* SVG Line connected to center */}
            <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "visible", zIndex: 0 }}>
                <line
                    x1={startX} y1={startY} x2={endX} y2={endY + floatY}
                    stroke="rgba(255,255,255,0.4)" // Light dashed line
                    strokeWidth={1.5}
                    strokeDasharray="6, 8"
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                />
            </svg>

            {/* Pill */}
            <div style={{
                position: "absolute",
                left: endX,
                top: endY,
                transform: `translate(-50%, -50%) translateY(${floatY}px) scale(${scale})`,
                opacity,
                background: "rgba(255, 255, 255, 0.03)", // Very subtle glass effect
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.3)", // Thin light border to match reference
                borderRadius: 999, // Perfect pill shape
                padding: "8px 24px 8px 10px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                zIndex: 1,
            }}>
                <div style={{
                    width: 36, height: 36,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.1)",
                    display: "flex", alignItems: "center", justifyContent: "center"
                }}>
                    {icon}
                </div>
                <span style={{ fontFamily: inter, fontWeight: 500, fontSize: 18, color: "rgba(255,255,255,0.9)", letterSpacing: "0.01em" }}>
                    {text}
                </span>
            </div>
        </>
    );
};

// ===== PREMIUM GLASS UI CARD (MATCHING REFERENCE UI SNIPPETS) =====
const GlassCard: React.FC<{
    delay: number;
    startX: number;
    startY: number;
    endX: number;
    endY: number;
    rotateX: number;
    rotateY: number;
    rotateZ: number;
    scaleBase: number; // For forcing items further back to be smaller
    children: React.ReactNode;
}> = ({ delay, startX, startY, endX, endY, rotateX, rotateY, rotateZ, scaleBase, children }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // 1. Line Drawing
    const length = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
    const lineProgress = spring({ frame, fps, delay, config: { damping: 20, stiffness: 60 } });
    const strokeDashoffset = interpolate(lineProgress, [0, 1], [length, 0]);

    // 2. Card Pop In
    const popProgress = spring({ frame, fps, delay: delay + 3, config: { damping: 14, stiffness: 120 } });
    const scale = interpolate(popProgress, [0, 1], [0.4 * scaleBase, 1 * scaleBase]);
    const opacity = interpolate(popProgress, [0, 0.4], [0, 1], { extrapolateRight: "clamp" });

    // 3. Gentle float 
    const floatY = Math.sin((frame - delay) * 0.04) * 12;

    return (
        <>
            {/* SVG Line connected to center */}
            <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "visible", zIndex: 0 }}>
                <line
                    x1={startX} y1={startY} x2={endX} y2={endY + floatY}
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth={2}
                    strokeDasharray="4, 12" // Wider dashes for cards to differentiate
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                />
            </svg>

            {/* 3D Glass Card */}
            <div style={{
                position: "absolute",
                left: endX,
                top: endY,
                transform: `translate(-50%, -50%) translateY(${floatY}px) scale(${scale}) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
                opacity,
                background: "rgba(255, 255, 255, 0.85)", // High opacity white for UI cards (like reference)
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,1)",
                borderRadius: 16,
                padding: "16px 20px",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 20px 40px rgba(0,0,0,0.2), inset 0 2px 0 rgba(255,255,255,1)",
                zIndex: Math.round(scaleBase * 10), // Larger = closer = higher zIndex
            }}>
                {children}
            </div>
        </>
    );
};

// UI Mockup: WhatsApp snippet
const MockWhatsApp: React.FC<{ sender: string; text: string }> = ({ sender, text }) => (
    <div style={{ width: 260, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 20, height: 20, borderRadius: "50%", background: COLORS.accentTeal }} />
            <span style={{ fontFamily: inter, fontWeight: 700, fontSize: 13, color: "#111b21" }}>{sender}</span>
        </div>
        <span style={{ fontFamily: inter, fontWeight: 500, fontSize: 15, color: "#111b21", lineHeight: 1.4 }}>{text}</span>
    </div>
);

// UI Mockup: Error Toast snippet
const MockError: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
    <div style={{ width: 280, display: "flex", gap: 12 }}>
        <div style={{ width: 4, background: "#EF4444", borderRadius: 4 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontFamily: inter, fontWeight: 700, fontSize: 15, color: "#991B1B" }}>{title}</span>
            <span style={{ fontFamily: inter, fontWeight: 500, fontSize: 13, color: "#B91C1C" }}>{desc}</span>
        </div>
    </div>
);

// UI Mockup: Finance snippet
const MockFinance: React.FC<{ amount: string }> = ({ amount }) => (
    <div style={{ width: 220, display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontFamily: inter, fontWeight: 600, fontSize: 12, color: "#6B7280" }}>Overdue</span>
            <span style={{ fontFamily: inter, fontWeight: 700, fontSize: 11, color: "#EF4444", background: "#FEF2F2", padding: "2px 6px", borderRadius: 8 }}>90 Days</span>
        </div>
        <span style={{ fontFamily: inter, fontWeight: 800, fontSize: 24, color: "#111827" }}>{amount}</span>
    </div>
);

// ===== BACKGROUND FLOATING ICON (For subtle 3D space depth) =====
const FloatingIcon: React.FC<{ icon: React.ReactNode; startX: number; startY: number; delay: number; scaleMod?: number; opacityMod?: number }> = ({ icon, startX, startY, delay, scaleMod = 1, opacityMod = 1 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p = spring({ frame, fps, delay, config: { damping: 14, stiffness: 60 } });
    const scale = interpolate(p, [0, 1], [0.1, 1]);
    const opacity = interpolate(p, [0, 0.5], [0, 0.15 * opacityMod], { extrapolateRight: "clamp" });

    const floatY = Math.sin((frame - delay) * 0.02) * 20;
    const floatX = Math.cos((frame - delay) * 0.015) * 15;
    const rotate = Math.sin((frame - delay) * 0.01) * 15;

    return (
        <div style={{
            position: "absolute",
            left: startX,
            top: startY,
            opacity,
            transform: `translate(-50%, -50%) translate(${floatX}px, ${floatY}px) scale(${scale * scaleMod}) rotate(${rotate}deg)`,
            color: COLORS.accentTeal,
        }}>
            {icon}
        </div>
    );
};

// ===== ISOLATED PAIN PILL (No connecting lines) =====
const PainPill: React.FC<{ delay: number; text: string; icon: React.ReactNode }> = ({ delay, text, icon }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p = spring({ frame, fps, delay, config: { damping: 14, stiffness: 100 } });
    const scale = interpolate(p, [0, 1], [0.4, 1]);
    const opacity = interpolate(p, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });
    const y = interpolate(p, [0, 1], [20, 0]);

    return (
        <div style={{
            opacity,
            transform: `translateY(${y}px) scale(${scale})`,
            background: "rgba(255, 255, 255, 0.04)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(8px)",
            borderRadius: 50,
            padding: "10px 24px 10px 14px",
            display: "flex", alignItems: "center", gap: 12,
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        }}>
            <div style={{
                color: COLORS.accentTeal,
                display: "flex", alignItems: "center"
            }}>
                {icon}
            </div>
            <span style={{ fontFamily: inter, fontSize: 16, fontWeight: 500, color: "rgba(255,255,255,0.9)" }}>
                {text}
            </span>
        </div>
    );
};

// ===== CENTER HUB NODE =====
const CenterNode: React.FC<{ delay: number }> = ({ delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const p = spring({ frame, fps, delay, config: { damping: 14, stiffness: 100 } });
    const scale = interpolate(p, [0, 1], [0, 1]);

    // Subtle breathing pulse
    const pulse = Math.sin((frame - delay) * 0.05) * 0.05 + 1;

    return (
        <div style={{
            position: "absolute",
            left: 960 - 64, // Center X (assuming 1920x1080)
            top: 540 - 64,  // Center Y
            width: 128, height: 128,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${COLORS.primaryLight}, ${COLORS.primary})`,
            boxShadow: `0 0 40px ${COLORS.primaryLight}80, inset 0 0 20px rgba(255,255,255,0.2)`,
            display: "flex", alignItems: "center", justifyContent: "center",
            opacity: p,
            transform: `scale(${scale * pulse})`,
            zIndex: 10,
            border: "4px solid rgba(255,255,255,0.1)",
        }}>
            {/* Simple Business/Building Icon for the center */}
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
                <line x1="9" y1="22" x2="9" y2="22"></line>
                <line x1="15" y1="22" x2="15" y2="22"></line>
                <line x1="9" y1="6" x2="9" y2="6"></line>
                <line x1="15" y1="6" x2="15" y2="6"></line>
                <line x1="9" y1="10" x2="9" y2="10"></line>
                <line x1="15" y1="10" x2="15" y2="10"></line>
                <line x1="9" y1="14" x2="9" y2="14"></line>
                <line x1="15" y1="14" x2="15" y2="14"></line>
                <line x1="9" y1="18" x2="9" y2="18"></line>
                <line x1="15" y1="18" x2="15" y2="18"></line>
            </svg>
        </div>
    );
};

// ===== CRISP POP-IN TEXT REVEAL (MATCHING REFERENCE) =====
const PopTextReveal: React.FC<{
    text: string;
    startDelay: number;
    fontSize: number;
    fontWeight: number;
    color: string;
}> = ({ text, startDelay, fontSize, fontWeight, color }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Crisp scale-up pop-in (match the "bounce" of the reference video)
    const p = spring({
        frame, fps,
        delay: startDelay,
        config: { damping: 12, stiffness: 180 }, // Faster, snappier sprint
    });

    // Animate scale from 0.8 to 1.0 (creates the "pop" feel)
    const scale = interpolate(p, [0, 1], [0.85, 1]);

    // Slight translate Y is optional, but scale is the primary mover for the refernece feel
    const y = interpolate(p, [0, 1], [15, 0]);

    // Opacity fades in over the spring duration
    const opacity = interpolate(p, [0, 0.5, 1], [0, 1, 1], { extrapolateLeft: 'clamp' });

    return (
        <div style={{
            fontFamily: inter, fontSize, fontWeight, color,
            opacity,
            transform: `translateY(${y}px) scale(${scale})`,
            textAlign: "center",
            lineHeight: 1.3,
            textShadow: "0 2px 10px rgba(0,0,0,0.3)", // Stronger underlying shadow
        }}>
            {text}
        </div>
    );
};

export const Scene1_LogoReveal: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // 1. The Chaos Layer Zooms PAST the camera and fades out
    const chaosExitProgress = spring({ frame, fps, delay: 90, config: { damping: 16, stiffness: 60 } });
    const chaosScale = interpolate(chaosExitProgress, [0, 1], [1, 4]);
    const chaosBlur = interpolate(chaosExitProgress, [0, 0.5, 1], [0, 20, 20]);
    const chaosOpacity = interpolate(chaosExitProgress, [0, 0.8, 1], [1, 0, 0]);

    // 2. Text Fade Out
    const textFadeOut = interpolate(frame, [220, 240], [1, 0], {
        extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });

    // 3. Logo animations
    const logoProgress = spring({ frame, fps, delay: 240, config: { damping: 14, stiffness: 80 } });
    const logoScale = interpolate(logoProgress, [0, 1], [0.3, 1]);
    const logoRotate = interpolate(logoProgress, [0, 1], [-3, 0]);
    const logoOpacity = interpolate(frame, [230, 250], [0, 1], {
        extrapolateLeft: "clamp", extrapolateRight: "clamp",
    });
    const subtitleProgress = spring({ frame, fps, delay: 260, config: { damping: 200 } });
    const subtitleY = interpolate(subtitleProgress, [0, 1], [15, 0]);
    const lineProgress = spring({ frame, fps, delay: 270, config: { damping: 200 } });
    const lineWidth = interpolate(lineProgress, [0, 1], [0, 240]);

    // Orbiting ring
    const ringRotation = frame * 0.6;
    const ringOpacity = interpolate(logoProgress, [0, 0.5, 1], [0, 0.2, 0.4]);

    return (
        <AbsoluteFill>
            <AbsoluteFill style={{ transformOrigin: "center center" }}>

                {/* ===== PHASE 1: THE CHAOS (0-120 frames) ===== */}
                <Sequence durationInFrames={150}>
                    <AbsoluteFill style={{
                        opacity: chaosOpacity,
                        transform: `scale(${chaosScale})`, // This layer scales massively as it exits
                        filter: `blur(${chaosBlur}px)`, // Motion blur on exit
                        transformOrigin: "center center",
                    }}>
                        {/* 1. Center pulsing node */}
                        <CenterNode delay={5} />

                        {/* Nodes mapped around center perfectly matching reference video scale, 3D angles, and glassmorphism */}

                        {/* BOTTOM LEFT: Glass Pill */}
                        <PillNode
                            delay={10} startX={960} startY={540} endX={550} endY={780}
                            text="GST Portals"
                            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" /><path d="M3 15v4a2 2 0 0 0 2 2h14v-4" /><path d="M3 15h18v-3H3v3z" /></svg>}
                        />

                        {/* TOP RIGHT: Glass UI Card (Error) */}
                        <GlassCard
                            delay={15} startX={960} startY={540} endX={1450} endY={280}
                            rotateX={-15} rotateY={-20} rotateZ={5} scaleBase={1.1} // Angled slightly away and right
                        >
                            <MockError title="GST Return Failed" desc="GSTR-1 data mismatch. Portal error." />
                        </GlassCard>

                        {/* TOP LEFT: Glass UI Card (WhatsApp) */}
                        <GlassCard
                            delay={20} startX={960} startY={540} endX={450} endY={260}
                            rotateX={-10} rotateY={25} rotateZ={-8} scaleBase={0.9} // Slightly smaller, pushed back
                        >
                            <MockWhatsApp sender="Supplier (Ramesh)" text="Payment pending. Stopping raw material delivery immediately." />
                        </GlassCard>

                        {/* BOTTOM RIGHT: Glass Pill */}
                        <PillNode
                            delay={25} startX={960} startY={540} endX={1380} endY={800}
                            text="Bank APIs"
                            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2" /><path d="M6 12h.01M18 12h.01" /></svg>}
                        />

                        {/* FAR RIGHT MID: Glass UI Card (Finance) */}
                        <GlassCard
                            delay={30} startX={960} startY={540} endX={1650} endY={560}
                            rotateX={5} rotateY={-30} rotateZ={-2} scaleBase={0.8} // Smallest, furthest back
                        >
                            <MockFinance amount="Rs.14,50,000" />
                        </GlassCard>

                        {/* BOTTOM CENTER: Glass UI Card (WhatsApp Sales) */}
                        <GlassCard
                            delay={35} startX={960} startY={540} endX={850} endY={920}
                            rotateX={20} rotateY={5} rotateZ={4} scaleBase={1.2} // Largest, closest to camera
                        >
                            <MockWhatsApp sender="Sales (Amit)" text="Lost the BigBazaar deal because quote was 2 days late." />
                        </GlassCard>

                        {/* TOP CENTER: Glass Pill */}
                        <PillNode
                            delay={40} startX={960} startY={540} endX={1000} endY={150}
                            text="Inventory"
                            icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>}
                        />

                    </AbsoluteFill>
                </Sequence>

                {/* ===== PHASE 2: PAIN TEXT REVEAL (syncs as chaos clears) ===== */}
                <Sequence from={110} durationInFrames={140}>
                    <AbsoluteFill style={{ opacity: textFadeOut }}>
                        {/* Background Floating Parallax Icons */}
                        <FloatingIcon delay={10} startX={150} startY={150} scaleMod={1.2} icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>} />
                        <FloatingIcon delay={15} startX={1700} startY={200} scaleMod={1.5} opacityMod={0.6} icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></svg>} />
                        <FloatingIcon delay={20} startX={100} startY={700} scaleMod={0.8} icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>} />
                        <FloatingIcon delay={25} startX={1800} startY={800} scaleMod={1.1} icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>} />
                        <FloatingIcon delay={30} startX={400} startY={200} scaleMod={0.6} opacityMod={0.5} icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>} />
                        <FloatingIcon delay={30} startX={1600} startY={600} scaleMod={0.9} opacityMod={0.7} icon={<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="5" width="20" height="14" rx="2" ry="2" /><line x1="2" y1="10" x2="22" y2="10" /></svg>} />

                        {/* Title & Pills Container */}
                        <div style={{
                            position: "absolute", left: 0, top: 0, width: "100%", height: "100%",
                            display: "flex", flexDirection: "column",
                            alignItems: "center", justifyContent: "center",
                            gap: 24,
                        }}>
                            {/* Line 1 */}
                            <PopTextReveal
                                text="Running a business in India?"
                                startDelay={0}
                                fontSize={64} fontWeight={400}
                                color="#E2E8F0"
                            />
                            {/* Line 2 - accented */}
                            <PopTextReveal
                                text="Tired of messy accounts & GST tension?"
                                startDelay={25}
                                fontSize={56} fontWeight={700}
                                color={COLORS.accentTeal}
                            />

                            {/* Pain Pills */}
                            <div style={{ display: "flex", gap: 16, marginTop: 24 }}>
                                <PainPill delay={50} text="Lost Sales" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>} />
                                <PainPill delay={60} text="Manual Billing" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={COLORS.accentTeal} strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" /></svg>} />
                                <PainPill delay={70} text="Inventory Chaos" icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></svg>} />
                            </div>
                        </div>
                    </AbsoluteFill>
                </Sequence>

                {/* ===== PHASE 3: LOGO REVEAL (230+ frames) ===== */}
                <Sequence from={220}>
                    <AbsoluteFill style={{
                        display: "flex", flexDirection: "column",
                        alignItems: "center", justifyContent: "center", gap: 8,
                    }}>
                        {/* Orbiting ring */}
                        <div style={{
                            position: "absolute",
                            width: 340, height: 340, borderRadius: "50%",
                            border: `1.5px solid ${COLORS.accentTeal}20`,
                            opacity: ringOpacity,
                            transform: `rotate(${ringRotation}deg)`,
                        }}>
                            <div style={{
                                position: "absolute", top: -6, left: "50%",
                                width: 12, height: 12, borderRadius: "50%",
                                background: COLORS.accentTeal,
                                boxShadow: `0 0 25px ${COLORS.accentTeal}`,
                            }} />
                        </div>

                        {/* Soft glow behind */}
                        <div style={{
                            position: "absolute",
                            width: 400, height: 400, borderRadius: "50%",
                            background: `radial-gradient(circle, ${COLORS.accentTeal}0a 0%, transparent 70%)`,
                            opacity: logoOpacity,
                        }} />
                        <div style={{
                            position: "absolute",
                            width: 250, height: 250, borderRadius: "50%",
                            background: "#1e3070",
                            filter: "blur(60px)",
                            opacity: logoOpacity * 0.7,
                        }} />

                        {/* Logo */}
                        <div style={{
                            opacity: logoOpacity,
                            transform: `scale(${logoScale}) rotate(${logoRotate}deg)`,
                        }}>
                            <span style={{
                                fontFamily: inter, fontSize: 140, fontWeight: 900,
                                color: COLORS.white, letterSpacing: "-0.03em",
                                textShadow: `0 0 50px ${COLORS.accentTeal}30, 0 0 100px ${COLORS.accentTeal}10, 0 4px 20px rgba(0,0,0,0.4)`,
                            }}>
                                C&L
                            </span>
                        </div>

                        {/* Subtitle */}
                        <div style={{ opacity: subtitleProgress, transform: `translateY(${subtitleY}px)` }}>
                            <span style={{
                                fontFamily: inter, fontSize: 26, fontWeight: 300,
                                color: "rgba(255,255,255,0.55)",
                                letterSpacing: "0.3em", textTransform: "uppercase",
                            }}>
                                Accounts Book
                            </span>
                        </div>

                        {/* Accent line */}
                        <div style={{
                            width: lineWidth, height: 3,
                            background: `linear-gradient(90deg, transparent, ${COLORS.accentTeal}, transparent)`,
                            boxShadow: `0 0 20px ${COLORS.accentTeal}30`,
                            marginTop: 12,
                        }} />
                    </AbsoluteFill>
                </Sequence>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};


