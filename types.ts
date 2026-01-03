export interface Product {
  id: string;
  brand: string;
  name: string;
  price: number;
  color?: string;
  image: string;
  category: 'clothing' | 'footwear' | 'accessories' | 'lifestyle';
  tag?: 'LATEST' | 'NEW SEASON';
}

export interface FilterState {
  brand: string[];
  size: string[];
  color: string[];
  price: string[];
}
