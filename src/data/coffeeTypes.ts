// DATA LAYER - Types of Coffee Data Storage
export interface CoffeeType {
  id: number;
  name: string;
  scientificName: string;
  origin: string;
  characteristics: string[];
  caffeineContent: string;
  flavorProfile: string;
  description: string;
  globalShare: string;
}

export const coffeeTypes: CoffeeType[] = [
  {
    id: 1,
    name: "Americano",
    scientificName: "Caffè Americano",
    origin: "Italy",
    characteristics: ["Smooth", "Mild bitterness", "Light body", "Diluted espresso"],
    caffeineContent: "63 - 150 mg per serving",
    flavorProfile: "Rich espresso flavor with a smoother and lighter body",
    description: "Americano is made by adding hot water to espresso, resulting in a coffee that maintains espresso’s flavor but with a lighter intensity similar to drip coffee.",
    globalShare: "Widely consumed worldwide"
},
  {
    id: 3,
    name: "Spanish Latte",
    scientificName: "Café con Leche Condensada",
    origin: "Spain",
    characteristics: ["Sweet", "Creamy", "Low bitterness", "Smooth texture"],
    caffeineContent: "63 - 75 mg per serving",
    flavorProfile: "Sweet and milky with a smooth espresso undertone",
    description: "Spanish Latte combines espresso with steamed milk and sweetened condensed milk, creating a rich, creamy, and sweet coffee beverage.",
    globalShare: "Popular in Middle East and Asia"
},
{
    id: 4,
    name: "Espresso",
    scientificName: "Caffè Espresso",
    origin: "Italy",
    characteristics: ["Strong", "Bold", "Full-bodied", "Rich crema"],
    caffeineContent: "63 mg per 1 oz shot",
    flavorProfile: "Intense, bold, and slightly bitter with deep aroma",
    description: "Espresso is a concentrated coffee brewed by forcing hot water through finely ground coffee beans under high pressure, forming the base of many coffee drinks.",
    globalShare: "Foundation of most coffee beverages"
},
{
    id: 5,
    name: "Salted Caramel Macchiato",
    scientificName: "Flavored Espresso Beverage",
    origin: "United States",
    characteristics: ["Sweet", "Salty finish", "Creamy", "Layered flavor"],
    caffeineContent: "75 - 150 mg per serving",
    flavorProfile: "Sweet caramel with a hint of salt and smooth espresso",
    description: "Salted Caramel Macchiato is an espresso-based drink layered with milk, vanilla syrup, caramel sauce, and a touch of salt for a balanced sweet-salty taste.",
    globalShare: "Popular in specialty coffee chains"
},
{
    id: 6,
    name: "Thai Coffee",
    scientificName: "Oliang",
    origin: "Thailand",
    characteristics: ["Sweet", "Bold", "Spiced", "Creamy"],
    caffeineContent: "95 - 200 mg per serving",
    flavorProfile: "Strong coffee with sweet condensed milk and subtle spice notes",
    description: "Thai Coffee is traditionally brewed strong, often mixed with sweetened condensed milk and sometimes spices, commonly served over ice.",
    globalShare: "Common in Thailand and Southeast Asia"
},
{
    id: 7,
    name: "Cappuccino",
    scientificName: "Cappuccino",
    origin: "Italy",
    characteristics: ["Creamy", "Balanced", "Frothy top", "Rich texture"],
    caffeineContent: "63 - 75 mg per serving",
    flavorProfile: "Balanced espresso with creamy milk and airy foam",
    description: "Cappuccino is a classic Italian coffee made with equal parts espresso, steamed milk, and milk foam, known for its rich texture and balanced flavor.",
    globalShare: "Popular worldwide"
}

];
