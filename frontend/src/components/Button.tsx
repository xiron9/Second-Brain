import type { ReactElement } from "react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "tertiary";
  size?: "small" | "medium" | "large";
  title: string;
  startIcon?: ReactElement;
  endIcon?: ReactElement;
}

const variantStyles = {
  primary:
    "bg-blue-100 text-gray-900 hover:bg-blue-200",
  secondary:
        "bg-indigo-600 text-white hover:bg-indigo-700",


  tertiary:
    "bg-transparent text-gray-600 hover:bg-gray-100",
};

const sizeStyles = {
  small: "px-3 py-2 text-sm",
  medium: "px-4 py-2.5 text-sm",
  large: "px-6 py-3 text-base",
};

const defaultStyles =
  "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all";

export function Button(props: ButtonProps) {
  return (
    <button
      className={`
      ${variantStyles[props.variant || "primary"]}
      ${sizeStyles[props.size || "medium"]}
      ${defaultStyles}
      `}
    >
      {props.startIcon}
      <span>{props.title}</span>
      {props.endIcon}
    </button>
  );
}