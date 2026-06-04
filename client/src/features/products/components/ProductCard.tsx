import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  onProductClick?: (product: Product) => void;
}

export function ProductCard({ product, onProductClick }: ProductCardProps) {
  function handleClick() {
    onProductClick?.(product);
  }

  return (
    <div
      onClick={handleClick}
      className="group relative flex cursor-pointer flex-col rounded-3xl border border-white/5 bg-neutral-900/40 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-neutral-800/60 hover:shadow-2xl hover:shadow-cyan-900/10"
    >
      {/* Image Container */}
      <div className="relative mb-4 aspect-square overflow-hidden rounded-2xl bg-neutral-950">
        <img
          src={product.images?.[0]}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute right-3 top-3 rounded-full bg-black/50 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
          {product.brand}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col">
        <h3 className="mb-1 text-lg font-semibold text-white line-clamp-1">
          {product.title}
        </h3>

        <p className="mb-4 text-xs text-neutral-400">
          {product.category?.name}
        </p>

        <div className="mt-auto flex items-end justify-between">
          <span className="text-xl font-bold text-cyan-400">
            ${product.price}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation(); // جلوگیری از باز شدن مودال دو بار
              onProductClick?.(product);
            }}
            className="rounded-xl border border-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}
