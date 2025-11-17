import { useState } from "react";
import { Cartcontext } from "./CartContext";
import type { Product, CartState } from "../types/useCart";
import { api } from "../Services/api";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartState>({ items: [] });
  const [loading, setLoading] = useState(false);

  const addToCart = async (product: Product) => {
    setLoading(true);

    setCart(prev => ({
      items: [...prev.items, { ...product, qty: 1 }],
    }));

    await api(700);

    setLoading(false);
  };

  const updateQty = async (productId: number, qty: number) => {
    setLoading(true);

    setCart(prev => ({
      items: prev.items.map(item =>
        item.id === productId ? { ...item, qty } : item
      ),
    }));

    await api(700);

    setLoading(false);
  };

  const removeItem = async (productId: number) => {
    setLoading(true);

    setCart(prev => ({
      items: prev.items.filter(item => item.id !== productId),
    }));

    await api(700);

    setLoading(false);
  };

  return (
    <Cartcontext.Provider
      value={{ cart, addToCart, updateQty, removeItem, loading }}
    >
      {children}
    </Cartcontext.Provider>
  );
}
