interface SuccessPageProps {
  orderId: string;
  goHome: () => void;
}

export function SuccessPage({ orderId, goHome }: SuccessPageProps) {
  return (
    <div className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center gap-6">

      <h1 className="text-4xl font-bold text-green-400">
        Payment Successful
      </h1>

      <p className="text-neutral-400">
        Your order has been placed successfully
      </p>

      <div className="bg-neutral-900 px-6 py-4 rounded-xl border border-white/10">
        Order ID: <span className="text-cyan-400 font-bold">{orderId}</span>
      </div>

      <button
        onClick={goHome}
        className="mt-4 bg-cyan-400 text-black font-bold px-6 py-3 rounded-xl hover:bg-cyan-300"
      >
        Back to Home
      </button>

    </div>
  );
}
