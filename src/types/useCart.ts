// Tipe produk
export type Product = {
  id: number;
  name: string;
  price: number;
  image?: string;
};

// Item di keranjang
export type CartItem = Product & {
  qty: number;
};

// State cart global
export type CartState = {
  items: CartItem[];
};
