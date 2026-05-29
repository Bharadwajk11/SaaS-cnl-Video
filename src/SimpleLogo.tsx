import React from "react";
import { AbsoluteFill } from "remotion";

export const SimpleLogo: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "blue", justifyContent: "center", alignItems: "center" }}>
            <h1 style={{ color: "white", fontSize: 100 }}>CLERP</h1>
        </AbsoluteFill>
    );
};
