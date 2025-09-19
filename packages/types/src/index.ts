// packages/shared/types.ts
export interface Product {
  id: string;
  name: string;
  altitude: number;
  scaScore: number;
  processing: string;
  price: number;
  description: string;
  imageUrl: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type Coffee = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  category: string;
  roastLevel?: string;
  origin?: string;
  tastingNotes?: string[];
  inStock: boolean;
  rating?: number;
  scaScore?: number;
};

export type FeaturedCoffee = Coffee & {
  isFeatured: boolean;
};
