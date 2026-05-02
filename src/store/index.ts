import { configureStore } from '@reduxjs/toolkit';
import productsReducer, { setProducts } from './slices/productsSlice';
import ordersReducer, { setOrders } from './slices/ordersSlice';
import cartReducer, { setCartItems } from './slices/cartSlice';

// Persistence keys
const PRODUCTS_KEY = 'admin-dashboard-products';
const ORDERS_KEY = 'admin-dashboard-orders';
const CART_KEY = 'admin-dashboard-cart';

/**
 * Custom persistence middleware
 * Saves products and orders to localStorage after each action
 * Note: We don't persist loading or error states
 */
const persistenceMiddleware = (store: any) => (next: any) => (action: any) => {
  const result = next(action);

  // Save products to localStorage
  const productsState = store.getState().products.items;
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(productsState));

  // Save orders to localStorage
  const ordersState = store.getState().orders.items;
  localStorage.setItem(ORDERS_KEY, JSON.stringify(ordersState));

  // Save cart to localStorage
  const cartState = store.getState().cart.items;
  localStorage.setItem(CART_KEY, JSON.stringify(cartState));

  return result;
};

/**
 * Load persisted state from localStorage
 */
export const loadPersistedState = () => {
  try {
    const productsData = localStorage.getItem(PRODUCTS_KEY);
    const ordersData = localStorage.getItem(ORDERS_KEY);
    const cartData = localStorage.getItem(CART_KEY);

    return {
      products: productsData ? JSON.parse(productsData) : [],
      orders: ordersData ? JSON.parse(ordersData) : [],
      cart: cartData ? JSON.parse(cartData) : [],
    };
  } catch (error) {
    console.error('Failed to load persisted state:', error);
    return {
      products: [],
      orders: [],
      cart: [],
    };
  }
};

// Create store
export const store = configureStore({
  reducer: {
    products: productsReducer,
    orders: ordersReducer,
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(persistenceMiddleware),
});

/**
 * Rehydrate store with persisted data
 * Call this in App component on mount
 */
export const rehydrateStore = (store: any) => {
  const { products, orders, cart } = loadPersistedState();
  
  if (products.length > 0) {
    store.dispatch(setProducts(products));
  }
  
  if (orders.length > 0) {
    store.dispatch(setOrders(orders));
  }

  if (cart.length > 0) {
    store.dispatch(setCartItems(cart));
  }
};

// Export types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
