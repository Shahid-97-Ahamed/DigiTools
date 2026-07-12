import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";

import productsData from "./data/products.json";
import Navbar from "./components/Navbar.jsx";
import Banner from "./components/Banner.jsx";
import Stats from "./components/Stats.jsx";
import MainSection from "./components/MainSection.jsx";
import Steps from "./components/Steps.jsx";
import Pricing from "./components/Pricing.jsx";
import Footer from "./components/Footer.jsx";

let cartCounter = 0; // ensures a unique id for every cart entry (duplicates allowed)

function App() {
  const [cart, setCart] = useState([]);
  // "products" or "cart" — products is visible by default
  const [activeView, setActiveView] = useState("products");

  const handleAddToCart = (product) => {
    cartCounter += 1;
    const cartItem = { ...product, cartId: `${product.id}-${cartCounter}` };
    setCart((prev) => [...prev, cartItem]);
    toast.success(`${product.name} added to cart`);
  };

  const handleRemove = (cartId) => {
    setCart((prev) => {
      const item = prev.find((p) => p.cartId === cartId);
      if (item) {
        toast.info(`${item.name} removed from cart`);
      }
      return prev.filter((p) => p.cartId !== cartId);
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.warning("Your cart is empty. Add a tool first.");
      return;
    }
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    toast.success(`Payment successful! ${cart.length} item(s) for $${total.toFixed(2)}.`);
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-white font-body text-ink">
      <Navbar cartCount={cart.length} onCartClick={() => setActiveView("cart")} />

      <main>
        <Banner />
        <Stats />
        <MainSection
          products={productsData}
          cart={cart}
          activeView={activeView}
          setActiveView={setActiveView}
          onAddToCart={handleAddToCart}
          onRemove={handleRemove}
          onCheckout={handleCheckout}
        />
        <Steps />
        <Pricing />
      </main>

      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={2000}
        newestOnTop
        theme="colored"
      />
    </div>
  );
}

export default App;
