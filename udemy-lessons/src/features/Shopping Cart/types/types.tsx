export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  category: string;
  rating: number;
  image: string;
};

export type ProviderProps = { children: React.ReactNode };
export type ProductContextType = {
  products: any[];
  loading: boolean;
  error: string | null;
};

export type CartContextType = {
  cart: any[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
};
export type CartItem = Product & { qty: number };
