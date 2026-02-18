// APPLICATION LAYER - Search Service
// Keyword search for shops, beans, or brewing guides (static/local)

import type { CoffeeShop } from "@/data/coffeeShops";
import type { CoffeeBean } from "@/data/coffeeBeans";
import type { BrewingGuide } from "@/data/brewingGuides";

export const searchCoffeeShops = (shops: CoffeeShop[], query: string): CoffeeShop[] => {
  if (!query.trim()) return shops;
  const q = query.toLowerCase();
  return shops.filter(
    (shop) =>
      shop.name.toLowerCase().includes(q) ||
      shop.district.toLowerCase().includes(q) ||
      shop.description.toLowerCase().includes(q) ||
      shop.specialties.some((s) => s.toLowerCase().includes(q))
  );
};

export const searchCoffeeBeans = (beans: CoffeeBean[], query: string): CoffeeBean[] => {
  if (!query.trim()) return beans;
  const q = query.toLowerCase();
  return beans.filter(
    (bean) =>
      bean.name.toLowerCase().includes(q) ||
      bean.variety.toLowerCase().includes(q) ||
      bean.origin.toLowerCase().includes(q) ||
      bean.flavorNotes.some((n) => n.toLowerCase().includes(q))
  );
};

export const searchBrewingGuides = (guides: BrewingGuide[], query: string): BrewingGuide[] => {
  if (!query.trim()) return guides;
  const q = query.toLowerCase();
  return guides.filter(
    (guide) =>
      guide.method.toLowerCase().includes(q) ||
      guide.bestFor.toLowerCase().includes(q) ||
      guide.equipment.some((e) => e.toLowerCase().includes(q))
  );
};
