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
