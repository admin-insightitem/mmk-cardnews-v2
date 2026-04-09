import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card03: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const imgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const tagOpacity = interpolate(frame, [TITLE_IN - 5, TITLE_IN + 7], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ display: "flex", flexDirection: "column", opacity: fadeOut }}>
      <div style={{ width: "100%", height: "55%", overflow: "hidden", position: "relative" }}>
        <Img
          src={staticFile("card-03.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover", opacity: imgOpacity }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent 60%, rgba(247,244,238,0.6) 100%)",
          }}
        />
      </div>
      <div
        style={{
          width: "100%",
          height: "45%",
          padding: "40px 72px 90px 72px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: POPEYE.colors.background,
          position: "relative",
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontFamily: POPEYE.typography.headline.fontFamily,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: POPEYE.colors.muted,
            textTransform: "uppercase" as const,
            marginBottom: 16,
            opacity: tagOpacity,
          }}
        >
          원조 탄생기
        </div>
        <h2
          style={{
            ...POPEYE.typography.headline,
            fontSize: 52,
            lineHeight: 1.15,
            color: POPEYE.colors.primary,
            opacity: titleOpacity,
            marginBottom: 20,
          }}
        >
          두바이에는
          <br />
          없다
        </h2>
        <p
          style={{
            ...POPEYE.typography.body,
            fontSize: 34,
            color: "#555",
            lineHeight: 1.6,
            opacity: bodyOpacity,
          }}
        >
          원조는 경기도 김포 몬트쿠키.
          <br />
          2025년 4월, 마시멜로 볼 형태로
          <br />
          한국에서 처음 탄생했다.
        </p>
        <div
          style={{
            position: "absolute",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: 28,
            fontWeight: 300,
            letterSpacing: 3,
            color: "rgba(0,0,0,0.25)",
            fontFamily: POPEYE.typography.body.fontFamily,
          }}
        >
          3 / 7
        </div>
      </div>
    </AbsoluteFill>
  );
};
