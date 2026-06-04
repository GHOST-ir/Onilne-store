import { X, Plus, Minus, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../../../context/CartContext";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  goToCheckout: () => void;
}

export function CartDrawer({
  open,
  onClose,
  goToCheckout,
}: CartDrawerProps) {
  const {
    items,
    subtotal,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed right-0 top-0 z-[100] h-full w-[380px] bg-neutral-950 border-l border-white/10 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h2 className="text-lg font-bold text-white">Your Cart</h2>

              <button onClick={onClose}>
                <X className="text-white/70 hover:text-white" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 && (
                <p className="text-neutral-500 text-sm">
                  Your cart is empty.
                </p>
              )}

              {items.map((item) => (
                <motion.div key={item.id} layout className="flex gap-4">
                  <img
                    src={item.image}
                    className="h-16 w-16 rounded-lg object-contain bg-neutral-800 p-2"
                  />

                  <div className="flex flex-1 flex-col">
                    <h3 className="text-sm font-medium text-white">
                      {item.title}
                    </h3>

                    <p className="text-xs text-neutral-500">
                      ${item.price}
                    </p>

                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => decreaseQty(item.id)}
                        className="p-1 bg-white/5 rounded hover:bg-white/10"
                      >
                        <Minus size={14} className="text-white" />
                      </button>

                      <span className="text-sm text-white">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQty(item.id)}
                        className="p-1 bg-white/5 rounded hover:bg-white/10"
                      >
                        <Plus size={14} className="text-white" />
                      </button>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-auto p-1 text-red-400 hover:text-red-300"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-white/10 p-6 space-y-4">
              <div className="flex justify-between text-sm text-neutral-400">
                <span>Subtotal</span>

                <span className="text-white font-bold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <button
                onClick={() => {
                  onClose();
                  goToCheckout();
                }}
                className="w-full bg-cyan-400 text-black font-bold py-3 rounded-xl hover:bg-cyan-300 transition"
              >
                Checkout
              </button>

              {items.length > 0 && (
                <button
                  onClick={clearCart}
                  className="w-full text-xs text-neutral-500 hover:text-red-400 transition"
                >
                  Clear Cart
                </button>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
