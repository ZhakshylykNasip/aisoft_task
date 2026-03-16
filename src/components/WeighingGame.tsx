"use client";

import { useReducer, useEffect } from "react";
import Image from "next/image";
import { Option } from "@/types";
import { gameReducer, initialGameState } from "@/reducers/gameReducer";
import Scale from "./Scale";
import DraggableItem from "./DraggableItem";
import WeightInput from "./WeightInput";

const ITEM_IMAGES = [
  "/assets/items/1.png",
  "/assets/items/2.png",
  "/assets/items/3.png",
];

interface WeighingGameProps {
  questionText: string;
  options: Option[];
}

export default function WeighingGame({
  questionText,
  options,
}: WeighingGameProps) {
  const [state, dispatch] = useReducer(gameReducer, initialGameState);
  const { phase, activeId, answers, completed } = state;

  const items = options.map((opt, i) => ({
    id: i,
    option: opt,
    imgSrc: ITEM_IMAGES[i],
  }));

  const activeItem = activeId !== null ? items[activeId] : null;
  const isOnScale =
    phase === "weighing" || phase === "returning" || phase === "input";

  useEffect(() => {
    if (phase === "weighing") {
      const t = setTimeout(() => dispatch({ type: "WEIGHING_DONE" }), 1800);
      return () => clearTimeout(t);
    }
    if (phase === "returning") {
      const t = setTimeout(() => dispatch({ type: "RETURNED" }), 600);
      return () => clearTimeout(t);
    }
    if (phase === "showing-result") {
      const t = setTimeout(
        () => dispatch({ type: "RESULT_SHOWN", total: options.length }),
        1000,
      );
      return () => clearTimeout(t);
    }
  }, [phase, options.length]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4 select-none">
      <h1 className="text-2xl font-bold italic text-gray-800 mb-4">
        {questionText}
      </h1>

      <div
        className="relative overflow-hidden rounded-lg border border-gray-300 bg-sky-100"
        style={{ width: "900px", height: "500px" }}
      >
        <Image
          src="/assets/background.png"
          alt="Background"
          fill
          className="object-fill"
          draggable={false}
          priority
        />

        {/* Items on the shelf */}
        <div
          className="absolute flex items-end gap-6"
          style={{ bottom: "80px", left: "40px" }}
        >
          {items.map((item) => (
            <DraggableItem
              key={item.id}
              item={item}
              isCompleted={completed.has(item.id)}
              answer={answers[item.id] ?? null}
              isActive={item.id === activeId}
              isOnScale={isOnScale}
              onDragStart={(id) => dispatch({ type: "START_DRAG", id })}
              onDragEnd={() => dispatch({ type: "CANCEL_DRAG" })}
            />
          ))}
        </div>

        {/* Scale */}
        <div
          className="absolute"
          style={{ bottom: "70px", right: "40px" }}
          onDragOver={handleDragOver}
          onDrop={(e) => {
            e.preventDefault();
            dispatch({ type: "DROP" });
          }}
        >
          <Scale
            isWeighing={phase === "weighing"}
            targetWeight={activeItem?.option.Number ?? 0}
            itemImgSrc={activeItem?.imgSrc ?? null}
            showItem={phase === "weighing" || phase === "returning"}
          />
        </div>
      </div>

      <div className="mt-4 min-h-12 flex items-center justify-center">
        <WeightInput
          visible={phase === "input"}
          questionText={activeItem?.option.Text ?? ""}
          onSubmit={(answer) => dispatch({ type: "SUBMIT", answer })}
        />

        {phase === "done" && (() => {
          const wrong = items.filter((item) => answers[item.id] !== item.option.Number);

          if (wrong.length === 0) {
            return (
              <div className="flex flex-col items-center gap-3 animate-fade-in">
                <p className="text-xl font-bold text-green-600">
                  Молодец! Все ответы правильные!
                </p>
                <button
                  onClick={() => dispatch({ type: "RESET" })}
                  className="px-6 py-2 bg-green-500 text-white font-bold rounded-lg hover:bg-green-600 transition-colors"
                >
                  Заново
                </button>
              </div>
            );
          }

          const allWrong = wrong.length === items.length;
          const names = wrong.map((w) => w.option.Text.split(" ").pop()).join(", ");

          return (
            <div className="flex flex-col items-center gap-3 animate-fade-in">
              <p className="text-xl font-bold text-red-500">
                {allWrong
                  ? "Неправильно введён вес всех предметов"
                  : `Неправильно введён вес: ${names}`}
              </p>
              <button
                onClick={() => dispatch({ type: "RESET" })}
                className="px-6 py-2 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition-colors"
              >
                Попробовать снова
              </button>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
