import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    useVideoConfig,
    spring,
    interpolate,
    Sequence,
} from "remotion";
import { inter } from "../shared/fonts";
import { CodedDashboard } from "../ui/CodedDashboard";
import { CodedSmartInsights } from "../ui/CodedSmartInsights";
import { CodedCustomerPortal } from "../ui/CodedCustomerPortal";

export const Scene4_Dashboard: React.FC = () => {

    return (
        <AbsoluteFill>
            {/* Phase 1: Dashboard Showcase - Interactive clicks at 75, 115, 155 */}
            <Sequence durationInFrames={185}>
                <DashboardContainer />
            </Sequence>

            {/* Phase 2: Smart Insights (starts after Dashboard clicks) */}
            <Sequence from={171} durationInFrames={150}>
                <SmartInsightsContainer />
            </Sequence>

            {/* Phase 3: Customer Portal (starts after Smart Insights) */}
            <Sequence from={321}>
                <CustomerPortalPhase />
            </Sequence>
        </AbsoluteFill>
    );
};

const DashboardContainer: React.FC = () => {
    const frame = useCurrentFrame();
    const opacity = interpolate(frame, [160, 171], [1, 0], { extrapolateRight: "clamp" });
    return (
        <div style={{ opacity, width: "100%", height: "100%" }}>
            <DashboardPhase />
        </div>
    );
};

const SmartInsightsContainer: React.FC = () => {
    const frame = useCurrentFrame();
    // Fade out right before Customer Portal phase begins
    const opacity = interpolate(frame, [199, 210], [1, 0], { extrapolateRight: "clamp" });
    return (
        <div style={{ opacity, width: "100%", height: "100%" }}>
            <SmartInsightsPhase />
        </div>
    );
};

// Dashboard Phase
// ─── Floating icon tile for Scene4 ───────────────────────────────────────────
const S4FloatIcon: React.FC<{
    x: number; y: number; size: number; bg: string;
    delay: number; frame: number; fps: number; children: React.ReactNode;
}> = ({ x, y, size, bg, delay, frame, fps, children }) => {
    const p = spring({ frame, fps, delay, config: { damping: 200 } });
    const fy = Math.sin(frame / 18) * 6;
    return (
        <div style={{
            position: "absolute", left: x, top: y,
            width: size, height: size, borderRadius: size * 0.26,
            background: bg,
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 18px 42px rgba(15,30,80,0.14), 0 6px 14px rgba(15,30,80,0.08), inset 0 1.5px 0 rgba(255,255,255,0.95)",
            border: "1.5px solid rgba(255,255,255,0.8)",
            transform: `translateY(${fy}px) scale(${p})`,
            opacity: p,
        }}>
            {children}
        </div>
    );
};

