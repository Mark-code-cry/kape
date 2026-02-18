// DATA LAYER - Brewing Guide Data Storage
export interface BrewingGuide {
  id: number;
  method: string;
  difficulty: string;
  brewTime: string;
  equipment: string[];
  steps: string[];
  tips: string[];
  bestFor: string;
}

export const brewingGuides: BrewingGuide[] = [
  {
    id: 1,
    method: "Pour Over",
    difficulty: "Intermediate",
    brewTime: "3-4 minutes",
    equipment: ["Pour over dripper", "Paper filter", "Gooseneck kettle", "Scale", "Timer"],
    steps: [
      "Boil water to 200°F (93°C)",
      "Place filter in dripper and rinse with hot water",
      "Add 20g of medium-ground coffee",
      "Pour 40ml water for blooming, wait 30 seconds",
      "Slowly pour remaining water in circular motion",
      "Total brew time should be 3-4 minutes"
    ],
    tips: ["Use freshly ground beans", "Maintain consistent water temperature", "Pour slowly and evenly"],
    bestFor: "Panay Arabica, Antique Excelsa"
  },
  {
    id: 2,
    method: "French Press",
    difficulty: "Beginner",
    brewTime: "4 minutes",
    equipment: ["French press", "Coarse grinder", "Kettle", "Timer"],
    steps: [
      "Boil water and let cool for 1 minute",
      "Add 30g coarsely ground coffee to press",
      "Pour 500ml hot water over grounds",
      "Stir gently and place lid on top",
      "Wait 4 minutes",
      "Press plunger down slowly and serve"
    ],
    tips: ["Use coarse grind to avoid sediment", "Don't press too hard", "Serve immediately after pressing"],
    bestFor: "Visayan Robusta, Iloilo Liberica"
  },
  {
    id: 3,
    method: "Cold Brew",
    difficulty: "Beginner",
    brewTime: "12-24 hours",
    equipment: ["Mason jar or pitcher", "Coarse grinder", "Filter or cheesecloth"],
    steps: [
      "Grind 100g coffee coarsely",
      "Combine with 700ml cold filtered water",
      "Stir to ensure all grounds are wet",
      "Cover and refrigerate for 12-24 hours",
      "Strain through filter or cheesecloth",
      "Dilute concentrate with water or milk to taste"
    ],
    tips: ["Longer steep = stronger concentrate", "Store concentrate for up to 2 weeks", "Try with coconut milk for a Filipino twist"],
    bestFor: "Guimaras Blend, Panay Arabica"
  },
  {
    id: 4,
    method: "Traditional Filipino (Barako Style)",
    difficulty: "Beginner",
    brewTime: "5-7 minutes",
    equipment: ["Pot or kettle", "Strainer", "Muscovado sugar (optional)"],
    steps: [
      "Bring 500ml water to a rolling boil",
      "Add 30g coarsely ground Barako beans directly to water",
      "Reduce heat and simmer for 5 minutes",
      "Remove from heat and let grounds settle",
      "Strain into cups",
      "Add muscovado sugar to taste"
    ],
    tips: ["Use Liberica beans for authentic flavor", "Muscovado sugar enhances the smoky notes", "Best enjoyed with pandesal"],
    bestFor: "Iloilo Liberica"
  },
];
