import { DesignProject } from "./types";

export const INITIAL_PROJECTS: DesignProject[] = [
  {
    id: "proj-1",
    title: "Minimalist Nordic Loft",
    subtitle: "Stockholm Residence",
    description: "A bright, airy loft focusing on natural light and sustainable materials. The design emphasizes functionality without sacrificing aesthetic warmth, utilizing a palette of light oak and soft grays.",
    imageUrl: "https://picsum.photos/seed/loft/800/600",
    materials: [
      { name: "Light Oak", value: 45, color: "#D4B996" },
      { name: "Exposed Brick", value: 20, color: "#B56E5D" },
      { name: "Polished Concrete", value: 25, color: "#9CA3AF" },
      { name: "Steel Accents", value: 10, color: "#374151" },
    ],
    zones: [
      { id: "z1", name: "Living Area", area: 35, x: 10, y: 10, width: 60, height: 40, color: "#E5E7EB" },
      { id: "z2", name: "Kitchen", area: 15, x: 70, y: 10, width: 20, height: 40, color: "#F3F4F6" },
      { id: "z3", name: "Bedroom", area: 25, x: 10, y: 55, width: 40, height: 35, color: "#D1D5DB" },
      { id: "z4", name: "Bathroom", area: 10, x: 55, y: 55, width: 35, height: 35, color: "#F9FAFB" },
    ],
    budgetDistribution: [
      { category: "Furniture", amount: 15000 },
      { category: "Materials", amount: 25000 },
      { category: "Labor", amount: 12000 },
      { category: "Lighting", amount: 5000 },
    ]
  },
  {
    id: "proj-2",
    title: "Zen Garden Office",
    subtitle: "Tech Hub Studio",
    description: "Integrating nature into the workspace. This project features biophilic elements, curved glass partitions, and sound-absorbing moss walls to create a productive yet peaceful environment.",
    imageUrl: "https://picsum.photos/seed/office/800/600",
    materials: [
      { name: "Bamboo", value: 30, color: "#A3B18A" },
      { name: "Glass", value: 40, color: "#E0F2F1" },
      { name: "Reclaimed Wood", value: 20, color: "#582F0E" },
      { name: "Textiles", value: 10, color: "#CED4DA" },
    ],
    zones: [
      { id: "z1", name: "Main Office", area: 50, x: 5, y: 5, width: 60, height: 60, color: "#A3B18A" },
      { id: "z2", name: "Zen Zone", area: 20, x: 70, y: 5, width: 25, height: 30, color: "#DAD7CD" },
      { id: "z3", name: "Meeting", area: 30, x: 70, y: 40, width: 25, height: 55, color: "#344E41" },
    ],
    budgetDistribution: [
      { category: "Biophilic", amount: 8000 },
      { category: "Furniture", amount: 12000 },
      { category: "Tech", amount: 10000 },
      { category: "Materials", amount: 15000 },
    ]
  }
];
