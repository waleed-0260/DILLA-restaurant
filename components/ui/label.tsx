import * as React from "react";
import { Label } from "radix-ui";
import { cn } from "@/lib/utils";

export function FormLabel({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Label.Root>) {
  return (
    <Label.Root
      className={cn(
        "block text-sm font-semibold text-dilla-charcoal mb-1.5",
        "peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className
      )}
      {...props}
    />
  );
}
