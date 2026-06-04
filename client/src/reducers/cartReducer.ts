import type { CartAction, CartItem, CartState } from "../features/products/cart";

export const initialCartState: CartState = {
  items: [],
};

export function cartReducer(
  state: CartState,
  action: CartAction
): CartState {
  switch (action.type) {
    case "ADD_ITEM": {
      const product = action.payload;

      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item) => {
            if (item.id !== product.id) return item;

            if (item.quantity >= item.stock) {
              return item;
            }

            return {
              ...item,
              quantity: item.quantity + 1,
            };
          }),
        };
      }

      if (product.stock <= 0) {
        return state;
      }

      const newItem: CartItem = {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.images[0] ?? "/placeholder.png",
        quantity: 1,
        stock: product.stock,
      };

      return {
        ...state,
        items: [...state.items, newItem],
      };
    }

    case "REMOVE_ITEM": {
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.payload),
      };
    }

    case "INCREASE_QTY": {
      return {
        ...state,
        items: state.items.map((item) => {
          if (item.id !== action.payload) return item;

          if (item.quantity >= item.stock) {
            return item;
          }

          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }),
      };
    }

    case "DECREASE_QTY": {
      const targetItem = state.items.find((item) => item.id === action.payload);

      if (!targetItem) {
        return state;
      }

      if (targetItem.quantity <= 1) {
        return {
          ...state,
          items: state.items.filter((item) => item.id !== action.payload),
        };
      }

      return {
        ...state,
        items: state.items.map((item) => {
          if (item.id !== action.payload) return item;

          return {
            ...item,
            quantity: item.quantity - 1,
          };
        }),
      };
    }

    case "CLEAR_CART": {
      return {
        ...state,
        items: [],
      };
    }

    default:
      return state;
  }
}
