import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card07: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const tagOpacity = interpolate(frame, [TITLE_IN - 8, TITLE_IN + 4], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const dividerOpacity = interpolate(frame, [BODY_IN - 4, BODY_IN + 8], [0, 1], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const footerOpacity = interpolate(frame, [BODY_IN + 12, BODY_IN + 24], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill
      style={{
        background: POPEYE.colors.background,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "0 80px",
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          fontSize: 28,
          fontFamily: POPEYE.typography.headline.fontFamily,
          fontWeight: 700,
          letterSpacing: "0.12em",
          color: POPEYE.colors.muted,
          textTransform: "uppercase" as const,
          marginBottom: 32,
          opacity: tagOpacity,
        }}
      >
        Trend Cycle
      </div>
      <h2
        style={{
          ...POPEYE.typography.headline,
          fontSize: 60,
          lineHeight: 1.1,
          color: POPEYE.colors.primary,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          marginBottom: 40,
        }}
      >
        3개월 만에
        <br />
        끝났지만…
      </h2>
      <div
        style={{
          width: 56,
          height: 2,
          background: "#D4563A",
          marginBottom: 40,
          opacity: dividerOpacity,
        }}
      />
      <p
        style={{
          ...POPEYE.typography.body,
          fontSize: 36,
          color: "#555",
          lineHeight: 1.7,
          opacity: bodyOpacity,
          marginBottom: 32,
        }}
      >
        두쫀쿠가 보여준 것:
        <br />
        한국은 트렌드를 만들고,
        <br />
        세계로 수출한다.
      </p>
      <p
        style={{
          ...POPEYE.typography.body,
          fontSize: 32,
          color: POPEYE.colors.muted,
          lineHeight: 1.6,
          opacity: footerOpacity,
        }}
      >
        다음 트렌드는 이미 어딘가에서
        <br />
        조용히 만들어지고 있다.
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
        7 / 7
      </div>
    </AbsoluteFill>
  );
};
