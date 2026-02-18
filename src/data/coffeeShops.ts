// DATA LAYER - Coffee Shop Data Storage
export interface CoffeeShop {
  id: number;
  name: string;
  district: string;
  address: string;
  description: string;
  specialties: string[];
  rating: number;
  priceRange: string;
  hours: string;
  image: string;
}

export const coffeeShops: CoffeeShop[] = [
  {
    id: 1,
    name: "bean there. coffee",
    district: "City Proper",
    address: "General Luna St, Iloilo City",
    description: "Highly rated specialty coffee with great espresso and pour-over options.",
    specialties: ["Espresso-based drinks (flat white, latte art)", "Pour-over coffee", "Single-origin beans"],
    rating: 4.7,
    priceRange: "₱80 - ₱200",
    hours: "7:00 AM - 9:00 PM",
    image: ""
  },
  {
    id: 2,
    name: "Neighbor Coffee",
    district: "Mandurriao",
    address: "Lopez Jaena St, Mandurriao, Iloilo City",
    description: "Cozy cafe at The Shops at Atria with specialty pour-overs and good vibes.",
    specialties: ["Manual brew / pour-over", "Single-origin beans", "Flat white & cortado"],
    rating: 4.8,
    priceRange: "₱100 - ₱250",
    hours: "8:00 AM - 10:00 PM",
    image: ""
  },
  {
    id: 3,
    name: "The Coffee Studio",
    district: "City Proper",
    address: "Benigno Aquino Ave, City Proper, Iloilo City",
    description: "Stylish spot with consistently solid brews.",
    specialties: ["Benguet Arabica", "Matcha Latte", "Affogato"],
    rating: 4.5,
    priceRange: "₱120 - ₱280",
    hours: "9:00 AM - 11:00 PM",
    image: ""
  },
  {
    id: 4,
    name: "Café de Iloilo",
    district: "La Paz",
    address: "Rizal St, La Paz, Iloilo City",
    description: "Heritage café blending Spanish colonial charm with contemporary coffee culture.",
    specialties: ["Café con Leche", "Tsokolate", "Batchoy & Coffee Set"],
    rating: 4.6,
    priceRange: "₱90 - ₱220",
    hours: "6:00 AM - 8:00 PM",
    image: ""
  },
  {
    id: 5,
    name: "Bean & Leaf Co.",
    district: "Molo",
    address: "Avanceña St, Molo, Iloilo City",
    description: "Specialty coffee and tea house offering unique blends inspired by Molo's rich heritage.",
    specialties: ["Molo Mocha", "Iced Vietnamese Coffee", "Chai Latte"],
    rating: 4.4,
    priceRange: "₱85 - ₱230",
    hours: "7:30 AM - 9:30 PM",
    image: ""
  },
  {
    id: 6,
    name: "Panay Coffee Lab",
    district: "City Proper",
    address: "J.M. Basa St, Iloilo City",
    description: "Experimental café pushing boundaries with innovative brewing techniques and local ingredients.",
    specialties: ["Siphon Brew", "Nitro Cold Brew", "Coconut Espresso"],
    rating: 4.9,
    priceRange: "₱150 - ₱350",
    hours: "10:00 AM - 10:00 PM",
    image: ""
  },
];
