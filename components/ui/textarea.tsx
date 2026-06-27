import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      className={cn(
        "flex min-h-[90px] w-full rounded-xl border border-dilla-charcoal/20 bg-white px-4 py-3 text-sm text-dilla-charcoal",
        "placeholder:text-dilla-charcoal-light/60",
        "focus:outline-none focus:ring-2 focus:ring-dilla-yellow focus:border-dilla-yellow",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "resize-none transition-shadow",
        className
      )}
      {...props}
    />
  );
}