const DashboardPhase: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const titleP  = spring({ frame, fps, delay: 4,  config: { damping: 200 } });
    const titleY  = interpolate(titleP,  [0, 1], [28, 0]);
    const subP    = spring({ frame, fps, delay: 10, config: { damping: 200 } });
    const subY    = interpolate(subP,    [0, 1], [20, 0]);
    const browserP = spring({ frame, fps, delay: 18, config: { damping: 200 } });
    const browserY = interpolate(browserP, [0, 1], [55, 0]);

    // Browser window dimensions
    const BW = 1390;    // browser width
    const BH = 848;     // browser height
    const BL = (1920 - BW) / 2; // = 265 (centered)
    const BT = 192;     // browser top
    const CHROME = 42;  // chrome bar height
    const SCALE = BW / 1100; // ≈ 1.2636

    // ── Interactive cursor demo helpers ──
    const clamp = (t: number) => Math.max(0, Math.min(1, t));
    const prog = (f: number, s: number, e: number) => clamp((f - s) / (e - s));
    const easeIO = (t: number) => { const c = clamp(t); return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2; };
    const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

    // KPI card centers — browser-LOCAL coords (card_dashboard * SCALE, +CHROME for y)
    const SALES_LX = 279.5 * SCALE, SALES_LY = CHROME + 95 * SCALE;       // ≈ (353, 162)
    const PURCH_LX = 460.5 * SCALE, PURCH_LY = CHROME + 95 * SCALE;       // ≈ (582, 162)
    // their screen positions (where the cursor sits)
    const SALES_SX = BL + SALES_LX, SALES_SY = BT + SALES_LY;            // ≈ (618, 354)
    const PURCH_SX = BL + PURCH_LX, PURCH_SY = BT + PURCH_LY;            // ≈ (847, 354)

    // ── Zoom state machine ──
    const ZOOM = 1.42;
    let zoom = 1, ox = SALES_LX, oy = SALES_LY;
    if (frame < 103) {
        const zin = easeIO(prog(frame, 58, 72));
        const zout = easeIO(prog(frame, 84, 96));
        zoom = 1 + (ZOOM - 1) * Math.max(0, zin - zout);
        ox = SALES_LX; oy = SALES_LY;
    } else {
        const zin = easeIO(prog(frame, 112, 126));
        const zout = easeIO(prog(frame, 138, 150));
        zoom = 1 + (ZOOM - 1) * Math.max(0, zin - zout);
        ox = PURCH_LX; oy = PURCH_LY;
    }

    // ── Cursor path ──
    let curX: number, curY: number;
    if (frame < 52) { const p = easeIO(prog(frame, 38, 52)); curX = lerp(1180, SALES_SX, p); curY = lerp(740, SALES_SY, p); }
    else if (frame < 100) { curX = SALES_SX; curY = SALES_SY; }
    else if (frame < 110) { const p = easeIO(prog(frame, 100, 110)); curX = lerp(SALES_SX, PURCH_SX, p); curY = SALES_SY; }
    else { curX = PURCH_SX; curY = PURCH_SY; }
    const curOp = easeIO(prog(frame, 36, 44)) * (1 - easeIO(prog(frame, 150, 158)));
    // click press (triangular dip)
    const pressAt = (cf: number) => { const d = frame - cf; if (d < 0 || d > 9) return 0; return d < 3 ? d / 3 : 1 - (d - 3) / 6; };
    const curScale = 1 - 0.18 * Math.max(pressAt(54), pressAt(108));

    // ── Click ripples ──
    const rippleAt = (cf: number) => { const d = frame - cf; if (d < 0 || d > 24) return null; const p = d / 24; return { s: 0.3 + p * 2.1, o: (1 - p) * 0.5 }; };
    const r1 = rippleAt(54), r2 = rippleAt(108);

    // ── Focus rings (inside browser, scale with zoom) ──
    const salesRingOp = Math.max(0, easeIO(prog(frame, 56, 64)) - easeIO(prog(frame, 86, 94)));
    const purchRingOp = Math.max(0, easeIO(prog(frame, 110, 118)) - easeIO(prog(frame, 138, 148)));

    // dim floating icons during zoom
    const floatDim = interpolate(zoom, [1, ZOOM], [1, 0.35]);

    // ── Drive the dashboard data: swap to Purchase after the Purchase click ──
    const activeKpi: "sales" | "purchase" = frame >= 116 ? "purchase" : "sales";
    // charts fade out → swap data → fade in (V-shaped dip centered on frame 116)
    const chartSwapP = (frame < 108 || frame > 124) ? 1 : Math.max(0.12, Math.abs(frame - 116) / 8);

    return (
        <AbsoluteFill style={{ overflow: "hidden" }}>

            {/* ── Light background (overrides GlobalSaaSWrapper dark) ── */}
            <AbsoluteFill style={{
                background: "linear-gradient(165deg, #f2f5ff 0%, #edf2ff 45%, #f8faff 100%)",
            }}>
                <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: "radial-gradient(circle, #b0c2ee 1px, transparent 1px)",
                    backgroundSize: "34px 34px", opacity: 0.32,
                }}/>
                <div style={{
                    position: "absolute",
                    left: "12%", right: "12%", top: "20%", bottom: "8%",
                    background: "radial-gradient(circle, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0) 70%)",
                    filter: "blur(45px)", pointerEvents: "none",
                }}/>
            </AbsoluteFill>

            {/* ── Title row ── */}
            <div style={{
                position: "absolute", top: 54, left: 0, right: 0,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 15,
                opacity: titleP,
                transform: `translateY(${titleY}px)`,
            }}>
                {/* 4-squares grid icon */}
                <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
                    <rect x="2"  y="2"  width="9" height="9" rx="1.5" fill="#2563eb"/>
                    <rect x="13" y="2"  width="9" height="9" rx="1.5" fill="#2563eb"/>
                    <rect x="2"  y="13" width="9" height="9" rx="1.5" fill="#2563eb"/>
                    <rect x="13" y="13" width="9" height="9" rx="1.5" fill="#2563eb"/>
                </svg>
                <span style={{
                    fontFamily: inter, fontSize: 54, fontWeight: 800,
                    color: "#0c1a3a", letterSpacing: "-0.025em", lineHeight: 1,
                }}>
                    Real-Time Dashboard
                </span>
            </div>

            {/* ── Subtitle ── */}
            <div style={{
                position: "absolute", top: 124, left: 0, right: 0,
                display: "flex", justifyContent: "center",
                opacity: subP,
                transform: `translateY(${subY}px)`,
            }}>
                <span style={{
                    fontFamily: inter, fontSize: 20, fontWeight: 400, color: "#6b7a99",
                }}>
                    Live insights. Smarter decisions. Better business outcomes.
                </span>
            </div>

            {/* ── Browser window (zooms into clicked card) ── */}
            <div style={{
                position: "absolute",
                left: BL, top: BT,
                width: BW, height: BH,
                opacity: browserP,
                transform: `translateY(${browserY}px) scale(${zoom})`,
                transformOrigin: `${ox}px ${oy}px`,
                borderRadius: 14,
                boxShadow: [
                    "0 40px 100px rgba(20,50,120,0.18)",
                    "0 14px 38px rgba(20,50,120,0.11)",
                    "0 0 0 1px rgba(160,185,230,0.55)",
                ].join(","),
                overflow: "hidden",
                zIndex: 5,
                willChange: "transform",
            }}>
                {/* Chrome top bar */}
                <div style={{
                    height: CHROME,
                    background: "linear-gradient(180deg, #EAEAF0 0%, #D9D9DF 100%)",
                    display: "flex", alignItems: "center", padding: "0 16px",
                    borderBottom: "1px solid rgba(0,0,0,0.10)",
                }}>
                    {/* Traffic lights */}
                    <div style={{ display: "flex", gap: 8 }}>
                        <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#FF5F57", boxShadow: "0 0 0 0.5px rgba(0,0,0,0.12)" }}/>
                        <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#FFBD2E", boxShadow: "0 0 0 0.5px rgba(0,0,0,0.12)" }}/>
                        <div style={{ width: 13, height: 13, borderRadius: "50%", background: "#28CA41", boxShadow: "0 0 0 0.5px rgba(0,0,0,0.12)" }}/>
                    </div>
                    {/* URL bar (centered) */}
                    <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
                        <div style={{
                            background: "rgba(255,255,255,0.88)",
                            borderRadius: 7, padding: "5px 20px",
                            display: "flex", alignItems: "center", gap: 7,
                            minWidth: 280, boxShadow: "inset 0 1px 2px rgba(0,0,0,0.07)",
                        }}>
                            <svg width="10" height="11" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.2" strokeLinecap="round">
                                <rect x="5" y="11" width="14" height="11" rx="2"/>
                                <path d="M7 11V7a5 5 0 0110 0v4"/>
                            </svg>
                            <span style={{ fontFamily: inter, fontSize: 12, color: "#555", fontWeight: 400 }}>
                                app.cnl.erp.com
                            </span>
                        </div>
                    </div>
                    {/* Right toolbar icons */}
                    <div style={{ display: "flex", gap: 16, opacity: 0.55 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.2" strokeLinecap="round">
                            <path d="M23 4v6h-6"/>
                            <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round">
                            <line x1="12" y1="5" x2="12" y2="19"/>
                            <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round">
                            <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/>
                            <polyline points="16 6 12 2 8 6"/>
                            <line x1="12" y1="2" x2="12" y2="15"/>
                        </svg>
                    </div>
                </div>

                {/* Dashboard content — CodedDashboard scaled to fill browser */}
                <div style={{
                    width: BW, height: BH - CHROME,
                    overflow: "hidden", position: "relative",
                }}>
                    <div style={{
                        width: 1100, height: 580,
                        transform: `scale(${SCALE.toFixed(4)})`,
                        transformOrigin: "top left",
                        position: "absolute", top: 0, left: 0,
                    }}>
                        <CodedDashboard activeKpi={activeKpi} transitionP={chartSwapP} chartsStartFrame={activeKpi === "purchase" ? 116 : 0} />
                    </div>
                </div>

                {/* ── Focus rings on clicked KPI card (scale with the browser zoom) ── */}
                <div style={{
                    position: "absolute",
                    left: SALES_LX - 113, top: SALES_LY - 58, width: 226, height: 116,
                    borderRadius: 15, border: "2.5px solid #2563eb",
                    boxShadow: "0 0 0 4px rgba(37,99,235,0.12), 0 8px 26px rgba(37,99,235,0.28)",
                    opacity: salesRingOp, pointerEvents: "none",
                }}/>
                <div style={{
                    position: "absolute",
                    left: PURCH_LX - 113, top: PURCH_LY - 58, width: 226, height: 116,
                    borderRadius: 15, border: "2.5px solid #2563eb",
                    boxShadow: "0 0 0 4px rgba(37,99,235,0.12), 0 8px 26px rgba(37,99,235,0.28)",
                    opacity: purchRingOp, pointerEvents: "none",
                }}/>
            </div>

            {/* ── Floating icon tiles (dim during zoom focus) ── */}
            <div style={{ opacity: floatDim }}>
            {/* Blue bar chart — left middle */}
            <S4FloatIcon x={125} y={390} size={66} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={30} frame={frame} fps={fps}>
                <svg width="30" height="28" viewBox="0 0 24 22" fill="none">
                    <rect x="2" y="12" width="4" height="10" rx="1.5" fill="#2563eb"/>
                    <rect x="8" y="7" width="4" height="15" rx="1.5" fill="#2563eb" fillOpacity="0.85"/>
                    <rect x="14" y="4" width="4" height="18" rx="1.5" fill="#2563eb" fillOpacity="0.7"/>
                    <rect x="20" y="9" width="4" height="13" rx="1.5" fill="#2563eb" fillOpacity="0.55"/>
                </svg>
            </S4FloatIcon>

            {/* Bell — bottom left */}
            <S4FloatIcon x={138} y={800} size={62} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={36} frame={frame} fps={fps}>
                <div style={{ position: "relative" }}>
                    <svg width="24" height="26" viewBox="0 0 24 26" fill="none">
                        <path d="M12 2a7 7 0 00-7 7v6l-2 3h18l-2-3V9a7 7 0 00-7-7z" fill="#2563eb" fillOpacity="0.9"/>
                        <path d="M9 18a3 3 0 006 0" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                    <div style={{
                        position: "absolute", top: -2, right: -2,
                        width: 9, height: 9, borderRadius: "50%",
                        background: "#ef4444", border: "1.5px solid white",
                    }}/>
                </div>
            </S4FloatIcon>

            {/* Pie chart — right upper */}
            <S4FloatIcon x={1302} y={316} size={70} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={28} frame={frame} fps={fps}>
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" fill="#e2e8f0"/>
                    <path d="M12 12 L12 2 A10 10 0 0 1 22 12 Z" fill="#2563eb"/>
                    <path d="M12 12 L22 12 A10 10 0 0 1 7.5 20.5 Z" fill="#10b981"/>
                    <path d="M12 12 L7.5 20.5 A10 10 0 0 1 2 12 Z" fill="#f59e0b"/>
                    <path d="M12 12 L2 12 A10 10 0 0 1 12 2 Z" fill="#ef4444"/>
                </svg>
            </S4FloatIcon>

            {/* Trend arrow — right lower */}
            <S4FloatIcon x={1338} y={755} size={64} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={34} frame={frame} fps={fps}>
                <svg width="30" height="26" viewBox="0 0 26 20" fill="none">
                    <path d="M2 16 L8 10 L13 13 L20 4 L24 6" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M19 4 L24 4 L24 9" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </S4FloatIcon>
            </div>

            {/* ── Click ripples ── */}
            {r1 && (
                <div style={{
                    position: "absolute", left: SALES_SX, top: SALES_SY,
                    width: 60, height: 60, marginLeft: -30, marginTop: -30,
                    borderRadius: "50%", border: "2px solid #2563eb",
                    transform: `scale(${r1.s})`, opacity: r1.o, zIndex: 19, pointerEvents: "none",
                }}/>
            )}
            {r2 && (
                <div style={{
                    position: "absolute", left: PURCH_SX, top: PURCH_SY,
                    width: 60, height: 60, marginLeft: -30, marginTop: -30,
                    borderRadius: "50%", border: "2px solid #2563eb",
                    transform: `scale(${r2.s})`, opacity: r2.o, zIndex: 19, pointerEvents: "none",
                }}/>
            )}

            {/* ── Animated cursor ── */}
            <div style={{
                position: "absolute", left: curX - 4, top: curY - 2,
                opacity: curOp, transform: `scale(${curScale})`, transformOrigin: "4px 2px",
                zIndex: 20, pointerEvents: "none",
                filter: "drop-shadow(0 3px 6px rgba(20,40,90,0.35))",
            }}>
                <svg width="30" height="34" viewBox="0 0 24 24" fill="none">
                    <path d="M4 2 L4 20 L9 15 L12.5 22 L15 21 L11.5 14 L18 14 Z" fill="#ffffff" stroke="#0b1a38" strokeWidth="1.4" strokeLinejoin="round"/>
                </svg>
            </div>

        </AbsoluteFill>
    );
};

