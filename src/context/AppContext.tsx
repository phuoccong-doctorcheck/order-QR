import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import { MenuItem } from "@/data/menuData";

interface CustomerInfo {
  name: string;
  tableNumber: string;
}

interface CartItem {
  item: MenuItem;
  quantity: number;
}

interface OrderResult {
  orderNumber: string;
  items: CartItem[];
  customerName: string;
  tableNumber: string;
  total: number;
}

interface AppState {
  customer: CustomerInfo | null;
  cart: CartItem[];
  lastOrder: OrderResult | null;
}

type AppAction =
  | { type: "SET_CUSTOMER"; payload: CustomerInfo }
  | { type: "CLEAR_CUSTOMER" }
  | { type: "ADD_TO_CART"; payload: MenuItem }
  | { type: "REMOVE_FROM_CART"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { itemId: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "SET_LAST_ORDER"; payload: OrderResult }
  | { type: "LOAD_STATE"; payload: AppState };

const initialState: AppState = {
  customer: null,
  cart: [],
  lastOrder: null,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_CUSTOMER":
      return { ...state, customer: action.payload };
    case "CLEAR_CUSTOMER":
      return { ...state, customer: null };
    case "ADD_TO_CART": {
      const existingIndex = state.cart.findIndex(
        (ci) => ci.item.id === action.payload.id
      );
      if (existingIndex >= 0) {
        const newCart = [...state.cart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + 1,
        };
        return { ...state, cart: newCart };
      }
      return {
        ...state,
        cart: [...state.cart, { item: action.payload, quantity: 1 }],
      };
    }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((ci) => ci.item.id !== action.payload),
      };
    case "UPDATE_QUANTITY": {
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter((ci) => ci.item.id !== action.payload.itemId),
        };
      }
      return {
        ...state,
        cart: state.cart.map((ci) =>
          ci.item.id === action.payload.itemId
            ? { ...ci, quantity: action.payload.quantity }
            : ci
        ),
      };
    }
    case "CLEAR_CART":
      return { ...state, cart: [] };
    case "SET_LAST_ORDER":
      return { ...state, lastOrder: action.payload };
    case "LOAD_STATE":
      return action.payload;
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  cartTotal: number;
  cartItemCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "qr-menu-state";

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: "LOAD_STATE", payload: parsed });
      } catch (e) {
        console.error("Failed to parse saved state", e);
      }
    }
  }, []);

  // Save to localStorage on state change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const cartTotal = state.cart.reduce(
    (sum, ci) => sum + ci.item.price * ci.quantity,
    0
  );

  const cartItemCount = state.cart.reduce((sum, ci) => sum + ci.quantity, 0);

  return (
    <AppContext.Provider value={{ state, dispatch, cartTotal, cartItemCount }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
