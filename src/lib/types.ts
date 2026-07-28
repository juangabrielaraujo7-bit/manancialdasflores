export interface Category {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  shortDescription: string;
  description: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  tags: string[];
  occasions: string[];
  image: string;
  bestSeller?: boolean;
  isNew?: boolean;
  onSale?: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  personalizedMessage?: string;
}

export interface ShippingQuote {
  cep: string;
  zone: string;
  price: number;
  estimatedDays: string;
}
