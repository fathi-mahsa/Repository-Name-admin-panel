"use clinet";

import { ReactNode } from "react";

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  icon?: ReactNode;
}

const baseClasses: string =
  "flex justify-center items-center rounded-xl bg-blue-500 text-white transition duration-400 hover:bg-blue-400 py-4 cursor-pointer";

function Button({ label, icon, className = "", ...rest }: ButtonProps) {
  return (
    <button {...rest} className={`${baseClasses} ${className}`}>
      {label}
      {icon && <span className="w-7 h-7">{icon}</span>}
    </button>
  );
}

export default Button;
