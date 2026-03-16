"use client";

import { useState, useRef, useEffect } from "react";

interface WeightInputProps {
  visible: boolean;
  questionText: string;
  onSubmit: (value: number) => void;
}

export default function WeightInput({ visible, questionText, onSubmit }: WeightInputProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (visible) {
      setValue("");
      inputRef.current?.focus();
    }
  }, [visible]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      const num = parseInt(value, 10);
      if (!isNaN(num) && num > 0) {
        onSubmit(num);
      }
    }
  };

  if (!visible) return null;

  return (
    <div className="flex items-center gap-2 animate-fade-in">
      <span className="text-xl font-medium text-gray-800">{questionText}:</span>
      <input
        ref={inputRef}
        type="number"
        min="1"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-16 h-10 text-center text-lg font-bold rounded-lg border-2 border-blue-300 bg-white text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 animate-glow"
      />
    </div>
  );
}
