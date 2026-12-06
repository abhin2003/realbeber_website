export interface AssetPlaceholderConfig {
  id: string;
  name: string;
  type: 'image' | 'video' | 'sequence' | '3d-canvas';
  recommendedDimensions: string;
  aspectRatio?: string;
  format: string;
  notes: string;
}

export interface FruitItem {
  id: 'mango' | 'jackfruit' | 'chikoo' | 'banana';
  name: string;
  weightGrams: number;
  priceInr: number;
  colorName: string;
  hexCode: string;
  bgClass: string;
  textClass: string;
  subTitle: string;
  description: string;
  nutrition: {
    calories: string;
    pureFruit: string;
    additives: string;
    crunchFactor: string;
  };
  flavorNotes: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  iconType: 'snowflake' | 'vacuum' | 'snack';
  temperature?: string;
  duration?: string;
}
