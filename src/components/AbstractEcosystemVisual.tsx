"use client";

import React, { useEffect, useState } from "react";
import { PROCESS_STAGES } from "@/lib/data";

const STAGE_VIDEOS: string[] = [
  "/videos/01-discover.mp4",
  "/videos/02-analyze.mp4",
  "/videos/03-strategize.mp4",
  "/videos/04-plan.mp4",
  "/videos/05-support.mp4",
];

interface AbstractEcosystemVisualProps {
  onStageChange?: (stageIdx: number) => void;
}

export default function AbstractEcosystemVisual({
  onStageChange,
}: AbstractEcosystemVisualProps) {
  const [activeStage, setActiveStage] = useState(0);
  const [readyForNext, setReadyForNext] = useState(false);

  useEffect(() => {
    onStageChange?.(activeStage);
  }, [activeStage, onStageChange]);

  useEffect(() => {
    const fallback = setTimeout(() => setReadyForNext(true), 1800);
    const interval = setInterval(() => {
      setReadyForNext(true);
      setActiveStage((prev) => (prev + 1) % PROCESS_STAGES.length);
    }, 6000);

    return () => {
      clearTimeout(fallback);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="relative w-full h-full min-h-[440px] sm:min-h-[520px] lg:min-h-full bg-black overflow-hidden select-none">
      {/* Full-bleed stage videos (01 loads first; 02–05 mount after first video is ready) */}
      {STAGE_VIDEOS.map((src, idx) => {
        if (idx > 0 && !readyForNext) return null;
        return (
          <video
            key={src}
            src={src}
            autoPlay
            loop
            muted
            playsInline
            preload={idx === 0 ? "auto" : "metadata"}
            onLoadedData={idx === 0 ? () => setReadyForNext(true) : undefined}
            aria-label={`${PROCESS_STAGES[idx]?.name ?? "Stage"} video`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              idx === activeStage ? "opacity-100" : "opacity-0"
            }`}
          />
        );
      })}

      {/* Grey radial spotlight layer (transparent center -> soft grey vignette) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 46% 42%, rgba(0, 0, 0, 0) 22%, rgba(45, 45, 45, 0.45) 62%, rgba(22, 22, 22, 0.78) 100%)",
        }}
      />
    </div>
  );
}
