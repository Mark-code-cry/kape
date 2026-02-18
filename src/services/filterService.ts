// APPLICATION LAYER - Filter Service
// Filters by district, shop type, or bean variety (static/local)

import type { CoffeeShop } from "@/data/coffeeShops";
import type { CoffeeBean } from "@/data/coffeeBeans";

export const filterShopsByDistrict = (shops: CoffeeShop[], district: string): CoffeeShop[] => {
  if (!district || district === "All") return shops;
  return shops.filter((shop) => shop.district === district);
};

export const filterBeansByVariety = (beans: CoffeeBean[], variety: string): CoffeeBean[] => {
  if (!variety || variety === "All") return beans;
  return beans.filter((bean) => bean.variety === variety);
};

export const filterBeansByRoast = (beans: CoffeeBean[], roast: string): CoffeeBean[] => {
  if (!roast || roast === "All") return beans;
  return beans.filter((bean) => bean.roastLevel === roast);
};

export const getUniqueDistricts = (shops: CoffeeShop[]): string[] => {
  return ["All", ...new Set(shops.map((shop) => shop.district))];
};

export const getUniqueVarieties = (beans: CoffeeBean[]): string[] => {
  return ["All", ...new Set(beans.map((bean) => bean.variety))];
};

export const getUniqueRoasts = (beans: CoffeeBean[]): string[] => {
  return ["All", ...new Set(beans.map((bean) => bean.roastLevel))];
};
