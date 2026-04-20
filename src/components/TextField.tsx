import type { InputHTMLAttributes } from "react";

type TextFieldProps = {
  label: string;
} & InputHTMLAttributes<HTMLInputElement>;

export function TextField({ label, ...props }: TextFieldProps) {
  return (
    <div className="ds-field">
      <label>{label}</label>
      <input {...props} />
    </div>
  );
}
