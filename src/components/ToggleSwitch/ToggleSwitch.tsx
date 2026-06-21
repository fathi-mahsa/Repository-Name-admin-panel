"use client";

import { useState } from "react";

interface ToggleSwitchProps {
  label?: string;
  value?: boolean | 0 | 1;
  defaultOn?: boolean;
  onChange?: (newValue: boolean) => void;
}

export default function ToggleSwitch({
  label,
  value,
  defaultOn = true,
  onChange,
}: ToggleSwitchProps) {
  const [isOn, setIsOn] = useState(value !== undefined ? !!value : defaultOn);

  const handleClick = () => {
    const newVal = !isOn;
    setIsOn(newVal);
    onChange?.(newVal);
  };

  return (
    <div
      className="flex justify-between items-center w-full border border-gray-300 rounded-xl px-6 py-4 cursor-pointer"
      onClick={handleClick}
    >
      {label && <label className="cursor-pointer">{label}</label>}

      <div
        className={`w-16 h-8 rounded-full flex items-center transition-all shadow-md ${
          isOn ? "bg-blue-600 justify-end" : "bg-gray-300 justify-start"
        }`}
      >
        <div
          className={`bg-white rounded-full shadow-md transition-all ${
            isOn
              ? "w-9 h-9 border-2 border-blue-500 hover:shadow-[0_0_12px_rgba(59,130,246,1)] transition duration-400"
              : "w-8 h-8 border-none"
          }`}
        />
      </div>
    </div>
  );
}
