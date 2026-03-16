"use client";

import Image from "next/image";
import ScaleBowl from "./ScaleBowl";
import ScaleNeedle from "./ScaleNeedle";

interface ScaleProps {
  isWeighing: boolean;
  targetWeight: number;
  itemImgSrc: string | null;
  showItem: boolean;
}

export default function Scale({
  isWeighing,
  targetWeight,
  itemImgSrc,
  showItem,
}: ScaleProps) {
  return (
    <div
      className="relative flex flex-col items-center"
      style={{ width: "200px" }}
    >
      <ScaleBowl
        isWeighing={isWeighing}
        itemImgSrc={showItem ? itemImgSrc : null}
      />

      <div className="relative -mt-0.5" style={{ width: "190px", height: "200px" }}>
        <Image
          src="/assets/scale/1.png"
          alt="Scale"
          fill
          className="object-contain"
          style={{ zIndex: 1 }}
        />

        <ScaleNeedle targetWeight={targetWeight} isWeighing={isWeighing} />

        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ width: "14px", height: "14px", zIndex: 5 }}
        >
          <Image
            src="/assets/scale/3.png"
            alt="Pivot"
            fill
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}
