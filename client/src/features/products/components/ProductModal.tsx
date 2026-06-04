import { useEffect } from "react";
import { X, ShoppingCart, Check } from "lucide-react";
import type { Product } from "../types";
import { useCart } from "../../../context/CartContext";
import toast from "react-hot-toast";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  // اضافه کردن items برای دسترسی به محتویات سبد خرید
  const { addToCart, items } = useCart();

  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    if (product) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, [product, onClose]);

  if (!product) return null;

  // محاسبه موجودی باقی‌مانده
  const cartItem = items.find((item) => item.id === product.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;
  const remainingStock = product.stock - quantityInCart;
  const canAdd = remainingStock > 0;

  const imageUrl =
    product.images && product.images.length > 0
      ? product.images[0]
      : "/placeholder.png";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-2xl md:flex">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full bg-black/50 p-2 text-white/70 hover:bg-black hover:text-white transition"
        >
          <X size={20} />
        </button>

        <div className="flex items-center justify-center bg-neutral-800 md:w-1/2">
          <img
            src={imageUrl}
            alt={product.title}
            className="h-full max-h-[500px] w-full object-contain p-8"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/placeholder.png";
            }}
          />
        </div>

        <div className="flex flex-col p-8 md:w-1/2">
          <div className="flex-1">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
              {product.category?.name}
            </span>

            <h2 className="mt-2 text-3xl font-bold text-white">
              {product.title}
            </h2>

            <p className="mt-4 text-neutral-400 leading-relaxed">
              Experience the next level of performance with the {product.title}.
              Built for enthusiasts who demand quality and durability.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-emerald-400">
              <Check size={16} />
              <span>
                {canAdd ? `In Stock (${remainingStock})` : "Out of Stock"}
              </span>
            </div>
          </div>

          <div className="mt-8 border-t border-white/5 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-neutral-500">Price</p>
                <p className="text-3xl font-bold text-white">
                  ${product.price}
                </p>
              </div>

              <button
                disabled={!canAdd}
                onClick={() => {
                  addToCart(product)
                  toast.success(`${product.title} added to cart`)
                } }
                className="flex items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-neutral-950 transition hover:bg-cyan-300 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ShoppingCart size={20} />
                {canAdd ? "Add to Cart" : "Sold Out"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
