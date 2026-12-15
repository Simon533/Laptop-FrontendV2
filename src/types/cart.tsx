import type { Product } from "./product";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartSnapshot {
  items: CartItem[];
  isOpen: boolean;
}