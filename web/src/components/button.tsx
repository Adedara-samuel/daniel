import type { ComponentProps } from "react";

const styles = {
  primary: "border-brand bg-brand text-white hover:bg-brand-dark",
  secondary: "border-brand bg-transparent text-brand hover:bg-brand-soft",
};

type ButtonProps = ComponentProps<"button"> & { variant?: keyof typeof styles };

export function Button({ variant = "primary", className = "", type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`min-h-11 rounded-xl border px-5 py-2.5 font-semibold transition-colors disabled:cursor-not-allowed disabled:border-line disabled:bg-line/60 disabled:text-muted ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
