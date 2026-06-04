import { useState } from "react";
import { useCart } from "../context/CartContext";

interface PaymentPageProps {
  goBack: () => void;
  onSuccess: (orderId: string) => void;
}

export function PaymentPage({ goBack, onSuccess }: PaymentPageProps) {
  const { clearCart } = useCart();
  const [cardNumber, setCardNumber] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [cvv, setCvv] = useState("");
  const [passcode, setPasscode] = useState("");

  // تابع فرمت کردن کارت: هر 4 رقم یک فاصله
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ""); // حذف غیر اعداد
    value = value.substring(0, 16); // محدودیت 16 رقم
    const parts = value.match(/.{1,4}/g);
    setCardNumber(parts ? parts.join(" ") : "");
  };

  const handlePay = () => {
    if (cardNumber.length < 19 || !month || !year || !cvv || !passcode) {
      alert("Please fill all fields correctly");
      return;
    }
    const id = "ORD-" + Math.floor(Math.random() * 100000000);
    clearCart();
    onSuccess(id);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
      {/* دکمه بازگشت */}
      <button 
        onClick={goBack} 
        className="absolute top-10 left-10 text-neutral-400 hover:text-white transition"
      >
        ← Back
      </button>

      {/* کارت پرداخت */}
      <div className="w-full max-w-md bg-neutral-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
        <h1 className="text-2xl font-bold mb-6 text-center">Secure Payment</h1>
        
        <div className="space-y-4">
          {/* Card Number */}
          <div>
            <label className="text-xs text-neutral-400 ml-1 mb-1 block">Card Number</label>
            <input
              placeholder="0000 0000 0000 0000"
              value={cardNumber}
              onChange={handleCardNumberChange}
              className="w-full p-4 rounded-xl bg-neutral-950 border border-white/10 focus:border-cyan-500 outline-none transition"
            />
          </div>

          {/* Month / Year / CVV */}
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-neutral-400 ml-1 mb-1 block">Month</label>
              <input
                placeholder="MM"
                maxLength={2}
                value={month}
                onChange={(e) => setMonth(e.target.value.replace(/\D/g, ""))}
                className="w-full p-4 rounded-xl bg-neutral-950 border border-white/10 focus:border-cyan-500 outline-none transition text-center"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 ml-1 mb-1 block">Year</label>
              <input
                placeholder="YY"
                maxLength={2}
                value={year}
                onChange={(e) => setYear(e.target.value.replace(/\D/g, ""))}
                className="w-full p-4 rounded-xl bg-neutral-950 border border-white/10 focus:border-cyan-500 outline-none transition text-center"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-400 ml-1 mb-1 block">CVV2</label>
              <input
                placeholder="***"
                maxLength={4}
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                className="w-full p-4 rounded-xl bg-neutral-950 border border-white/10 focus:border-cyan-500 outline-none transition text-center"
              />
            </div>
          </div>

          {/* Passcode */}
          <div>
            <label className="text-xs text-neutral-400 ml-1 mb-1 block">Passcode</label>
            <input
              type="password"
              placeholder="••••"
              maxLength={6}
              value={passcode}
              onChange={(e) => setPasscode(e.target.value.replace(/\D/g, ""))}
              className="w-full p-4 rounded-xl bg-neutral-950 border border-white/10 focus:border-cyan-500 outline-none transition text-center tracking-[0.5em] text-lg"
            />
          </div>

          <button
            onClick={handlePay}
            className="w-full mt-6 bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-4 rounded-xl transition duration-300 transform hover:scale-[1.02]"
          >
            Pay Now
          </button>
        </div>
      </div>
    </div>
  );
}
