"use client";

import Image from "next/image";

interface ScaleBowlProps {
  isWeighing: boolean;
  itemImgSrc: string | null;
}

export default function ScaleBowl({ isWeighing, itemImgSrc }: ScaleBowlProps) {
  return (
    <div
      className="relative flex flex-col items-center transition-transform ease-in-out"
      style={{
        transform: `translateY(${isWeighing ? "12px" : "0px"})`,
        transitionDuration: "0.8s",
        width: "170px",
        zIndex: 2,
      }}
    >
      {itemImgSrc && (
        <div className="relative w-20 h-20 -mb-3 z-10">
          <Image
            src={itemImgSrc}
            alt="Item on scale"
            fill
            className="object-contain"
          />
        </div>
      )}
      <div className="relative w-full" style={{ height: "28px" }}>
        <Image
          src="/assets/scale/2.png"
          alt="Bowl"
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}