// Smart Insights Phase
const SmartInsightsPhase: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const titleP   = spring({ frame, fps, delay: 4,  config: { damping: 200 } });
    const titleY   = interpolate(titleP,   [0, 1], [28, 0]);
    const subP     = spring({ frame, fps, delay: 10, config: { damping: 200 } });
    const subY     = interpolate(subP,     [0, 1], [20, 0]);
    const browserP = spring({ frame, fps, delay: 18, config: { damping: 200 } });
    const browserY = interpolate(browserP, [0, 1], [55, 0]);

    const BW = 1390; const BH = 848;
    const BL = (1920 - BW) / 2;
    const BT = 192;
    const CHROME = 42;
    const SCALE = BW / 1100;

    // ── cursor demo: click the "Sales" module card on the Overview, then reveal detail ──
    const clamp = (t: number) => Math.max(0, Math.min(1, t));
    const prog = (f: number, s: number, e: number) => clamp((f - s) / (e - s));
    const easeIO = (t: number) => { const c = clamp(t); return c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2; };
    const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

    // Sales card = 3rd of 5 overview KPI cards. Local + screen coords.
    const SALES_LX = 641.5 * SCALE, SALES_LY = CHROME + 201 * SCALE;
    const SALES_SX = BL + SALES_LX, SALES_SY = BT + SALES_LY;

    // zoom into the Sales card
    const ZOOM = 1.4;
    const zoom = 1 + (ZOOM - 1) * Math.max(0, easeIO(prog(frame, 62, 80)) - easeIO(prog(frame, 92, 108)));

    // cursor path → Sales card
    let curX: number, curY: number;
    if (frame < 58) { const pp = easeIO(prog(frame, 40, 58)); curX = lerp(1220, SALES_SX, pp); curY = lerp(770, SALES_SY, pp); }
    else { curX = SALES_SX; curY = SALES_SY; }
    const curOp = easeIO(prog(frame, 38, 46)) * (1 - easeIO(prog(frame, 106, 116)));
    const pressAt = (cf: number) => { const d = frame - cf; if (d < 0 || d > 9) return 0; return d < 3 ? d / 3 : 1 - (d - 3) / 6; };
    const curScale = 1 - 0.18 * pressAt(58);
    const rippleAt = (cf: number) => { const d = frame - cf; if (d < 0 || d > 24) return null; const pp = d / 24; return { s: 0.3 + pp * 2.1, o: (1 - pp) * 0.5 }; };
    const rp = rippleAt(58);

    // dynamic swipe Overview → Detail (sales smart-insights)
    const swipeP = easeIO(prog(frame, 88, 106));
    const detailOp = swipeP;
    const overviewOp = 1 - swipeP;
    const SWITCH_FRAME = 88;
    // focus ring on the Sales card
    const ringOp = Math.max(0, easeIO(prog(frame, 60, 68)) - easeIO(prog(frame, 94, 102)));
    const floatDim = interpolate(zoom, [1, ZOOM], [1, 0.4]);

    return (
        <AbsoluteFill style={{ overflow: "hidden" }}>

            {/* ── Light background ── */}
            <AbsoluteFill style={{ background: "linear-gradient(165deg, #f2f5ff 0%, #edf2ff 45%, #f8faff 100%)" }}>
                <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: "radial-gradient(circle, #b0c2ee 1px, transparent 1px)",
                    backgroundSize: "34px 34px", opacity: 0.32,
                }}/>
                <div style={{
                    position: "absolute", left: "12%", right: "12%", top: "20%", bottom: "8%",
                    background: "radial-gradient(circle, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0) 70%)",
                    filter: "blur(45px)", pointerEvents: "none",
                }}/>
            </AbsoluteFill>

            {/* ── Title ── */}
            <div style={{
                position: "absolute", top: 54, left: 0, right: 0,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 16,
                opacity: titleP, transform: `translateY(${titleY}px)`,
            }}>
                <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
                    <rect x="2"  y="2"  width="9" height="9" rx="1.5" fill="#2563eb"/>
                    <rect x="13" y="2"  width="9" height="9" rx="1.5" fill="#2563eb"/>
                    <rect x="2"  y="13" width="9" height="9" rx="1.5" fill="#2563eb"/>
                    <rect x="13" y="13" width="9" height="9" rx="1.5" fill="#2563eb"/>
                </svg>
                <span style={{ fontFamily: inter, fontSize: 54, fontWeight: 800, color: "#0c1a3a", letterSpacing: "-0.025em", lineHeight: 1 }}>
                    Smart Insights
                </span>
            </div>

            {/* ── Subtitle ── */}
            <div style={{
                position: "absolute", top: 124, left: 0, right: 0,
                display: "flex", justifyContent: "center",
                opacity: subP, transform: `translateY(${subY}px)`,
            }}>
                <span style={{ fontFamily: inter, fontSize: 20, fontWeight: 400, color: "#6b7a99" }}>
                    Actionable insights. Proactive alerts. Smarter business decisions.
                </span>
            </div>

            {/* ── Browser window (zooms into clicked Sales card) ── */}
            <div style={{
                position: "absolute", left: BL, top: BT,
                width: BW, height: BH,
                opacity: browserP,
                transform: `translateY(${browserY}px) scale(${zoom})`,
                transformOrigin: `${SALES_LX}px ${SALES_LY}px`,
                borderRadius: 14,
                boxShadow: ["0 40px 100px rgba(20,50,120,0.18)", "0 14px 38px rgba(20,50,120,0.11)", "0 0 0 1px rgba(160,185,230,0.55)"].join(","),
                overflow: "hidden", zIndex: 5, willChange: "transform",
            }}>
                {/* Chrome bar */}
                <div style={{
                    height: CHROME,
                    background: "linear-gradient(180deg, #EAEAF0 0%, #D9D9DF 100%)",
                    display: "flex", alignItems: "center", padding: "0 16px",
                    borderBottom: "1px solid rgba(0,0,0,0.10)",
                }}>
                    <div style={{ display: "flex", gap: 8 }}>
                        {["#FF5F57","#FFBD2E","#28CA41"].map((c) => (
                            <div key={c} style={{ width: 13, height: 13, borderRadius: "50%", background: c, boxShadow: "0 0 0 0.5px rgba(0,0,0,0.12)" }}/>
                        ))}
                    </div>
                    <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
                        <div style={{
                            background: "rgba(255,255,255,0.88)", borderRadius: 7, padding: "5px 20px",
                            display: "flex", alignItems: "center", gap: 7, minWidth: 280,
                            boxShadow: "inset 0 1px 2px rgba(0,0,0,0.07)",
                        }}>
                            <svg width="10" height="11" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.2" strokeLinecap="round">
                                <rect x="5" y="11" width="14" height="11" rx="2"/>
                                <path d="M7 11V7a5 5 0 0110 0v4"/>
                            </svg>
                            <span style={{ fontFamily: inter, fontSize: 12, color: "#555" }}>app.cnl.erp.com</span>
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: 16, opacity: 0.55 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.2" strokeLinecap="round">
                            <path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round">
                            <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/>
                            <polyline points="16 6 12 2 8 6"/>
                            <line x1="12" y1="2" x2="12" y2="15"/>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round">
                            <line x1="12" y1="5" x2="12" y2="19"/>
                            <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                    </div>
                </div>
                {/* Content — Overview crossfades into Detail (sales) view */}
                <div style={{ width: BW, height: BH - CHROME, overflow: "hidden", position: "relative" }}>
                    <div style={{
                        width: 1100, height: 580,
                        transform: `scale(${SCALE.toFixed(4)})`,
                        transformOrigin: "top left",
                        position: "absolute", top: 0, left: 0,
                    }}>
                        <div style={{
                            position: "absolute", inset: 0, opacity: overviewOp,
                            transform: `translateX(${-swipeP * 70}px) scale(${1 - swipeP * 0.06})`,
                            transformOrigin: "center center",
                        }}>
                            <CodedSmartInsights view="overview" />
                        </div>
                        <div style={{
                            position: "absolute", inset: 0, opacity: detailOp,
                            transform: `translateX(${(1 - swipeP) * 70}px) scale(${0.96 + swipeP * 0.04})`,
                            transformOrigin: "center center",
                        }}>
                            <CodedSmartInsights view="detail" startFrame={SWITCH_FRAME} />
                        </div>
                    </div>
                </div>

                {/* Focus ring on the Sales card (scales with browser zoom) */}
                <div style={{
                    position: "absolute",
                    left: SALES_LX - 111, top: SALES_LY - 56, width: 222, height: 112,
                    borderRadius: 14, border: "2.5px solid #2563eb",
                    boxShadow: "0 0 0 4px rgba(37,99,235,0.12), 0 8px 26px rgba(37,99,235,0.28)",
                    opacity: ringOp, pointerEvents: "none",
                }}/>
            </div>

            {/* ── Floating icons (dim during zoom focus) ── */}
            <div style={{ opacity: floatDim }}>
            {/* Blue bar chart — left */}
            <S4FloatIcon x={92} y={412} size={66} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={30} frame={frame} fps={fps}>
                <svg width="30" height="28" viewBox="0 0 24 22" fill="none">
                    <rect x="2" y="12" width="4" height="10" rx="1.5" fill="#2563eb"/>
                    <rect x="8" y="7" width="4" height="15" rx="1.5" fill="#2563eb" fillOpacity="0.85"/>
                    <rect x="14" y="4" width="4" height="18" rx="1.5" fill="#2563eb" fillOpacity="0.7"/>
                    <rect x="20" y="9" width="4" height="13" rx="1.5" fill="#2563eb" fillOpacity="0.55"/>
                </svg>
            </S4FloatIcon>
            {/* Person icon — bottom left */}
            <S4FloatIcon x={105} y={806} size={62} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={36} frame={frame} fps={fps}>
                <svg width="26" height="28" viewBox="0 0 26 28" fill="none">
                    <circle cx="13" cy="9" r="6" fill="#93c5fd"/>
                    <path d="M2 27c0-6 4.9-11 11-11s11 5 11 11" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                </svg>
            </S4FloatIcon>
            {/* Pie chart — right upper */}
            <S4FloatIcon x={1302} y={316} size={70} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={28} frame={frame} fps={fps}>
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" fill="#e2e8f0"/>
                    <path d="M12 12 L12 2 A10 10 0 0 1 22 12 Z" fill="#2563eb"/>
                    <path d="M12 12 L22 12 A10 10 0 0 1 7.5 20.5 Z" fill="#10b981"/>
                    <path d="M12 12 L7.5 20.5 A10 10 0 0 1 2 12 Z" fill="#f59e0b"/>
                    <path d="M12 12 L2 12 A10 10 0 0 1 12 2 Z" fill="#ef4444"/>
                </svg>
            </S4FloatIcon>
            {/* Trend arrow — right lower */}
            <S4FloatIcon x={1338} y={758} size={64} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={34} frame={frame} fps={fps}>
                <svg width="30" height="26" viewBox="0 0 26 20" fill="none">
                    <path d="M2 16 L8 10 L13 13 L20 4 L24 6" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M19 4 L24 4 L24 9" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </S4FloatIcon>
            </div>

            {/* ── Click ripple ── */}
            {rp && (
                <div style={{
                    position: "absolute", left: SALES_SX, top: SALES_SY,
                    width: 60, height: 60, marginLeft: -30, marginTop: -30,
                    borderRadius: "50%", border: "2px solid #2563eb",
                    transform: `scale(${rp.s})`, opacity: rp.o, zIndex: 19, pointerEvents: "none",
                }}/>
            )}

            {/* ── Animated cursor ── */}
            <div style={{
                position: "absolute", left: curX - 4, top: curY - 2,
                opacity: curOp, transform: `scale(${curScale})`, transformOrigin: "4px 2px",
                zIndex: 20, pointerEvents: "none",
                filter: "drop-shadow(0 3px 6px rgba(20,40,90,0.35))",
            }}>
                <svg width="30" height="34" viewBox="0 0 24 24" fill="none">
                    <path d="M4 2 L4 20 L9 15 L12.5 22 L15 21 L11.5 14 L18 14 Z" fill="#ffffff" stroke="#0b1a38" strokeWidth="1.4" strokeLinejoin="round"/>
                </svg>
            </div>

        </AbsoluteFill>
    );
};

