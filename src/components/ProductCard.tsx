// src/components/ProductCard.tsx
import type { Product } from "../types/useCart";
import { useCart } from "../hooks/usecart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { addToCart, loading } = useCart();

  const handleAddToCart = async () => {
    await addToCart(product); 
  };

  return (
    <div className="border p-4 rounded shadow">
      {product.image && (
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-40 object-cover mb-2"
        />
      )}
      <h3 className="font-bold text-lg">{product.name}</h3>
      <p className="text-gray-600">${product.price}</p>
      <button
        className="mt-2 bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
        onClick={handleAddToCart}
        disabled={loading}
      >
        {loading ? "Loading..." : "Add to Cart"}
      </button>
    </div>
  );
}
