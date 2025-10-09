// apps/web/src/store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import { api } from "./api";
import cartReducer from "./cartSlice";

// Load cart state from localStorage
const loadCart = () => {
  if (typeof window !== "undefined") {
    try {
      const saved = localStorage.getItem("shoppingCart");
      return saved ? { cart: JSON.parse(saved) } : undefined;
    } catch (error) {
      console.error("Failed to load cart:", error);
    }
  }
  return undefined;
};

// Save cart state to localStorage
const saveCart = (state: any) => {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("shoppingCart", JSON.stringify(state.cart));
    } catch (error) {
      console.error("Failed to save cart:", error);
    }
  }
};

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    cart: cartReducer,
  },
  preloadedState: loadCart(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

// Subscribe to store updates
store.subscribe(() => saveCart(store.getState()));

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
