import { createContext, useContext, useEffect, useState } from "react";
import { byId } from "./data/meals.js";

const CartContext = createContext(null);
const KEY = "freshbite-cart";

function load() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(v) ? v.filter((x) => byId(x.id)) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items]);

  const add = (id) =>
    setItems((list) =>
      list.some((x) => x.id === id)
        ? list.map((x) => (x.id === id ? { ...x, qty: x.qty + 1 } : x))
        : [...list, { id, qty: 1 }]
    );
  const decrease = (id) =>
    setItems((list) =>
      list.flatMap((x) => (x.id === id ? (x.qty > 1 ? [{ ...x, qty: x.qty - 1 }] : []) : [x]))
    );
  const remove = (id) => setItems((list) => list.filter((x) => x.id !== id));
  const clear = () => setItems([]);

  const count = items.reduce((s, x) => s + x.qty, 0);
  const total = items.reduce((s, x) => s + x.qty * byId(x.id).price, 0);

  return (
    <CartContext.Provider value={{ items, count, total, add, decrease, remove, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);