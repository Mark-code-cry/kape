// APPLICATION LAYER - Data Service
// Fetches coffee shop and beans data (static implementation)

import { coffeeShops, type CoffeeShop } from "@/data/coffeeShops";
import { coffeeBeans, type CoffeeBean } from "@/data/coffeeBeans";
import { brewingGuides, type BrewingGuide } from "@/data/brewingGuides";
import { coffeeTypes, type CoffeeType } from "@/data/coffeeTypes";

export const getAllCoffeeShops = (): CoffeeShop[] => coffeeShops;
export const getCoffeeShopById = (id: number): CoffeeShop | undefined =>
  coffeeShops.find((shop) => shop.id === id);

export const getAllCoffeeBeans = (): CoffeeBean[] => coffeeBeans;
export const getCoffeeBeanById = (id: number): CoffeeBean | undefined =>
  coffeeBeans.find((bean) => bean.id === id);

export const getAllBrewingGuides = (): BrewingGuide[] => brewingGuides;
export const getBrewingGuideById = (id: number): BrewingGuide | undefined =>
  brewingGuides.find((guide) => guide.id === id);

export const getAllCoffeeTypes = (): CoffeeType[] => coffeeTypes;
export const getCoffeeTypeById = (id: number): CoffeeType | undefined =>
  coffeeTypes.find((type) => type.id === id);
