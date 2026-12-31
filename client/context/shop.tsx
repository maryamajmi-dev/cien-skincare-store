import { createContext, useContext, useState, type ReactNode } from "react";
import { allProducts, type Product } from "@/data/catalog";

export interface CartLine {
  product: Product;
  quantity: number;
}

interface ShopState {
  cart: CartLine[];
  cartCount: number;
  saved: string[];
  addToCart: (product: Product) => void;
  setQuantity: (id: string, quantity: number) => void;
  toggleSaved: (id: string) => void;
}

const ShopContext = createContext<ShopState | null>(null);

const initialCart: CartLine[] = ["reverence-hand-balm", "classic-skin-care-kit"].map(
  (id) => ({ product: allProducts.find((p) => p.id === id)!, quantity: 1 }),
);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState(initialCart);
  // The design opens with one saved item.
  const [saved, setSaved] = useState<string[]>(["lucent-facial-concentrate"]);

  const addToCart = (product: Product) =>
    setCart((lines) =>
      lines.some((l) => l.product.id === product.id)
        ? lines.map((l) =>
            l.product.id === product.id ? { ...l, quantity: l.quantity + 1 } : l,
          )
        : [...lines, { product, quantity: 1 }],
    );

  const setQuantity = (id: string, quantity: number) =>
    setCart((lines) =>
      quantity === 0
        ? lines.filter((l) => l.product.id !== id)
        : lines.map((l) => (l.product.id === id ? { ...l, quantity } : l)),
    );

  const toggleSaved = (id: string) =>
    setSaved((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
    );

  const cartCount = cart.reduce((sum, l) => sum + l.quantity, 0);

  return (
    <ShopContext.Provider
      value={{ cart, cartCount, saved, addToCart, setQuantity, toggleSaved }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used within ShopProvider");
  return context;
}
