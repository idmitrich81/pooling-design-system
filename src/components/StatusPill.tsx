import type { PropsWithChildren } from "react";

type StatusTone =
  | "warning"
  | "success"
  | "danger"
  | "info"
  | "muted"
  | "purple"
  | "green"
  | "orange"
  | "red-soft";

type StatusPillProps = PropsWithChildren<{
  tone?: StatusTone;
}>;

export function StatusPill({
  tone = "info",
  children
}: StatusPillProps) {
  return <span className={`ds-pill ds-pill--${tone}`}>{children}</span>;
}
