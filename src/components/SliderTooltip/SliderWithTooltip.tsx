"use client";

interface SliderWithTooltipProps {
  value: number;
  onChange: (newValue: number) => void;
  min?: number;
  max?: number;
  className?: string;
  label?: string;
}

export default function SliderTooltip({
  value,
  onChange,
  min = 0,
  max = 100,
  className = "",
  label,
}: SliderWithTooltipProps) {

  return (
    <div className={`flex flex-col w-full ${className}`}>
      {label && <label className="font-semibold text-lg pb-8">{label}</label>}

      <div className="relative w-full group">
        <div
          className="absolute bg-zinc-800 text-white px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-al"
          style={{
            right: `${((value - min) / (max - min)) * 100}%`,
            transform: "translateX(+50%) translateY(-90%)",
          }}
        >
          {value}
        </div>

        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(+e.target.value)}
          className="w-full h-2 rounded-lg cursor-pointer"
          aria-label={label || "Slider input"}
        />
      </div>
    </div>
  );
}
