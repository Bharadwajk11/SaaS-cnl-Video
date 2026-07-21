import React from "react";
import {
  AbsoluteFill,
  Video,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion";
import { inter } from "../shared/fonts";

// Scene 1 total = 155 frames @ 30fps ≈ 5.17s
// Video layout:
//   Clip A (cluttered desk)  : frames 0 → 90   (3.0s)
//   Crossfade overlap        : frames 75 → 90  (0.5s, 15 frames)
//   Clip B (calculator hand) : frames 75 → 155 (2.67s)

const CLIP_SWITCH = 75;   // frame where clip B starts fading in
const FADE_DURATION = 15; // frames for the crossfade

export const Scene1_ManualPain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle slow zoom on the background
  const scale = interpolate(frame, [0, 200], [1, 1.08], {
    extrapolateRight: "clamp",
  });

  // Clip B fade-in: 0 before CLIP_SWITCH, 1 after CLIP_SWITCH + FADE_DURATION
  const clipBOpacity = interpolate(
    frame,
    [CLIP_SWITCH, CLIP_SWITCH + FADE_DURATION],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Vignette opacity
  const vignetteOpacity = interpolate(frame, [0, 30], [0.3, 0.7], {
    extrapolateRight: "clamp",
  });

  // Laptop / calculator screen center (approximate for both clips)
  const LAPTOP_X = 960;
  const LAPTOP_Y = 480;

  // Error cards fly to the 4 corners — clear of the center text zone
  const errors = [
    { title: "! Sync Error",     finalX: 280,  finalY: 180,  delay: 10, rot: -8  },
    { title: "Data Mismatch",   finalX: 1650, finalY: 200,  delay: 22, rot:  10  },
    { title: "File Not Found",  finalX: 280,  finalY: 820,  delay: 36, rot: -6  },
    { title: "Version Conflict",finalX: 1650, finalY: 820,  delay: 52, rot:   7  },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: inter, backgroundColor: "#000" }}>

      {/* ── Clip A: Cluttered desk (wide establishing shot) ── */}
      <AbsoluteFill style={{ transform: `scale(${scale})`, transformOrigin: "center" }}>
        <Video
          src={staticFile("Cluttered_office_desk_accounting\u2026_202607211642.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </AbsoluteFill>

      {/* ── Clip B: Calculator hand (close-up action shot) ── */}
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "center",
          opacity: clipBOpacity,
        }}
      >
        <Video
          src={staticFile("Hand_typing_on_calculator_monitor_202607211643.mp4")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
          muted
        />
      </AbsoluteFill>

      {/* ── Vignette overlay ── */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle, transparent 20%, rgba(0,0,0,${vignetteOpacity}) 100%)`,
          backgroundColor: `rgba(0,0,0,${vignetteOpacity - 0.35})`,
        }}
      />

      {/* ── Flying Error Cards from screen ── */}
      <AbsoluteFill>
        {errors.map((err, i) => {
          const progress = spring({
            frame: frame - err.delay,
            fps,
            config: { damping: 14, mass: 0.8, stiffness: 100 },
          });

          const x = interpolate(progress, [0, 1], [LAPTOP_X, err.finalX]);
          const y = interpolate(progress, [0, 1], [LAPTOP_Y, err.finalY]);
          const cardScale = interpolate(progress, [0, 1], [0, 1]);
          const opacity = interpolate(progress, [0, 0.2], [0, 1], {
            extrapolateRight: "clamp",
          });
          const floatY = Math.sin((frame - err.delay) * 0.05) * 15 * progress;
          const rotateZ = interpolate(progress, [0, 1], [0, err.rot]);
          const rotateX = interpolate(progress, [0, 1], [60, 0]);

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                transform: `translate(${x}px, ${y + floatY}px) scale(${cardScale}) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`,
                opacity,
                transformOrigin: "center",
              }}
            >
              <div
                style={{
                  transform: "translate(-50%, -50%)",
                  background:
                    "linear-gradient(135deg, rgba(255,60,60,0.92), rgba(200,20,20,0.96))",
                  padding: "18px 30px",
                  borderRadius: 16,
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 28,
                  boxShadow:
                    "0 20px 40px rgba(255,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.4)",
                  border: "1px solid rgba(255,100,100,0.5)",
                  backdropFilter: "blur(12px)",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <div
                  style={{
                    background: "#fff",
                    color: "#ff3c3c",
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 24,
                    fontWeight: 900,
                  }}
                >
                  !
                </div>
                {err.title}
              </div>
            </div>
          );
        })}
      </AbsoluteFill>

      {/* ── Kinetic Text — flies from screen, lands in bottom-center ── */}
      {(() => {
        const p1 = spring({ frame: frame - 55, fps, config: { damping: 18, mass: 1.1, stiffness: 90 } });
        const p2 = spring({ frame: frame - 75, fps, config: { damping: 18, mass: 1.1, stiffness: 90 } });

        // Y: fly from screen center, settle at TRUE CENTER of the frame
        const line1Y = interpolate(p1, [0, 1], [LAPTOP_Y, 460]);
        const line2Y = interpolate(p2, [0, 1], [LAPTOP_Y, 565]);
        const line1Scale = interpolate(p1, [0, 0.6, 1], [0.3, 1.06, 1]);
        const line2Scale = interpolate(p2, [0, 0.6, 1], [0.3, 1.06, 1]);
        const line1Op = interpolate(p1, [0, 0.15], [0, 1], { extrapolateRight: "clamp" });
        const line2Op = interpolate(p2, [0, 0.15], [0, 1], { extrapolateRight: "clamp" });

        return (
          <>
            {/* Full-width centered container guarantees centering regardless of text width */}
            <div style={{
              position: "absolute",
              left: 0, right: 0,
              top: line1Y,
              transform: `translateY(-50%) scale(${line1Scale})`,
              opacity: line1Op,
              textAlign: "center",
              zIndex: 20,
              pointerEvents: "none",
            }}>
              <span style={{
                fontSize: 72,
                fontWeight: 900,
                color: "#fff",
                letterSpacing: "-0.025em",
                lineHeight: 1,
                textShadow: "0 4px 32px rgba(0,0,0,1), 0 2px 8px rgba(0,0,0,1)",
                fontFamily: inter,
              }}>
                Manual entries and spreadsheets
              </span>
            </div>

            <div style={{
              position: "absolute",
              left: 0, right: 0,
              top: line2Y,
              transform: `translateY(-50%) scale(${line2Scale})`,
              opacity: line2Op,
              textAlign: "center",
              zIndex: 20,
              pointerEvents: "none",
            }}>
              <span style={{
                fontSize: 58,
                fontWeight: 800,
                color: "#ff4d4f",
                letterSpacing: "-0.01em",
                lineHeight: 1,
                textShadow: "0 4px 24px rgba(255,0,0,0.6), 0 2px 8px rgba(0,0,0,1)",
                fontFamily: inter,
              }}>
                slowing you down?
              </span>
            </div>
          </>
        );
      })()}
    </AbsoluteFill>
  );
};
