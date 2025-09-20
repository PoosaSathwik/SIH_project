export interface Medicine {
  id: string;
  name: string;
  uses: string;
  manufacturer: string;
  manufacturingDate: string;
  expiryDate: string;
  advantages: string[];
  disadvantages: string[];
  sideEffects: string[];
  isGenuine: boolean;
  category: string;
  dosage: string;
  price: string;
  activeIngredients: string[];
  interactions: string[];
  contraindications: string[];
  storage: string;
  composition: string;
}

export interface Translation {
  en: string;
  hi: string;
  te: string;
}

export type Language = 'en' | 'hi' | 'te';