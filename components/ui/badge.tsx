import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold leading-none transition-colors",
  {
    variants: {
      variant: {
        yellow: "bg-dilla-yellow text-dilla-charcoal",
        red: "bg-dilla-red text-white",
        green: "bg-dilla-green text-white",
        cream: "bg-dilla-cream-dark text-dilla-charcoal",
        outline:
          "border border-dilla-charcoal/30 text-dilla-charcoal bg-transparent",
      },
    },
    defaultVariants: { variant: "yellow" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { badgeVariants };

/** Map a menu tag string to a badge variant */
export function tagVariant(
  tag: string
): VariantProps<typeof badgeVariants>["variant"] {
  switch (tag) {
    case "Best Seller":
      return "yellow";
    case "Chef's Pick":
      return "red";
    case "Halal":
      return "green";
    case "Spicy":
      return "red";
    case "Vegetarian":
      return "green";
    case "Signature":
      return "cream";
    default:
      return "outline";
  }
}
