import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, type, ...props }: InputProps) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-xl border border-dilla-charcoal/20 bg-white px-4 py-2 text-sm text-dilla-charcoal",
        "placeholder:text-dilla-charcoal-light/60",
        "focus:outline-none focus:ring-2 focus:ring-dilla-yellow focus:border-dilla-yellow",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "transition-shadow",
        className
      )}
      {...props}
    />
  );
}
