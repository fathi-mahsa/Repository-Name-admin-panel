"use client";

import { useState, useEffect } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface Option {
  label: string;
  value: string | number;
}

interface CustomSelectProps {
  label?: string;
  mark?: string;
  icon?: React.ReactNode;
  options?: Option[];
  value?: string | number | (string | number)[] | null;
  placeholder?: string;
  error?: string;
  multiple?: boolean;
  direction?: "down" | "up";
  className?: string;
  onChange?: (value: string | number | (string | number)[] | null) => void;
}

export default function CustomSelect({
  label,
  mark,
  icon,
  options = [],
  value,
  placeholder,
  error,
  multiple = false,
  direction,
  onChange,
  className = "",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleClick = () => {
      if (open) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [open]);

  const values = Array.isArray(value)
    ? value
    : value !== null && value !== undefined
    ? [value]
    : [];

  const getLabel = (val: string | number) =>
    options.find((o) => o.value === val)?.label;

  const toggleValue = (val: string | number) => {
    if (!multiple) {
      onChange?.(values[0] === val ? null : val);
      setOpen(false);
      return;
    }

    onChange?.(
      values.includes(val) ? values.filter((v) => v !== val) : [...values, val]
    );
  };

  const removeValue = (val: string | number) =>
    onChange?.(values.filter((v) => v !== val));

  useEffect(() => {
    if (
      !placeholder &&
      (value === null || value === undefined || value === "" || value === 0) &&
      options.length > 0 &&
      value !== options[0].value
    ) {
      onChange?.(options[0].value);
    }
  }, [options, placeholder, multiple, value, onChange]);

  return (
    <div className="relative flex flex-col gap-1 ">
      {label && (
        <label className="font-medium text-xl">
          {label}
          {mark && (
            <span className="text-red-700 text-2xl font-bold"> {mark}</span>
          )}
        </label>
      )}

      <div
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center justify-between p-4 rounded-xl border-2 border-gray-300 bg-white cursor-pointer
            ${error ? "border-red-700" : ""} ${className}`}
      >
        <div className="flex flex-wrap gap-2">
          {values.length === 0 && placeholder && (
            <span className="text-gray-400">{placeholder}</span>
          )}

          {multiple &&
            values.map((val) => (
              <span
                key={val}
                className="flex items-center bg-gray-200 px-2 rounded-full"
              >
                {getLabel(val)}
                <span
                  onClick={(e) => {
                    e.stopPropagation();
                    removeValue(val);
                  }}
                >
                  <XMarkIcon className="w-5 h-5 text-gray-500 hover:text-red-500" />
                </span>
              </span>
            ))}

          {!multiple && values.length > 0 && <span>{getLabel(values[0])}</span>}
        </div>

        {icon && (
          <span
            className={`transition duration-400 ${open ? "rotate-180" : ""}`}
          >
            {icon}
          </span>
        )}
      </div>

      {open && (
        <div
          className={`absolute z-10 w-full bg-white shadow-lg rounded-xl border border-zinc-200 p-2
      ${direction === "up" ? "bottom-full" : "top-full"}`}
        >
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => toggleValue(option.value)}
              className="px-4 py-2 hover:bg-blue-100 cursor-pointer rounded-xl"
            >
              {option.label}
            </div>
          ))}
        </div>
      )}

      {error && <p className="text-red-700 text-base font-semibold">{error}</p>}
    </div>
  );
}
