import React from "react";
import {
    TransitionSeries,
    linearTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { flip } from "@remotion/transitions/flip";
import { Audio, staticFile, useCurrentFrame, interpolate } from "remotion";
import { Scene0_PainIntro } from "../components/scenes/Scene0_PainIntro";
import { CLDashboard } from "./CLDashboard";
import { Scene2_IntroReveal } from "../components/scenes/Scene2_IntroReveal";
import { Scene3_SalesBilling } from "../components/scenes/Scene3_SalesBilling";
import { Scene3b_WhatsAppBot } from "../components/scenes/Scene3b_WhatsAppBot";
import { Scene4_Dashboard } from "../components/scenes/Scene4_Dashboard";
import { Scene5_Features } from "../components/scenes/Scene5_Features";
import { Scene6_MultiDevice } from "../components/scenes/Scene6_MultiDevice";
import { Scene7_Trust } from "../components/scenes/Scene7_Trust";
import { Scene8_CTA } from "../components/scenes/Scene8_CTA";
import { SCENE_DURATIONS, TRANSITION_DURATION } from "../components/shared/theme";
import { GlobalSaaSWrapper } from "../components/shared/GlobalSaaSWrapper";

export const CLERPVideo: React.FC = () => {
    const frame = useCurrentFrame();
    const bgMusicVolume = interpolate(
        frame,
        [0, 1914, 1944, 2014, 2044],
        [0.25, 0.25, 0.60, 0.60, 0.00],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    return (
        <GlobalSaaSWrapper>
            <Audio src={staticFile("bg-music.webm")} volume={bgMusicVolume} />
            <Audio src={staticFile("voiceover.mp3")} volume={1.0} />

            <TransitionSeries>
                {/* Scene 0: "Running a business in India?" — split-screen pain intro */}
                <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene0_painintro}><Scene0_PainIntro /></TransitionSeries.Sequence>
                <TransitionSeries.Transition presentation={wipe({ direction: "from-top-left" })} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />

                {/* Scene 1: Pain-point hub animation */}
                <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene1_hero}><CLDashboard /></TransitionSeries.Sequence>
                <TransitionSeries.Transition presentation={flip({ direction: "from-right", perspective: 1500 })} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />

                {/* Scene 2: Introducing C&L Accounts Book — 3D dashboard reveal */}
                <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene2_reveal}><Scene2_IntroReveal /></TransitionSeries.Sequence>
                <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />

                <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene3_featuresSales}><Scene3_SalesBilling /></TransitionSeries.Sequence>
                <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />

                {/* Module 02: WhatsApp Bot */}
                <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.sceneWhatsapp}><Scene3b_WhatsAppBot /></TransitionSeries.Sequence>
                <TransitionSeries.Transition presentation={flip({ direction: "from-bottom", perspective: 1500 })} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />

                <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene4_featuresDash}><Scene4_Dashboard /></TransitionSeries.Sequence>
                <TransitionSeries.Transition presentation={wipe({ direction: "from-bottom-right" })} timing={linearTiming({ durationInFrames: 30 })} />
                <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene5_transform}><Scene5_Features /></TransitionSeries.Sequence>
                <TransitionSeries.Transition presentation={slide({ direction: "from-top" })} timing={linearTiming({ durationInFrames: TRANSITION_DURATION })} />

                {/* Scene 6: Trust + Multi-Device */}
                <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene6_trust}>
                    <Scene6_MultiDevice />
                </TransitionSeries.Sequence>

                <TransitionSeries.Transition
                    presentation={flip({ direction: "from-right", perspective: 1500 })}
                    timing={linearTiming({ durationInFrames: 25 })}
                />

                {/* Scene 7: CTA Headline, Button etc */}
                <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene7_cta}>
                    <Scene7_Trust />
                </TransitionSeries.Sequence>

                <TransitionSeries.Transition
                    presentation={fade()}
                    timing={linearTiming({ durationInFrames: 30 })}
                />

                {/* Scene 8: Final Outro Logo */}
                <TransitionSeries.Sequence durationInFrames={SCENE_DURATIONS.scene8_endscreen}>
                    <Scene8_CTA />
                </TransitionSeries.Sequence>
            </TransitionSeries>
        </GlobalSaaSWrapper>
    );
};
