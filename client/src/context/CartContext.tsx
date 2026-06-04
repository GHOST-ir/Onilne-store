import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from "react";

import type { Product } from "../features/products/types";
import type { CartItem, CartState } from "../features/products/cart";
import { cartReducer, initialCartState } from "../reducers/cartReducer";

type CartContextValue = {
  items: CartItem[];
  cartCount: number;
  subtotal: number;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  increaseQty: (productId: string) => void;
  decreaseQty: (productId: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const CART_STORAGE_KEY = "ninja-shop-cart";

function getInitialCartState(): CartState {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!storedCart) {
      return initialCartState;
    }

    const parsedCart = JSON.parse(storedCart) as CartState;

    if (!Array.isArray(parsedCart.items)) {
      return initialCartState;
    }

    return parsedCart;
  } catch {
    return initialCartState;
  }
}

type CartProviderProps = {
  children: ReactNode;
};

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(
    cartReducer,
    undefined,
    getInitialCartState
  );

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const cartCount = useMemo(() => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  }, [state.items]);

  const subtotal = useMemo(() => {
    return state.items.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  }, [state.items]);

  const value = useMemo<CartContextValue>(() => {
    return {
      items: state.items,
      cartCount,
      subtotal,

      addToCart: (product) => {
        dispatch({
          type: "ADD_ITEM",
          payload: product,
        });
      },

      removeFromCart: (productId) => {
        dispatch({
          type: "REMOVE_ITEM",
          payload: productId,
        });
      },

      increaseQty: (productId) => {
        dispatch({
          type: "INCREASE_QTY",
          payload: productId,
        });
      },

      decreaseQty: (productId) => {
        dispatch({
          type: "DECREASE_QTY",
          payload: productId,
        });
      },

      clearCart: () => {
        dispatch({
          type: "CLEAR_CART",
        });
      },
    };
  }, [state.items, cartCount, subtotal]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
