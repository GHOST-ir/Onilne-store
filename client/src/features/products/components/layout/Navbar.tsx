import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { useCart } from "../../../../context/CartContext";
import { CartDrawer } from "../CartDrawer";

interface NavbarProps {
  goToCheckout: () => void;
}

export function Navbar({ goToCheckout }: NavbarProps) {
  const { cartCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-6 left-0 right-0 z-50 mx-auto flex h-16 w-[70%] items-center justify-between rounded-2xl border border-white/10 bg-neutral-950/70 px-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] backdrop-blur-xl">
        
        <div className="flex items-center gap-2 cursor-pointer">
          <span className="text-xl font-bold tracking-tighter text-white">
            CONSOLE<span className="text-cyan-400">STORE</span>
          </span>
        </div>

        <div className="flex items-center gap-8">
          <span className="text-xs font-medium text-neutral-400 hover:text-white cursor-pointer">
            Products
          </span>
          <span className="text-xs font-medium text-neutral-400 hover:text-white cursor-pointer">
            About
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition"
          >
            <ShoppingBag size={18} className="text-white" />

            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-500 text-[9px] font-bold text-black">
                {cartCount}
              </span>
            )}
          </button>

          <div className="flex items-center gap-2 cursor-pointer">
            <span className="text-sm font-medium text-white">
              console@bash01001
            </span>

            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-cyan-400 via-blue-500 to-white shadow-[0_0_15px_rgba(6,182,212,0.3)]" />
          </div>
        </div>
      </nav>

      <CartDrawer
        open={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        goToCheckout={goToCheckout}
      />
    </>
  );
}
