// C&L Cloud ERP - premium blue SaaS film system.

// Canonical app background — used by EVERY scene for a consistent look.
export const APP_BG =
    "radial-gradient(130% 120% at 50% 40%, #f3f5ff 0%, #e4e9fc 45%, #cdd6f5 100%)";

export const COLORS = {
    // Primary Navy (sidebar, topbar, structural elements)
    primary: "#1d4ed8",
    primaryLight: "#60a5fa",
    primaryDark: "#071a3d",
    primaryDeep: "#031024",

    // Backgrounds
    background: "#f5f8ff",
    white: "#FFFFFF",
    cardBg: "#FFFFFF",

    // Accents (from actual charts)
    accentTeal: "#38bdf8",
    accentSky: "#38bdf8",
    accentPink: "#60a5fa",
    accentBlue: "#2563eb",
    accentGreen: "#22c55e",
    accentOrange: "#f59e0b",
    accentRed: "#ef4444",
    accentCyan: "#22d3ee",
    accentIndigo: "#4f46e5",
    accentPurple: "#6366f1",

    // Text
    textPrimary: "#0f172a",
    textSecondary: "#475569",
    textMuted: "#64748b",

    // Borders
    border: "#dbe7ff",
    borderLight: "#eef5ff",
};

export const GRADIENTS = {
    premiumText: "linear-gradient(180deg, #0b1a38 0%, #1e3a8a 115%)",
    blueText: `linear-gradient(90deg, ${COLORS.accentTeal} 0%, ${COLORS.accentBlue} 100%)`,
    blueButton: `linear-gradient(135deg, ${COLORS.accentTeal} 0%, ${COLORS.accentBlue} 100%)`,
    glass: "linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(239,246,255,0.94) 100%)",
};

export const FONT_SIZES = {
    hero: 96,
    h1: 72,
    h2: 56,
    h3: 42,
    body: 32,
    small: 24,
    caption: 18,
};

// Scene structure - scaled to 80s total (2401 frames + 110 frames transition overlap)
export const SCENE_DURATIONS = {
    scene0_painintro: 150,      // "Running a business in India?" — cinematic 4-card problem journey (5s)
    scene1_hero: 155,            // CLDashboard pain-point hub animation (extended so Scene 2 starts at 00:09.05)
    scene2_reveal: 150,         // 3D dashboard reveal — C&L Accounts Book (5.0s, extended for hero hold)
    scene3_featuresSales: 165, // Sales & Billing module reveal (5.5s, extended so invoice is readable)
    sceneWhatsapp: 150,         // Module 02 — WhatsApp Bot (5.0s, light/glass style)
    scene4_featuresDash: 621, // Dashboard + Smart Insights (tightened) + Customer Portal
    scene5_transform: 269,      // Compressed to force Scene 6 start at exactly 54.02s
    scene6_trust: 178,          // Reduced from 293 to 178 to cut 55.17s - 59.00s segment
    scene7_cta: 251,            // scaled exactly
    scene8_endscreen: 85,       // scaled exactly
};

export const TRANSITION_DURATION = 15;


