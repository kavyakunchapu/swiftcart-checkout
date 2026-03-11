import { create } from 'zustand';

export interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  items: CartItem[];
  total: number;
  date: string;
}

interface CartState {
  items: CartItem[];
  lastOrder: OrderRecord | null;
  addItem: (product: Product) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  completeOrder: () => string;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  lastOrder: null,
  addItem: (product) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === product.id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        };
      }
      return { items: [...state.items, { ...product, quantity: 1 }] };
    }),
  removeItem: (id) =>
    set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  updateQuantity: (id, quantity) =>
    set((state) => ({
      items:
        quantity <= 0
          ? state.items.filter((i) => i.id !== id)
          : state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
    })),
  clearCart: () => set({ items: [] }),
  getTotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
  completeOrder: () => {
    const state = get();
    const orderId = 'ORD-' + Date.now().toString(36).toUpperCase();
    const order: OrderRecord = {
      orderId,
      items: [...state.items],
      total: state.items.reduce((sum, i) => sum + i.price * i.quantity, 0),
      date: new Date().toLocaleString('en-IN'),
    };
    set({ lastOrder: order, items: [] });
    return orderId;
  },
}));
