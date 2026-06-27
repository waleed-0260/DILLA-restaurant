"use client";

import * as React from "react";
import { Tabs } from "radix-ui";
import { cn } from "@/lib/utils";

const TabsRoot = Tabs.Root;

function TabsList({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Tabs.List>) {
  return (
    <Tabs.List
      className={cn(
        "flex flex-wrap gap-2 rounded-2xl bg-dilla-cream-dark p-1.5",
        className
      )}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Tabs.Trigger>) {
  return (
    <Tabs.Trigger
      className={cn(
        "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-all",
        "text-dilla-charcoal-light",
        "hover:text-dilla-charcoal hover:bg-white/70",
        "data-[state=active]:bg-dilla-yellow data-[state=active]:text-dilla-charcoal data-[state=active]:shadow-sm",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dilla-yellow",
        "disabled:pointer-events-none disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof Tabs.Content>) {
  return (
    <Tabs.Content
      className={cn(
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dilla-yellow rounded-lg",
        className
      )}
      {...props}
    />
  );
}

export { TabsRoot, TabsList, TabsTrigger, TabsContent };
