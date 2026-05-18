import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Category = 'Coffee' | 'Drinks' | 'Snacks' | 'Meals';

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export type OrderStatus = 'Pending' | 'Preparing' | 'Delivered';

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  date: string;
  customerDetails: {
    name: string;
    phone: string;
    tableOrAddress?: string;
  };
}

interface StoreState {
  menuItems: MenuItem[];
  cart: CartItem[];
  orders: Order[];
  isAdminAuthenticated: boolean;
  
  // Actions
  setAdminAuthenticated: (status: boolean) => void;
  
  // Menu Actions
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (id: string, updatedItem: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  
  // Cart Actions
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  
  // Order Actions
  placeOrder: (customerDetails: Order['customerDetails']) => string;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const initialMenuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Classic Espresso',
    category: 'Coffee',
    price: 3.5,
    description: 'Rich, full-bodied espresso with a thick crema.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=700&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Caramel Macchiato',
    category: 'Coffee',
    price: 4.5,
    description: 'Espresso combined with vanilla-flavored syrup, milk and caramel drizzle.',
    image: 'https://images.unsplash.com/photo-1485601552554-469b615da2a9?q=80&w=700&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Iced Matcha Latte',
    category: 'Drinks',
    price: 5.0,
    description: 'Premium matcha green tea blended with milk and served over ice.',
    image: 'https://images.unsplash.com/photo-1536281140994-b2584aa17961?q=80&w=700&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Avocado Toast',
    category: 'Snacks',
    price: 8.0,
    description: 'Smashed avocado on artisan sourdough with cherry tomatoes and microgreens.',
    image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5e?q=80&w=700&auto=format&fit=crop'
  },
  {
    id: '5',
    name: 'Truffle Fries',
    category: 'Snacks',
    price: 6.5,
    description: 'Crispy french fries tossed in truffle oil and parmesan cheese.',
    image: 'https://images.unsplash.com/photo-1530016555861-3d1f3f5a0464?q=80&w=700&auto=format&fit=crop'
  },
  {
    id: '6',
    name: 'Signature Burger',
    category: 'Meals',
    price: 14.0,
    description: 'Juicy beef patty with caramelized onions, cheddar, and our secret sauce.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=700&auto=format&fit=crop'
  },
  {
    id: '7',
    name: 'Grilled Salmon Bowl',
    category: 'Meals',
    price: 16.5,
    description: 'Fresh grilled salmon over quinoa with roasted seasonal vegetables.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=700&auto=format&fit=crop'
  }
];

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      menuItems: initialMenuItems,
      cart: [],
      orders: [],
      isAdminAuthenticated: false,

      setAdminAuthenticated: (status) => set({ isAdminAuthenticated: status }),

      addMenuItem: (item) => set((state) => ({
        menuItems: [...state.menuItems, { ...item, id: Math.random().toString(36).substring(2, 9) }]
      })),

      updateMenuItem: (id, updatedItem) => set((state) => ({
        menuItems: state.menuItems.map((item) => item.id === id ? { ...item, ...updatedItem } : item)
      })),

      deleteMenuItem: (id) => set((state) => ({
        menuItems: state.menuItems.filter((item) => item.id !== id)
      })),

      addToCart: (item) => set((state) => {
        const existingItem = state.cart.find((ci) => ci.menuItem.id === item.id);
        if (existingItem) {
          return {
            cart: state.cart.map((ci) =>
              ci.menuItem.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
            )
          };
        }
        return { cart: [...state.cart, { menuItem: item, quantity: 1 }] };
      }),

      removeFromCart: (itemId) => set((state) => ({
        cart: state.cart.filter((ci) => ci.menuItem.id !== itemId)
      })),

      updateCartQuantity: (itemId, quantity) => set((state) => ({
        cart: quantity <= 0 
          ? state.cart.filter((ci) => ci.menuItem.id !== itemId)
          : state.cart.map((ci) => ci.menuItem.id === itemId ? { ...ci, quantity } : ci)
      })),

      clearCart: () => set({ cart: [] }),

      placeOrder: (customerDetails) => {
        const { cart, orders } = get();
        if (cart.length === 0) return '';
        
        const total = cart.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
        const newOrderId = `ORD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        
        const newOrder: Order = {
          id: newOrderId,
          items: [...cart],
          total,
          status: 'Pending',
          date: new Date().toISOString(),
          customerDetails
        };
        
        set({ orders: [newOrder, ...orders], cart: [] });
        return newOrderId;
      },

      updateOrderStatus: (orderId, status) => set((state) => ({
        orders: state.orders.map((order) => order.id === orderId ? { ...order, status } : order)
      })),
    }),
    {
      name: 'brew-haven-storage',
    }
  )
);
