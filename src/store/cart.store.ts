import { useSyncExternalStore } from "react";
import type { Product } from "../types/product";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, qty?: number, openDrawer?: boolean) => void;
  updateQty: (key: string, qty: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

export const getProductKey = (p: Product) =>
  String(p.id ?? p.serialNumber ?? p.name);

const STORAGE_KEY = "techstore-cart";
const listeners = new Set<() => void>();

const readStoredItems = (): CartItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = stored ? JSON.parse(stored) : null;
    if (
      parsed &&
      typeof parsed === "object" &&
      "items" in parsed &&
      Array.isArray(parsed.items)
    ) {
      return parsed.items as CartItem[];
    }
  } catch {
    // Ignore unavailable storage or invalid persisted data.
  }
  return [];
};

let state: CartState;

const setState = (partial: Partial<CartState>) => {
  state = { ...state, ...partial };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: state.items }));
  } catch {
    // The cart remains usable when storage is unavailable.
  }
  listeners.forEach((listener) => listener());
};

const getState = () => state;
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

state = {
  items: typeof localStorage === "undefined" ? [] : readStoredItems(),
  isOpen: false,
  openCart: () => setState({ isOpen: true }),
  closeCart: () => setState({ isOpen: false }),
  addItem: (product, qty = 1, openDrawer = true) => {
    if (!product.isAvailable || product.stockQuantity <= 0) return;
    const key = getProductKey(product);
    const existing = getState().items.find(
      (item) => getProductKey(item.product) === key
    );
    const safeQty = Math.max(1, Math.min(qty, product.stockQuantity));

    if (existing) {
      const nextQty = Math.min(
        existing.quantity + safeQty,
        product.stockQuantity
      );
      setState({
        items: getState().items.map((item) =>
          getProductKey(item.product) === key
            ? { ...item, quantity: nextQty }
            : item
        ),
        ...(openDrawer ? { isOpen: true } : {}),
      });
    } else {
      setState({
        items: [...getState().items, { product, quantity: safeQty }],
        ...(openDrawer ? { isOpen: true } : {}),
      });
    }
  },
  updateQty: (key, qty) => {
    if (qty <= 0) {
      getState().removeItem(key);
      return;
    }
    setState({
      items: getState().items.map((item) =>
        getProductKey(item.product) === key
          ? { ...item, quantity: Math.min(qty, item.product.stockQuantity) }
          : item
      ),
    });
  },
  removeItem: (key) =>
    setState({
      items: getState().items.filter(
        (item) => getProductKey(item.product) !== key
      ),
    }),
  clearCart: () => setState({ items: [] }),
};

export const useCartStore = <T = CartState>(
  selector: (cart: CartState) => T = (cart) => cart as unknown as T
): T => {
  const cart = useSyncExternalStore(subscribe, getState, getState);
  return selector(cart);
};