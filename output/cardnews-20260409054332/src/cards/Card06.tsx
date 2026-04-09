import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card06: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const dest1Opacity = interpolate(frame, [BODY_IN + 4, BODY_IN + 14], [0, 1], { extrapolateRight: "clamp" });
  const dest2Opacity = interpolate(frame, [BODY_IN + 10, BODY_IN + 20], [0, 1], { extrapolateRight: "clamp" });
  const dest3Opacity = interpolate(frame, [BODY_IN + 16, BODY_IN + 26], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-06.png")}
        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: bgOpacity }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: POPEYE.overlay.content,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 72,
          right: 72,
        }}
      >
        <h2
          style={{
            ...POPEYE.typography.headline,
            fontSize: 52,
            lineHeight: 1.1,
            color: "#FFFFFF",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 28,
          }}
        >
          두바이로
          <br />
          역수출
        </h2>
        <p
          style={{
            ...POPEYE.typography.body,
            fontSize: 34,
            color: "rgba(255,255,255,0.85)",
            lineHeight: 1.6,
            marginBottom: 20,
            opacity: bodyOpacity,
          }}
        >
          K-디저트의 글로벌 진출
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" as const }}>
          {[
            { dest: "일본", opacity: dest1Opacity },
            { dest: "중국", opacity: dest2Opacity },
            { dest: "두바이", opacity: dest3Opacity },
          ].map(({ dest, opacity: destOp }) => (
            <div
              key={dest}
              style={{
                paddingTop: 10,
                paddingBottom: 10,
                paddingLeft: 24,
                paddingRight: 24,
                border: "1.5px solid rgba(255,255,255,0.4)",
                borderRadius: 4,
                fontFamily: POPEYE.typography.headline.fontFamily,
                fontWeight: 700,
                fontSize: 32,
                color: "#FFFFFF",
                letterSpacing: "0.05em",
                opacity: destOp,
              }}
            >
              {dest}
            </div>
          ))}
        </div>
        <p
          style={{
            ...POPEYE.typography.body,
            fontSize: 30,
            color: "rgba(255,255,255,0.5)",
            marginTop: 20,
            opacity: bodyOpacity,
          }}
        >
          2026년 1월, 원조 땅에도 상륙
        </p>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          fontSize: 28,
          fontWeight: 300,
          letterSpacing: 3,
          color: "rgba(255,255,255,0.35)",
          fontFamily: POPEYE.typography.body.fontFamily,
        }}
      >
        6 / 7
      </div>
    </AbsoluteFill>
  );
};
