export interface MaterialData {
  name: string;
  value: number;
  color: string;
}

export interface SpaceZone {
  id: string;
  name: string;
  area: number;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

export interface DesignProject {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  materials: MaterialData[];
  zones: SpaceZone[];
  budgetDistribution: { category: string; amount: number }[];
}
