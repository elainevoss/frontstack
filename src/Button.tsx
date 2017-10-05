/**
 * Button (2017, TypeScript port of the 2016 class).
 * Same DOM, now typed.
 */
import * as React from "react";

export type ButtonVariant = "primary" | "secondary" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  type = "button",
  onClick,
  className,
  children,
}: ButtonProps) {
  const cls =
    ["fs-btn", `fs-btn--${variant}`, `fs-btn--${size}`, className]
      .filter(Boolean)
      .join(" ");
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={cls}
    >
      {children}
    </button>
  );
}
