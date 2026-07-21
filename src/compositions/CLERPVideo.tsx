import React from "react";
import {
  TransitionSeries,
  linearTiming,
  springTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { Audio, staticFile, useCurrentFrame, interpolate } from "remotion";
import { preloadVideo, preloadAudio } from "@remotion/preload";
import { Scene0_PainIntro } from "../components/scenes/Scene0_PainIntro";
import { Scene1_ManualPain } from "../components/scenes/Scene1_ManualPain";
import { Scene2_IntroReveal } from "../components/scenes/Scene2_IntroReveal";
import { Scene3_SalesBilling } from "../components/scenes/Scene3_SalesBilling";
import { Scene3b_WhatsAppBot } from "../components/scenes/Scene3b_WhatsAppBot";
import { Scene4_Dashboard } from "../components/scenes/Scene4_Dashboard";
import { Scene5_Features } from "../components/scenes/Scene5_Features";
import { Scene6_MultiDevice } from "../components/scenes/Scene6_MultiDevice";
import { Scene7_Trust } from "../components/scenes/Scene7_Trust";
import { Scene8_CTA } from "../components/scenes/Scene8_CTA";
import {
  SCENE_DURATIONS,
  TRANSITION_DURATION,
} from "../components/shared/theme";
import { GlobalSaaSWrapper } from "../components/shared/GlobalSaaSWrapper";

export const CLERPVideo: React.FC = () => {
  const frame = useCurrentFrame();

  // Preload all video assets immediately when the composition mounts.
  // This ensures OffthreadVideo never cold-starts during playback.
  React.useEffect(() => {
    const c1 = preloadVideo(staticFile("Business_woman_frustrated_at_desk_202607211139.mp4"));
    const c2 = preloadVideo(staticFile("Cluttered_office_desk_accounting\u2026_202607211642.mp4"));
    const c3 = preloadVideo(staticFile("Hand_typing_on_calculator_monitor_202607211643.mp4"));
    const c4 = preloadAudio(staticFile("voiceover.mp3"));
    const c5 = preloadAudio(staticFile("bg-music.webm"));
    return () => { c1(); c2(); c3(); c4(); c5(); };
  }, []);

  const bgMusicVolume = interpolate(
    frame,
    [0, 1914, 1944, 2014, 2044],
    [0.25, 0.25, 0.6, 0.6, 0.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <GlobalSaaSWrapper>
      <Audio src={staticFile("bg-music.webm")} volume={bgMusicVolume} />
      <Audio src={staticFile("voiceover.mp3")} volume={1.0} />
      <TransitionSeries
        style={{
          translate: "-1px 0px",
        }}
      >
        {/* Scene 0: "| **Scene 0: Pain Intro** | `00:00.00` | `00:05.00` | **5.00s** | ~11 words | Zooming out from "Running a business in India?" with cards showing: messy accounts, complex laws, GST return filing, and growth challenges. | "Running a business in India? Tired of messy accounts and compliance stress?" | a business in India?" — split-screen pain intro */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.scene0_painintro}
        >
          <Scene0_PainIntro />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        {/* Scene 1: Pain Hub — manual entries / spreadsheets clutter */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.scene1_hero}
        >
          <Scene1_ManualPain />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        {/* Scene 2: Introducing C&L Accounts Book — 3D dashboard reveal */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.scene2_reveal}
        >
          <Scene2_IntroReveal />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.scene3_featuresSales}
        >
          <Scene3_SalesBilling />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        {/* Module 02: WhatsApp Bot */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.sceneWhatsapp}
        >
          <Scene3b_WhatsAppBot />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.scene4_featuresDash}
        >
          <Scene4_Dashboard />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.scene5_transform}
        >
          <Scene5_Features />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        {/* Scene 6: Trust + Multi-Device */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.scene6_trust}
        >
          <Scene6_MultiDevice />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />
        {/* Scene 7: CTA Headline, Button etc */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.scene7_cta}
        >
          <Scene7_Trust />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 30 })}
        />
        {/* Scene 8: Final Outro Logo */}
        <TransitionSeries.Sequence
          durationInFrames={SCENE_DURATIONS.scene8_endscreen}
        >
          <Scene8_CTA />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </GlobalSaaSWrapper>
  );
};
