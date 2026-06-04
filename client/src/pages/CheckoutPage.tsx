import { useCart } from "../context/CartContext";

interface CheckoutPageProps {
  goBack: () => void;
  goToPayment: () => void;
}

export function CheckoutPage({ goBack, goToPayment }: CheckoutPageProps) {
  const { items, subtotal } = useCart();

  // محاسبات مالی
  const tax = subtotal * 0.09;
  const shipping = subtotal > 100 ? 0 : 15;
  const total = subtotal + tax + shipping;

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-20">
      {/* دکمه بازگشت */}
      <button
        onClick={goBack}
        className="mb-8 text-neutral-400 hover:text-white transition flex items-center gap-2"
      >
        ← Back to Shopping
      </button>

      <h1 className="text-3xl font-bold mb-10">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* لیست محصولات */}
        <div className="lg:col-span-2 space-y-4">
          {items.length === 0 ? (
            <div className="text-neutral-500 py-10 text-center border border-dashed border-neutral-800 rounded-xl">
              Your cart is empty.
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 bg-neutral-900 rounded-xl border border-white/5"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-contain rounded-lg bg-neutral-800 p-2"
                />

                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-sm text-neutral-400">
                    Quantity: {item.quantity}
                  </p>
                </div>

                <div className="font-bold text-cyan-400 text-lg">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))
          )}
        </div>

        {/* خلاصه فاکتور */}
        <div className="bg-neutral-900 p-8 rounded-2xl border border-white/5 h-fit lg:sticky lg:top-24">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>

          <div className="space-y-4 text-sm">
            <div className="flex justify-between text-neutral-400">
              <span>Subtotal</span>
              <span className="text-white font-medium">${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-neutral-400">
              <span>Tax (9%)</span>
              <span className="text-white font-medium">${tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-neutral-400">
              <span>Shipping</span>
              <span className="text-white font-medium">
                {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
              </span>
            </div>

            <div className="flex justify-between text-lg font-bold pt-4 border-t border-white/10 mt-4">
              <span>Total</span>
              <span className="text-cyan-400">${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={goToPayment}
            disabled={items.length === 0}
            className="w-full mt-8 bg-cyan-400 text-black font-bold py-4 rounded-xl hover:bg-cyan-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Continue to Payment
          </button>
        </div>
      </div>
    </div>
  );
}
