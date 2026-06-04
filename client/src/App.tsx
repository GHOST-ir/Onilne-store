import { useState } from "react";
import { HomePage } from "./pages/HomePage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { PaymentPage } from "./pages/PaymentPage";
import { SuccessPage } from "./pages/SuccessPage";
import { Navbar } from "./features/products/components/layout/Navbar";
import { CartProvider } from "./context/CartContext";
import { Toaster } from "react-hot-toast";

function App() {
  const [page, setPage] = useState<
    "home" | "checkout" | "payment" | "success"
  >("home");

  const [orderId, setOrderId] = useState("");

  return (
    <CartProvider>
      <Navbar goToCheckout={() => setPage("checkout")} />

      {page === "home" && <HomePage />}

      {page === "checkout" && (
        <CheckoutPage goBack={() => setPage("home")} goToPayment={() => setPage("payment")} />
      )}

      {page === "payment" && (
        <PaymentPage
          goBack={() => setPage("checkout")}
          onSuccess={(id) => {
            setOrderId(id);
            setPage("success");
          }}
        />
      )}

      {page === "success" && (
        <SuccessPage
          orderId={orderId}
          goHome={() => setPage("home")}
        />
      )}

      <Toaster position="top-right" />
    </CartProvider>
  );
}

export default App;
