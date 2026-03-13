import { createContext, useState } from 'react';
import type {
  CartItem,
  CartContextType,
  Product,
  ProviderProps,
} from '../types/types';

export const CartContext = createContext<CartContextType | undefined>(
  undefined,
);

export function CartProvider({ children }: ProviderProps) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
}
