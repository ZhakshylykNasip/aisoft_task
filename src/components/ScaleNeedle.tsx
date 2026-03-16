"use client";

import Image from "next/image";

interface ScaleNeedleProps {
  targetWeight: number;
  isWeighing: boolean;
}

export default function ScaleNeedle({
  targetWeight,
  isWeighing,
}: ScaleNeedleProps) {
  const angle = isWeighing ? (targetWeight / 20) * 360 : 0;

  return (
    <div
      className="absolute transition-transform ease-in-out"
      style={{
        left: "50%",
        top: "12%",
        width: "8px",
        height: "72px",
        marginLeft: "-4px",
        transformOrigin: "center 100%",
        transform: `rotate(${angle}deg)`,
        transitionDuration: "1.2s",
        zIndex: 4,
      }}
    >
      <Image
        src="/assets/scale/4.png"
        alt="Needle"
        fill
        className="object-contain"
      />
    </div>
  );
}
