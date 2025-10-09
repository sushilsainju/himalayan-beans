// packages/shared/types.ts
export interface Product {
  id: string;
  variantId: string;
  name: string;
  title: string;
  altitude: number;
  scaScore: number;
  processing: string;
  price: number;
  description: string;
  imageUrl: string;
  inStock: boolean;
  quantity?: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

// export * from "./src/coffee";
