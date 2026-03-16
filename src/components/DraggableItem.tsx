"use client";

import Image from "next/image";
import { Option } from "@/types";

interface DraggableItemProps {
  item: { id: number; option: Option; imgSrc: string };
  isCompleted: boolean;
  answer: number | null;
  isActive: boolean;
  isOnScale: boolean;
  onDragStart: (id: number) => void;
  onDragEnd: () => void;
}

export default function DraggableItem({
  item,
  isCompleted,
  answer,
  isActive,
  isOnScale,
  onDragStart,
  onDragEnd,
}: DraggableItemProps) {
  const handleDragStart = (e: React.DragEvent) => {
    if (isCompleted) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData("text/plain", String(item.id));
    e.dataTransfer.effectAllowed = "move";
    onDragStart(item.id);
  };

  const shouldHide = isActive && isOnScale;

  return (
    <div className="flex flex-col items-center">
      <div
        draggable={!isCompleted}
        onDragStart={handleDragStart}
        onDragEnd={onDragEnd}
        className={`
          relative transition-all duration-500
          ${!isCompleted ? "cursor-grab active:cursor-grabbing hover:scale-110" : "cursor-default"}
          ${shouldHide ? "opacity-0 scale-75" : "opacity-100 scale-100"}
        `}
        style={{ width: "160px", height: "160px" }}
      >
        <Image
          src={item.imgSrc}
          alt={item.option.Text}
          fill
          className="object-contain pointer-events-none"
        />
      </div>
      {isCompleted && answer !== null && (
        <div className="mt-1 text-lg font-bold text-gray-800 text-center animate-fade-in">
          {answer}кг
        </div>
      )}
    </div>
  );
}
