// DATA LAYER - Coffee Bean Data Storage
export interface CoffeeBean {
  id: number;
  name: string;
  variety: string;
  origin: string;
  roastLevel: string;
  flavorNotes: string[];
  description: string;
  elevation: string;
  process: string;
}

export const coffeeBeans: CoffeeBean[] = [
  {
    id: 1,
    name: "Panay Arabica",
    variety: "Arabica",
    origin: "Panay Island Highlands",
    roastLevel: "Medium",
    flavorNotes: ["Chocolate", "Citrus", "Nutty"],
    description: "Grown in the highlands of Panay Island, this Arabica variety offers a balanced cup with sweet chocolate undertones.",
    elevation: "800-1,200 masl",
    process: "Washed"
  },
  {
    id: 2,
    name: "Iloilo Liberica",
    variety: "Liberica",
    origin: "Iloilo Province",
    roastLevel: "Dark",
    flavorNotes: ["Smoky", "Woody", "Floral"],
    description: "A bold Liberica bean known locally as 'Kapeng Barako', featuring a distinctive smoky and floral profile.",
    elevation: "200-600 masl",
    process: "Natural"
  },
  {
    id: 3,
    name: "Visayan Robusta",
    variety: "Robusta",
    origin: "Western Visayas",
    roastLevel: "Dark",
    flavorNotes: ["Bold", "Earthy", "Caramel"],
    description: "Strong and full-bodied, this Robusta bean is perfect for those who love a powerful, earthy cup.",
    elevation: "100-400 masl",
    process: "Natural"
  },
  {
    id: 4,
    name: "Antique Excelsa",
    variety: "Excelsa",
    origin: "Antique Province",
    roastLevel: "Medium-Light",
    flavorNotes: ["Fruity", "Tart", "Berry"],
    description: "A rare Excelsa variety from neighboring Antique, bringing unique fruity and tart flavors.",
    elevation: "400-800 masl",
    process: "Honey"
  },
  {
    id: 5,
    name: "Guimaras Blend",
    variety: "Arabica-Robusta Blend",
    origin: "Guimaras Island",
    roastLevel: "Medium",
    flavorNotes: ["Mango", "Sweet", "Smooth"],
    description: "A special blend from Guimaras Island, infused with the sweet character of the mango capital.",
    elevation: "300-700 masl",
    process: "Washed"
  },
];
