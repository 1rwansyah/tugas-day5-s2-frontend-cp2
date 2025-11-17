// src/pages/Cart.tsx
import CartItem from "../components/CartItem";
import { useCart } from "../hooks/usecart";

export default function Cart() {
  const { cart, loading } = useCart();

  // Hitung total harga
  const totalPrice = cart.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {cart.items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="space-y-2">
          {cart.items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
      )}

      <div className="mt-4 font-bold text-lg">
        Total: ${totalPrice.toFixed(2)}
      </div>

      {loading && <p className="mt-2 text-gray-500">Updating cart...</p>}
    </div>
  );
}
