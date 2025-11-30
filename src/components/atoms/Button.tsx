import React from "react";
import clsx from "clsx";

export interface ButtonProps {
  /** Button text */
  children: React.ReactNode;
  /** Type of button */
  type?: "button" | "submit" | "reset";
  /** Visual variant */
  variant?: "default" | "primary";
  /** Disabled state */
  disabled?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Full width */
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  type = "button",
  variant = "default",
  disabled = false,
  onClick,
  fullWidth = false
}) => {
  const base = "px-4 py-2 rounded text-sm font-medium transition";
  const styles = {
    default: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    primary: "bg-blue-600 text-white hover:bg-blue-700"
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
      className={clsx(
        base,
        styles[variant],
        disabled && "opacity-50 cursor-not-allowed",
        fullWidth && "w-full"
      )}
    >
      {children}
    </button>
  );
};

export default Button;
