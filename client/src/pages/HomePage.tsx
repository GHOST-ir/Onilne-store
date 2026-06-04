import { useEffect, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { getProducts } from "../features/products/api";
import { ProductGrid } from "../features/products/components/ProductsGrid";
import { ProductModal } from "../features/products/components/ProductModal";
import type { Product } from "../features/products/types";

const PRODUCTS_PER_PAGE = 8;

const categories = [
  { label: "All", value: "" },
  { label: "Keyboards", value: "keyboards" },
  { label: "Mouses", value: "mouses" },
  { label: "Monitors", value: "monitors" },
  { label: "Motherboards", value: "motherboards" },
  { label: "Graphic Cards", value: "graphic-cards" },
  { label: "RAM", value: "ram" },
  { label: "SSD", value: "ssd" },
  { label: "Power", value: "power" }
];

export function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const hasPreviousPage = page > 1;
  const hasNextPage = products.length === PRODUCTS_PER_PAGE;

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      try {
        setIsLoading(true);
        setErrorMessage(null);

        const data = await getProducts({
          page,
          limit: PRODUCTS_PER_PAGE,
          ...(selectedCategory ? { category: selectedCategory } : {}),
        });

        if (!ignore) {
          setProducts(data);
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(
            error instanceof Error ? error.message : "Something went wrong."
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [page, selectedCategory]);

  function handlePreviousPage() {
    if (!hasPreviousPage || isLoading) return;
    setPage((currentPage) => currentPage - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleNextPage() {
    if (!hasNextPage || isLoading) return;
    setPage((currentPage) => currentPage + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCategoryChange(category: string) {
    if (isLoading) return;
    setSelectedCategory(category);
    setPage(1);
  }

  function handleProductClick(product: Product) {
    setSelectedProduct(product);
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      {/* Hero Section */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-cyan-400">
            Console Store
          </p>
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Build your dream setup with premium hardware.
            </h1>
            <p className="mt-6 text-lg leading-8 text-neutral-400">
              Discover gaming keyboards, mice, monitors, motherboards, graphic
              cards, RAM, SSDs and power supplies.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-400">
              Products
            </p>
            <h2 className="mt-2 text-3xl font-bold">Latest Products</h2>

            <div className="mt-5 flex items-center gap-3 overflow-hidden">
              <button
                type="button"
                onClick={() => setIsFilterOpen((current) => !current)}
                className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                  isFilterOpen || selectedCategory
                    ? "border-cyan-400/50 bg-cyan-400/10 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.08)]"
                    : "border-white/10 bg-neutral-900/70 text-white hover:border-cyan-400/50 hover:bg-white/5"
                }`}
              >
                {isFilterOpen ? <X size={16} /> : <SlidersHorizontal size={16} />}
                Filter
              </button>

              <div
                className={`hide-scrollbar flex items-center gap-3 overflow-x-auto overflow-y-hidden whitespace-nowrap transition-all duration-500 ease-out ${
                  isFilterOpen
                    ? "max-w-[1000px] translate-x-0 opacity-100"
                    : "max-w-0 -translate-x-4 opacity-0"
                }`}
              >
                {categories.map((category) => {
                  const isActive = selectedCategory === category.value;
                  return (
                    <button
                      key={category.label}
                      type="button"
                      onClick={() => handleCategoryChange(category.value)}
                      className={`shrink-0 rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                        isActive
                          ? "border-cyan-400 bg-cyan-400 text-neutral-950 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
                          : "border-white/10 bg-neutral-900/70 text-white hover:border-cyan-400/50 hover:bg-white/5"
                      }`}
                    >
                      {category.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePreviousPage}
              disabled={!hasPreviousPage || isLoading}
              className="rounded-xl border border-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <span className="rounded-xl border border-white/10 bg-neutral-900 px-4 py-2 text-sm text-neutral-300">
              Page {page}
            </span>
            <button
              type="button"
              onClick={handleNextPage}
              disabled={!hasNextPage || isLoading}
              className="rounded-xl bg-cyan-400 px-4 py-2 text-sm font-semibold text-neutral-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-10 text-center text-neutral-400 backdrop-blur-sm">
            Loading products...
          </div>
        ) : errorMessage ? (
          <div className="rounded-2xl border border-red-500/30 bg-red-950/30 p-10 text-center text-red-300">
            {errorMessage}
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-10 text-center text-neutral-400">
            No products found.
          </div>
        ) : (
          <>
            <ProductGrid 
              products={products} 
              onProductClick={handleProductClick} 
            />
            
            <div className="mt-12 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={handlePreviousPage}
                disabled={!hasPreviousPage || isLoading}
                className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <span className="rounded-xl border border-white/10 bg-neutral-900 px-5 py-2.5 text-sm text-neutral-300">
                Page {page}
              </span>
              <button
                type="button"
                onClick={handleNextPage}
                disabled={!hasNextPage || isLoading}
                className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </>
        )}
      </section>

      {/* Product Detail Modal */}
      <ProductModal 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </main>
  );
}
