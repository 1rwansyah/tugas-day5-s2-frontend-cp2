import ProductCard from "../components/ProductCard";
import type { Product } from "../types/useCart";

const products: Product[] = [
  { id: 1, name: "Laptop Asus", price: 1200, image: "https://via.placeholder.com/150" },
  { id: 2, name: "Keyboard Mechanical", price: 150, image: "https://via.placeholder.com/150" },
  { id: 3, name: "Mouse Wireless", price: 80, image: "https://via.placeholder.com/150" },
];

export default function Products() {
  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