// Customer Portal Phase
const CustomerPortalPhase: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const titleP   = spring({ frame, fps, delay: 4,  config: { damping: 200 } });
    const titleY   = interpolate(titleP,   [0, 1], [28, 0]);
    const subP     = spring({ frame, fps, delay: 10, config: { damping: 200 } });
    const subY     = interpolate(subP,     [0, 1], [20, 0]);
    const browserP = spring({ frame, fps, delay: 18, config: { damping: 200 } });
    const browserY = interpolate(browserP, [0, 1], [55, 0]);

    // Exit animation (kept for transition)
    const exitProgress = spring({ frame: Math.max(0, frame - 275), fps, config: { damping: 15, mass: 1.5 } });
    const exitScale = interpolate(exitProgress, [0, 1], [1, 0.4]);
    const exitRotateY = interpolate(exitProgress, [0, 1], [0, 60]);
    const exitY = interpolate(exitProgress, [0, 1], [0, 200]);
    const exitOpacity = interpolate(exitProgress, [0, 1], [1, 0]);

    const BW = 1390; const BH = 848;
    const BL = (1920 - BW) / 2;
    const BT = 192;
    const CHROME = 42;
    const SCALE = BW / 1100;

    return (
        <AbsoluteFill style={{ overflow: "hidden" }}>

            {/* ── Light background (consistent with all phases) ── */}
            <AbsoluteFill style={{ background: "linear-gradient(165deg, #f2f5ff 0%, #edf2ff 45%, #f8faff 100%)" }}>
                <div style={{
                    position: "absolute", inset: 0,
                    backgroundImage: "radial-gradient(circle, #b0c2ee 1px, transparent 1px)",
                    backgroundSize: "34px 34px", opacity: 0.32,
                }}/>
                <div style={{
                    position: "absolute", left: "12%", right: "12%", top: "20%", bottom: "8%",
                    background: "radial-gradient(circle, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0) 70%)",
                    filter: "blur(45px)", pointerEvents: "none",
                }}/>
            </AbsoluteFill>

            {/* ── Title ── */}
            <div style={{
                position: "absolute", top: 54, left: 0, right: 0,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 16,
                opacity: titleP * exitOpacity,
                transform: `translateY(${titleY + exitY}px)`,
            }}>
                <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
                    <rect x="2"  y="2"  width="9" height="9" rx="1.5" fill="#2563eb"/>
                    <rect x="13" y="2"  width="9" height="9" rx="1.5" fill="#2563eb"/>
                    <rect x="2"  y="13" width="9" height="9" rx="1.5" fill="#2563eb"/>
                    <rect x="13" y="13" width="9" height="9" rx="1.5" fill="#2563eb"/>
                </svg>
                <span style={{ fontFamily: inter, fontSize: 54, fontWeight: 800, color: "#0c1a3a", letterSpacing: "-0.025em", lineHeight: 1 }}>
                    Customer Portal
                </span>
            </div>

            {/* ── Subtitle ── */}
            <div style={{
                position: "absolute", top: 124, left: 0, right: 0,
                display: "flex", justifyContent: "center",
                opacity: subP * exitOpacity, transform: `translateY(${subY + exitY}px)`,
            }}>
                <span style={{ fontFamily: inter, fontSize: 20, fontWeight: 400, color: "#6b7a99" }}>
                    Self-service portal for your customers. Anytime, anywhere.
                </span>
            </div>

            {/* ── Browser window ── */}
            <div style={{
                position: "absolute", left: BL, top: BT,
                width: BW, height: BH,
                opacity: browserP * exitOpacity,
                transform: `translateY(${browserY + exitY}px) scale(${exitScale}) rotateY(${exitRotateY}deg)`,
                borderRadius: 14,
                boxShadow: ["0 40px 100px rgba(20,50,120,0.18)", "0 14px 38px rgba(20,50,120,0.11)", "0 0 0 1px rgba(160,185,230,0.55)"].join(","),
                overflow: "hidden", zIndex: 5,
            }}>
                {/* Chrome bar */}
                <div style={{
                    height: CHROME,
                    background: "linear-gradient(180deg, #EAEAF0 0%, #D9D9DF 100%)",
                    display: "flex", alignItems: "center", padding: "0 16px",
                    borderBottom: "1px solid rgba(0,0,0,0.10)",
                }}>
                    <div style={{ display: "flex", gap: 8 }}>
                        {["#FF5F57","#FFBD2E","#28CA41"].map((c) => (
                            <div key={c} style={{ width: 13, height: 13, borderRadius: "50%", background: c, boxShadow: "0 0 0 0.5px rgba(0,0,0,0.12)" }}/>
                        ))}
                    </div>
                    <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
                        <div style={{
                            background: "rgba(255,255,255,0.88)", borderRadius: 7, padding: "5px 20px",
                            display: "flex", alignItems: "center", gap: 7, minWidth: 280,
                            boxShadow: "inset 0 1px 2px rgba(0,0,0,0.07)",
                        }}>
                            <svg width="10" height="11" viewBox="0 0 24 24" fill="none" stroke="#666" strokeWidth="2.2" strokeLinecap="round">
                                <rect x="5" y="11" width="14" height="11" rx="2"/>
                                <path d="M7 11V7a5 5 0 0110 0v4"/>
                            </svg>
                            <span style={{ fontFamily: inter, fontSize: 12, color: "#555" }}>portal.cnl.erp.com</span>
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: 16, opacity: 0.55 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.2" strokeLinecap="round">
                            <path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round">
                            <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8"/>
                            <polyline points="16 6 12 2 8 6"/>
                            <line x1="12" y1="2" x2="12" y2="15"/>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round">
                            <line x1="12" y1="5" x2="12" y2="19"/>
                            <line x1="5" y1="12" x2="19" y2="12"/>
                        </svg>
                    </div>
                </div>
                {/* Content */}
                <div style={{ width: BW, height: BH - CHROME, overflow: "hidden", position: "relative" }}>
                    <div style={{
                        width: 1100, height: 580,
                        transform: `scale(${SCALE.toFixed(4)})`,
                        transformOrigin: "top left",
                        position: "absolute", top: 0, left: 0,
                    }}>
                        <CodedCustomerPortal />
                    </div>
                </div>
            </div>

            {/* ── Floating icons ── */}
            {/* Person — left */}
            <S4FloatIcon x={105} y={420} size={66} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={30} frame={frame} fps={fps}>
                <svg width="28" height="30" viewBox="0 0 26 28" fill="none">
                    <circle cx="13" cy="9" r="6" fill="#93c5fd"/>
                    <path d="M2 27c0-6 4.9-11 11-11s11 5 11 11" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
                </svg>
            </S4FloatIcon>
            {/* Bell — bottom left */}
            <S4FloatIcon x={125} y={800} size={62} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={36} frame={frame} fps={fps}>
                <div style={{ position: "relative" }}>
                    <svg width="24" height="26" viewBox="0 0 24 26" fill="none">
                        <path d="M12 2a7 7 0 00-7 7v6l-2 3h18l-2-3V9a7 7 0 00-7-7z" fill="#2563eb" fillOpacity="0.9"/>
                        <path d="M9 18a3 3 0 006 0" stroke="#2563eb" strokeWidth="1.8" strokeLinecap="round"/>
                    </svg>
                    <div style={{ position: "absolute", top: -2, right: -2, width: 9, height: 9, borderRadius: "50%", background: "#ef4444", border: "1.5px solid white" }}/>
                </div>
            </S4FloatIcon>
            {/* Pie chart — right upper */}
            <S4FloatIcon x={1302} y={316} size={70} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={28} frame={frame} fps={fps}>
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" fill="#e2e8f0"/>
                    <path d="M12 12 L12 2 A10 10 0 0 1 22 12 Z" fill="#2563eb"/>
                    <path d="M12 12 L22 12 A10 10 0 0 1 7.5 20.5 Z" fill="#10b981"/>
                    <path d="M12 12 L7.5 20.5 A10 10 0 0 1 2 12 Z" fill="#f59e0b"/>
                    <path d="M12 12 L2 12 A10 10 0 0 1 12 2 Z" fill="#ef4444"/>
                </svg>
            </S4FloatIcon>
            {/* Trend arrow — right lower */}
            <S4FloatIcon x={1338} y={758} size={64} bg="linear-gradient(135deg,#ffffff,#f0f4ff)" delay={34} frame={frame} fps={fps}>
                <svg width="30" height="26" viewBox="0 0 26 20" fill="none">
                    <path d="M2 16 L8 10 L13 13 L20 4 L24 6" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M19 4 L24 4 L24 9" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </S4FloatIcon>

        </AbsoluteFill>
    );
};
