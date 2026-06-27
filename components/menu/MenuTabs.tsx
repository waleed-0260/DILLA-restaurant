"use client";

import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StaggerGrid, StaggerItem } from "@/components/motion/StaggerGrid";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { MENU_CATEGORIES, getItemsByCategory } from "@/lib/data/menu";

export function MenuTabs() {
  return (
    <TabsRoot defaultValue={MENU_CATEGORIES[0].id}>
      {/* Tab list */}
      <TabsList className="mb-8 w-full overflow-x-auto flex-nowrap sm:flex-wrap no-scrollbar">
        {MENU_CATEGORIES.map(({ id, label, emoji }) => (
          <TabsTrigger key={id} value={id} className="whitespace-nowrap">
            <span>{emoji}</span>
            {label}
          </TabsTrigger>
        ))}
      </TabsList>

      {/* Panels */}
      {MENU_CATEGORIES.map(({ id, label }) => {
        const items = getItemsByCategory(id);
        return (
          <TabsContent key={id} value={id}>
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((item) => (
                <StaggerItem key={item.id}>
                  <MenuItemCard item={item} />
                </StaggerItem>
              ))}
            </StaggerGrid>
            {items.length === 0 && (
              <p className="py-12 text-center text-dilla-charcoal-light text-sm">
                No items in {label} yet — check back soon!
              </p>
            )}
          </TabsContent>
        );
      })}
    </TabsRoot>
  );
}
