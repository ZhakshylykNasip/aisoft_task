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
        top: "18%",
        width: "7px",
        height: "62px",
        marginLeft: "-3.5px",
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
