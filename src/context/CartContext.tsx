import { createContext } from "react";
import type { CartState, Product } from "../types/useCart";

export type CartContextType = {
  cart: CartState; 
  addToCart: (product: Product) => Promise<void>;
  updateQty: (productId: number, qty: number) => Promise<void>;
  removeItem: (productId: number) => Promise<void>;
  loading: boolean;
};

export const Cartcontext = createContext<CartContextType | undefined>(undefined);
