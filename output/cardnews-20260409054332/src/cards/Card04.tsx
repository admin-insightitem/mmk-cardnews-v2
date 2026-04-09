import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card04: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const stat1Opacity = interpolate(frame, [BODY_IN + 4, BODY_IN + 14], [0, 1], { extrapolateRight: "clamp" });
  const stat2Opacity = interpolate(frame, [BODY_IN + 12, BODY_IN + 22], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-04.png")}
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
            fontSize: 54,
            lineHeight: 1.1,
            color: "#FFFFFF",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 28,
          }}
        >
          왜 이렇게
          <br />
          유행했을까
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 20 }}>
          <div
            style={{
              ...POPEYE.typography.body,
              fontSize: 34,
              color: "rgba(255,255,255,0.9)",
              lineHeight: 1.55,
              opacity: bodyOpacity,
              borderLeft: "3px solid #D4563A",
              paddingLeft: 20,
            }}
          >
            셀럽 SNS 한 번에 전국구 인지도
          </div>
          <div
            style={{
              ...POPEYE.typography.body,
              fontSize: 34,
              color: "rgba(255,255,255,0.9)",
              lineHeight: 1.55,
              opacity: stat1Opacity,
              borderLeft: "3px solid #D4563A",
              paddingLeft: 20,
            }}
          >
            단면 컷 하나로 인스타 바이럴
          </div>
          <div
            style={{
              ...POPEYE.typography.body,
              fontSize: 34,
              color: "rgba(255,255,255,0.9)",
              lineHeight: 1.55,
              opacity: stat2Opacity,
              borderLeft: "3px solid #D4563A",
              paddingLeft: 20,
            }}
          >
            K-팝 아이돌이 먹으면 완성
          </div>
        </div>
        <p
          style={{
            ...POPEYE.typography.body,
            fontSize: 30,
            color: "rgba(255,255,255,0.5)",
            opacity: bodyOpacity,
          }}
        >
          2025년 12월, 폭발적 확산 시작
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
        4 / 7
      </div>
    </AbsoluteFill>
  );
};
