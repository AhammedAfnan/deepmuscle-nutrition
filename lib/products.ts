
export interface Product {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  details: string;
  image: string | null;
  accent: string;
  background: string;
  specifications: {
    label: string;
    value: string;
  }[];
}

export const products: Product[] = [
  {
    id: "creatine",
    number: "01",
    name: "Creatine Monohydrate",
    subtitle: "Creatine",
    category: "Performance",
    description:
      "Support strength, power and high-intensity training.",
    details:
      "Creatine monohydrate supports physical performance during repeated bouts of high-intensity exercise.",
    image: null,
    accent: "#77716D",
    background: "#E2DFDA",
    specifications: [
      { label: "Net Weight", value: "300g" },
      { label: "Per Serving", value: "3g" },
      { label: "Servings", value: "100" },
      { label: "Flavour", value: "Unflavoured" },
    ],
  },
  {
    id: "whey-80",
    number: "02",
    name: "Whey 80",
    subtitle: "Whey 80",
    category: "Recovery",
    description:
      "Protein nutrition to support muscle growth and recovery.",
    details:
      "A whey protein concentrate formula designed to support daily protein intake and muscle recovery alongside consistent training.",
    image: null,
    accent: "#B29B55",
    background: "#E8E3D8",
    specifications: [],
  },
  {
    id: "iso-ultra",
    number: "03",
    name: "ISO Ultra",
    subtitle: "ISO Ultra",
    category: "Nutrition",
    description:
      "Focused protein nutrition for your everyday training.",
    details:
      "A whey protein isolate formula designed to complement daily protein requirements and an active lifestyle.",
    image: null,
    accent: "#383838",
    background: "#DFDFDD",
    specifications: [],
  },
];
