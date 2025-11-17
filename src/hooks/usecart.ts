import { useContext } from "react";
import { Cartcontext } from "../context/CartContext";


export function useCart() {
  const context = useContext(Cartcontext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context; // { cart, addToCart, updateQty, removeItem, loading }
}
