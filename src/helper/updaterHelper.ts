import { Dispatch, SetStateAction } from "react";

export function updateSelectValue<T, K extends keyof T>(
  setState: Dispatch<SetStateAction<T>>,
  key: K,
  value: string | number | boolean | (string | number)[] | null
) {
  setState((prev) => {
    const prevValue = prev[key];

    if (
      (typeof prevValue === "number" && typeof value === "number") ||
      (typeof prevValue === "boolean" && typeof value === "boolean") ||
      (prevValue === null &&
        (typeof value === "number" || typeof value === "boolean"))
    ) {
      return { ...prev, [key]: value };
    }

    if (Array.isArray(prevValue) && Array.isArray(value)) {
      return { ...prev, [key]: value };
    }

    if (typeof prevValue === "string" && typeof value === "string") {
      return { ...prev, [key]: value };
    }

    return prev;
  });
}
