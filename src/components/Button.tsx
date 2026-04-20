import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "success"
  | "danger";

type ButtonProps = PropsWithChildren<
  {
    variant?: ButtonVariant;
  } & ButtonHTMLAttributes<HTMLButtonElement>
>;

export function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`ds-button ds-button--${variant} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}
