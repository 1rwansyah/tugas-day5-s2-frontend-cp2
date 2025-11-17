// src/components/CartItem.tsx
import React from "react";
import type { CartItem } from "../types/useCart";
import { useCart } from "../hooks/usecart";

type Props = {
  item: CartItem;
};

export default function CartItem({ item }: Props) {
  const { updateQty, removeItem, loading } = useCart();

  // Update quantity
  const handleQtyChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const qty = parseInt(e.target.value);
    if (qty >= 1) {
      await updateQty(item.id, qty); // Optimistic update
    }
  };

  // Remove item
  const handleRemove = async () => {
    await removeItem(item.id); // Optimistic update
  };

  return (
    <div className="flex items-center justify-between border-b py-2">
      <div>
        <h4 className="font-bold">{item.name}</h4>
        <p>${item.price}</p>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="number"
          value={item.qty}
          min={1}
          className="w-16 border rounded text-center"
          onChange={handleQtyChange}
          disabled={loading}
        />
        <button
          className="bg-red-500 text-white px-3 py-1 rounded disabled:opacity-50"
          onClick={handleRemove}
          disabled={loading}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
