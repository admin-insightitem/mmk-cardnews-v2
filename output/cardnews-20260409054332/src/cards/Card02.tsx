import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { POPEYE } from "../magazine-styles";

interface CardProps {
  durationInFrames: number;
}

export const Card02: React.FC<CardProps> = ({ durationInFrames }) => {
  const frame = useCurrentFrame();

  const FADE_IN = 9;
  const TITLE_IN = 15;
  const BODY_IN = 24;
  const FADE_OUT = 15;

  const bgOpacity = interpolate(frame, [0, FADE_IN], [0, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [TITLE_IN, TITLE_IN + 12], [30, 0], { extrapolateRight: "clamp" });
  const bodyOpacity = interpolate(frame, [BODY_IN, BODY_IN + 12], [0, 1], { extrapolateRight: "clamp" });
  const item1Opacity = interpolate(frame, [BODY_IN, BODY_IN + 10], [0, 1], { extrapolateRight: "clamp" });
  const item2Opacity = interpolate(frame, [BODY_IN + 8, BODY_IN + 18], [0, 1], { extrapolateRight: "clamp" });
  const item3Opacity = interpolate(frame, [BODY_IN + 16, BODY_IN + 26], [0, 1], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - FADE_OUT, durationInFrames], [1, 0], { extrapolateLeft: "clamp" });

  const accentColor = "#D4563A";

  return (
    <AbsoluteFill style={{ opacity: fadeOut }}>
      <Img
        src={staticFile("card-02.png")}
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
            fontSize: 56,
            lineHeight: 1.1,
            color: "#FFFFFF",
            opacity: titleOpacity,
            transform: `translateY(${titleY}px)`,
            marginBottom: 32,
          }}
        >
          재료의 비밀
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {[
            { label: "카다이프", desc: "중동 실국수 — 바삭한 식감", opacity: item1Opacity },
            { label: "피스타치오", desc: "고소한 초록 크림 — 풍미의 핵심", opacity: item2Opacity },
            { label: "마시멜로", desc: "쫀득한 외피 — 이름의 정체", opacity: item3Opacity },
          ].map(({ label, desc, opacity: itemOp }) => (
            <div
              key={label}
              style={{ display: "flex", alignItems: "baseline", gap: 16, opacity: itemOp }}
            >
              <span
                style={{
                  fontFamily: POPEYE.typography.headline.fontFamily,
                  fontWeight: 700,
                  fontSize: 30,
                  color: accentColor,
                  letterSpacing: "0.05em",
                  textTransform: "uppercase" as const,
                  minWidth: 150,
                }}
              >
                {label}
              </span>
              <span
                style={{
                  ...POPEYE.typography.body,
                  fontSize: 32,
                  color: "rgba(255,255,255,0.8)",
                  lineHeight: 1.5,
                }}
              >
                {desc}
              </span>
            </div>
          ))}
        </div>
        <p
          style={{
            ...POPEYE.typography.body,
            fontSize: 30,
            color: "rgba(255,255,255,0.5)",
            marginTop: 24,
            opacity: bodyOpacity,
          }}
        >
          세 가지가 만나 탄생한 새로운 식감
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
        2 / 7
      </div>
    </AbsoluteFill>
  );
};
