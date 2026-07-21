import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { inter } from "../shared/fonts";
import { SplitText } from "../SplitText";

const clamp = (t: number) => Math.max(0, Math.min(1, t));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp(t), 3);

const BLUE = "#3b82f6";
const DARK_BLUE = "#1e3a8a";
const TEXT_MAIN = "#1f2937";
const TEXT_MUTED = "#6b7280";
const BG_LIGHT = "#eff4fa";

// Floating feature card component
const FeatureCard = ({ delay, x, y, rotate, icon, title, subtitle }: any) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardPop = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 14, stiffness: 100 } });
  
  // Horizontal slide in from the right
  const slideX = interpolate(cardPop, [0, 1], [100, 0]);

  return (
    <div style={{
      position: "absolute", left: x, top: y,
      background: "rgba(255,255,255,0.9)",
      backdropFilter: "blur(20px)",
      borderRadius: 16,
      padding: "16px 24px",
      display: "flex",
      alignItems: "center",
      gap: 16,
      boxShadow: "0 20px 40px rgba(0,0,0,0.08), inset 0 0 0 1px rgba(255,255,255,0.5)",
      transform: `translateX(${slideX}px) scale(${cardPop}) rotate(${rotate}deg)`,
      opacity: cardPop,
      zIndex: 10
    }}>
      <div style={{ width: 48, height: 48, borderRadius: 12, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", color: "white" }}>
        {icon}
      </div>
      <div style={{ display: "flex", flexDirection: "column", maxWidth: 180 }}>
        <span style={{ fontSize: 18, fontWeight: 700, color: TEXT_MAIN }}>{title}</span>
        <span style={{ fontSize: 13, color: TEXT_MUTED, marginTop: 2, lineHeight: 1.3 }}>{subtitle}</span>
      </div>
      <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#10b981", display: "flex", alignItems: "center", justifyContent: "center", marginLeft: 8 }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
    </div>
  );
};

// SVG Icons
const Icons = {
  ItemMaster: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>,
  Discounts: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>,
  Customer: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  GST: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>,
  Errors: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Document: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
};

export const Scene3_SalesBilling: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Dramatic 3D Fly-In for the Invoice
  const invoiceFly = spring({ frame: Math.max(0, frame - 5), fps, config: { damping: 16, stiffness: 80, mass: 1.2 } });
  
  const scale = interpolate(invoiceFly, [0, 1], [3, 1]);
  const translateY = interpolate(invoiceFly, [0, 1], [800, 0]);
  const rotateX = interpolate(invoiceFly, [0, 1], [40, 6]);
  const rotateY = interpolate(invoiceFly, [0, 1], [20, -12]);
  const rotateZ = interpolate(invoiceFly, [0, 1], [-15, -2]);
  
  const blur = interpolate(invoiceFly, [0, 1], [20, 0], { extrapolateRight: "clamp" });

  // Number counting for the total
  const amountTotal = interpolate(frame, [60, 100], [0, 17936], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const amountFormatted = Math.round(amountTotal).toLocaleString("en-IN");

  return (
    <AbsoluteFill style={{ overflow: "hidden", fontFamily: inter, backgroundColor: "#f1f5f9" }}>
      
      {/* Background — Dashboard Style Split Blue/Gray */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 450, backgroundColor: "#3b82f6" }} />

      {/* ── LEFT TYPOGRAPHY ── */}
      <div style={{ position: "absolute", left: 100, top: 120, width: 500, zIndex: 10 }}>
        {/* Badge */}
        <div style={{ display: "flex", alignItems: "center", background: "rgba(255,255,255,0.15)", borderRadius: 30, padding: "8px 24px 8px 8px", border: "1px solid rgba(255,255,255,0.3)", width: "max-content", marginBottom: 30, opacity: interpolate(frame, [5,15], [0,1]) }}>
          <div style={{ background: "white", color: BLUE, width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: 16 }}>
            01
          </div>
          <span style={{ marginLeft: 16, color: "white", fontWeight: 700, fontSize: 18 }}>Sales & Billing</span>
        </div>

        {/* Headline (Scene 0 Cinematic Style) */}
        <div style={{ fontSize: 76, fontWeight: 700, color: "#ffffff", lineHeight: 1.05, letterSpacing: "-0.025em", textShadow: "0 4px 26px rgba(0,0,0,0.55)" }}>
          <SplitText text="Create professional invoices" delay={5} stagger={2} />
        </div>
        <p style={{ fontSize: 32, color: "#475569", marginTop: 32, lineHeight: 1.5, opacity: interpolate(frame, [15,25], [0,1]), maxWidth: 450, fontWeight: 500 }}>
          in seconds with <span style={{ color: "#2563eb", fontWeight: 800 }}>automated GST</span><br/>
          and zero errors.
        </p>
      </div>

      {/* ── CENTRAL INVOICE 3D CARD ── */}
      <div style={{
        position: "absolute", left: 600, top: 60, width: 800, height: 860,
        background: "white", borderRadius: 24, padding: "40px 50px",
        boxShadow: "0 40px 100px rgba(0,0,0,0.1), 0 10px 30px rgba(0,0,0,0.06)",
        transformOrigin: "center center",
        transform: `perspective(2000px) translateY(${translateY}px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg) scale(${scale})`,
        opacity: interpolate(invoiceFly, [0, 0.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        filter: `blur(${blur}px)`,
        zIndex: 5
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", opacity: interpolate(invoiceFly, [0.5, 1], [0, 1]), marginBottom: 50 }}>
          <div>
            <div style={{ color: BLUE, fontSize: 24, fontWeight: 800, letterSpacing: 1 }}>TAX INVOICE</div>
            <div style={{ marginTop: 20, fontSize: 13, color: TEXT_MUTED, fontWeight: 600 }}>Bill To</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: TEXT_MAIN, marginTop: 4 }}>ABC Enterprises</div>
            <div style={{ fontSize: 13, color: TEXT_MUTED }}>Bangalore, Karnataka</div>
            <div style={{ fontSize: 12, color: TEXT_MUTED, marginTop: 4 }}>GSTIN: 29ABCDE1234F1Z5</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ background: BLUE, color: "white", padding: "16px 24px", borderRadius: 12, display: "inline-block" }}>
              <div style={{ fontSize: 24, fontWeight: 900 }}>C&L.</div>
              <div style={{ fontSize: 10, fontWeight: 600 }}>Accounts Book</div>
            </div>
            <div style={{ marginTop: 24, fontSize: 14, fontWeight: 600, color: TEXT_MAIN }}>Invoice # INV-2024-0856</div>
            <div style={{ marginTop: 4, fontSize: 14, color: TEXT_MUTED }}>Date: 20 May 2024</div>
            <div style={{ marginTop: 4, fontSize: 14, color: TEXT_MUTED }}>Due Date: 27 May 2024</div>
          </div>
        </div>

        {/* Invoice Table */}
        <div style={{ background: BLUE, color: "white", display: "flex", padding: "12px 20px", borderRadius: 8, fontSize: 12, fontWeight: 600, opacity: interpolate(frame, [20, 25], [0, 1]) }}>
          <div style={{ width: "10%" }}>#</div>
          <div style={{ width: "40%" }}>Item Description</div>
          <div style={{ width: "15%" }}>HSN/SAC</div>
          <div style={{ width: "15%" }}>Qty</div>
          <div style={{ width: "10%" }}>Rate</div>
          <div style={{ width: "10%", textAlign: "right" }}>Amount</div>
        </div>

        {/* Rows - Animated sequentially */}
        <div style={{ fontSize: 13, color: TEXT_MAIN, marginTop: 12 }}>
          {[
            { id: 1, desc: "Premium Chair", hsn: "9401", qty: 2, rate: "2,500.00", amt: "5,000.00" },
            { id: 2, desc: "Office Table", hsn: "9403", qty: 1, rate: "4,200.00", amt: "4,200.00" },
            { id: 3, desc: "Meeting Desk", hsn: "9403", qty: 1, rate: "6,800.00", amt: "6,800.00" }
          ].map((row, i) => {
            const rowPop = spring({ frame: Math.max(0, frame - 30 - i * 6), fps, config: { damping: 14 } });
            return (
              <div key={row.id} style={{ 
                display: "flex", padding: "12px 20px", borderBottom: "1px solid #f1f5f9",
                opacity: rowPop, transform: `translateX(${interpolate(rowPop, [0, 1], [-20, 0])}px)`
              }}>
                <div style={{ width: "10%" }}>{row.id}</div>
                <div style={{ width: "40%" }}>{row.desc}</div>
                <div style={{ width: "15%" }}>{row.hsn}</div>
                <div style={{ width: "15%" }}>{row.qty}</div>
                <div style={{ width: "10%" }}>₹ {row.rate}</div>
                <div style={{ width: "10%", textAlign: "right" }}>₹ {row.amt}</div>
              </div>
            );
          })}
        </div>

        {/* Subtotal (Animated) */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20, fontSize: 13, paddingRight: 20, opacity: spring({ frame: Math.max(0, frame - 48), fps }) }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 120px", rowGap: 8, textAlign: "right" }}>
            <div>Sub Total</div><div style={{ color: TEXT_MAIN, fontWeight: 600 }}>₹ 16,000.00</div>
            <div>Discount</div><div style={{ color: TEXT_MAIN, fontWeight: 600 }}>- ₹ 800.00</div>
            <div>Taxable Amount</div><div style={{ color: TEXT_MAIN, fontWeight: 600 }}>₹ 15,200.00</div>
          </div>
        </div>

        {/* Tax Section (Animated) */}
        <div style={{ marginTop: 24, opacity: spring({ frame: Math.max(0, frame - 55), fps }) }}>
          <div style={{ background: BLUE, color: "white", display: "flex", padding: "8px 20px", borderRadius: 8, fontSize: 12, fontWeight: 600 }}>
            <div style={{ width: "20%" }}>Tax Type</div>
            <div style={{ width: "20%" }}>Rate</div>
            <div style={{ width: "30%" }}>Taxable Amount</div>
            <div style={{ width: "30%", textAlign: "right" }}>Tax Amount</div>
          </div>
          <div style={{ display: "flex", padding: "12px 20px", borderBottom: "1px solid #f1f5f9", fontSize: 12, color: TEXT_MAIN }}>
            <div style={{ width: "20%" }}>CGST</div>
            <div style={{ width: "20%" }}>9%</div>
            <div style={{ width: "30%" }}>₹ 15,200.00</div>
            <div style={{ width: "30%", textAlign: "right" }}>₹ 1,368.00</div>
          </div>
          <div style={{ display: "flex", padding: "12px 20px", borderBottom: "1px solid #f1f5f9", fontSize: 12, color: TEXT_MAIN }}>
            <div style={{ width: "20%" }}>SGST</div>
            <div style={{ width: "20%" }}>9%</div>
            <div style={{ width: "30%" }}>₹ 15,200.00</div>
            <div style={{ width: "30%", textAlign: "right" }}>₹ 1,368.00</div>
          </div>
        </div>

        {/* Total (Fades in slightly later, numbers animate via amountTotal above) */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 40, opacity: spring({ frame: Math.max(0, frame - 65), fps }) }}>
          <div>
            <div style={{ color: BLUE, fontSize: 32, fontStyle: "italic", fontWeight: 700 }}>Thank you!</div>
            <div style={{ color: TEXT_MUTED, fontSize: 12, marginTop: 4 }}>for your business.</div>
          </div>
          <div style={{ textAlign: "right", display: "flex", alignItems: "baseline", gap: 16 }}>
            <span style={{ fontWeight: 600, color: DARK_BLUE, fontSize: 14 }}>Total Amount</span>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
              <span style={{ fontSize: 36, fontWeight: 800, color: BLUE, lineHeight: 1.0 }}>₹ {amountFormatted}</span>
              <span style={{ fontSize: 10, color: TEXT_MUTED, marginTop: 4 }}>(Rounded Off)</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── FLOATING FEATURE CARDS (ALL ON RIGHT SIDE) ── */}
      {/* Icon floating top left */}
      <div style={{ position: "absolute", left: 180, top: 160, width: 80, height: 80, borderRadius: 20, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", color: "white", boxShadow: "0 20px 40px rgba(37,99,235,0.3)", transform: `translateY(${Math.sin(frame/20)*10}px)`, zIndex: 6, opacity: interpolate(frame, [15,25], [0,1]) }}>
        <div style={{ transform: "scale(1.5)" }}>{Icons.Document}</div>
      </div>

      <FeatureCard delay={30} x={1460} y={150} rotate={0} icon={Icons.ItemMaster} title="Item Master" subtitle="All items synced and up to date" />
      <FeatureCard delay={40} x={1460} y={290} rotate={0} icon={Icons.Discounts} title="Smart Discounts" subtitle="Apply discounts automatically" />
      <FeatureCard delay={50} x={1460} y={430} rotate={0} icon={Icons.Customer} title="Customer Info" subtitle="Auto fetch customer details" />
      <FeatureCard delay={60} x={1460} y={570} rotate={0} icon={Icons.GST} title="GST Auto-Calc" subtitle="Taxes calculated automatically" />
      <FeatureCard delay={70} x={1460} y={710} rotate={0} icon={Icons.Errors} title="Zero Errors" subtitle="Validation checks ensure accuracy" />

      {/* ── BOTTOM STEPPER ── */}
      <div style={{ position: "absolute", bottom: 40, width: "100%", display: "flex", justifyContent: "center", alignItems: "center", gap: 16, zIndex: 10, opacity: interpolate(frame, [20, 30], [0,1]) }}>
        <Step pill icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>} text="Select Items" />
        <Arrow />
        <Step pill icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>} text="Add Details" />
        <Arrow />
        <Step pill icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>} text="Review" />
        <Arrow />
        <Step pill blue icon={<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>} text="Invoice Ready" />
      </div>

    </AbsoluteFill>
  );
};

const Step = ({ icon, text, blue = false, pill = false }: { icon: React.ReactNode, text: string, blue?: boolean, pill?: boolean }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, background: blue ? BLUE : "white", color: blue ? "white" : TEXT_MAIN, padding: pill ? "12px 24px" : "12px", borderRadius: 30, boxShadow: "0 10px 20px rgba(0,0,0,0.05)", fontWeight: 600, fontSize: 15 }}>
    <div style={{ display: "flex", alignItems: "center", color: blue ? "white" : BLUE }}>{icon}</div>
    {text}
  </div>
);

const Arrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={TEXT_MUTED} strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
);
