"use client";

import { useState } from "react";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { ReactNode } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  label?: string;
  mark?: string;
  error?: string;
}

const baseClasses =
  "bg-white border-2 rounded-xl w-full p-4 outline-none transition duration-200";

function Input({
  label,
  mark,
  error,
  icon,
  type = "text",
  className = "",
  ...rest
}: InputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const inputType = isPassword ? (showPassword ? "text" : "password") : type;
  const safeValue =
    rest.value === undefined || rest.value === null ? "" : rest.value;

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label className="font-medium text-xl">
          {label}
          {mark && (
            <span className="text-red-700 text-2xl font-bold"> {mark}</span>
          )}
        </label>
      )}

      <div className="relative flex items-center">
        {(icon || isPassword) && (
          <div className="absolute left-5 flex items-center text-zinc-400">
            {isPassword ? (
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? (
                  <EyeIcon className="w-6 h-6" />
                ) : (
                  <EyeSlashIcon className="w-6 h-6" />
                )}
              </button>
            ) : (
              icon
            )}
          </div>
        )}

        <input
          {...rest}
          type={inputType}
          value={safeValue}
          className={`${baseClasses} ${className} ${
            icon || isPassword ? "pl-18" : ""
          } ${
            error
              ? "border-red-700 focus:border-red-700"
              : "border-zinc-300 focus:border-blue-500"
          }`}
          readOnly={rest.value !== undefined && rest.onChange === undefined}
        />
      </div>
      {error && <p className="text-red-700 text-base font-semibold">{error}</p>}
    </div>
  );
}

export default Input;
