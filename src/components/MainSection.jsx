import ProductCard from "./ProductCard.jsx";
import Cart from "./Cart.jsx";

function MainSection({
  products,
  cart,
  activeView,
  setActiveView,
  onAddToCart,
  onRemove,
  onCheckout,
}) {
  const isProducts = activeView === "products";

  return (
    <section id="products" className="bg-base-200 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* heading  start here*/}
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            Marketplace
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Pick your perfect tools
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-ink/60">
            Switch between the catalogue and your cart at any time.
          </p>
        </div>

        {/* toggle buttons */}
        <div className="mt-8 flex justify-center">
          <div className="inline-flex rounded-2xl border border-base-300 bg-white p-1.5 shadow-card">
            <button
              type="button"
              onClick={() => setActiveView("products")}
              className={`rounded-xl px-6 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                isProducts ? "bg-brand text-white" : "text-ink/60 hover:text-ink"
              }`}
            >
              Products
            </button>
            <button
              type="button"
              onClick={() => setActiveView("cart")}
              className={`flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                !isProducts ? "bg-brand text-white" : "text-ink/60 hover:text-ink"
              }`}
            >
              Cart
              {cart.length > 0 && (
                <span
                  className={`grid h-5 min-w-[1.25rem] place-items-center rounded-full px-1 text-xs font-bold ${
                    !isProducts ? "bg-white text-brand" : "bg-brand text-white"
                  }`}
                >
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* content */}
        <div className="mt-12">
          {isProducts ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          ) : (
            <Cart cart={cart} onRemove={onRemove} onCheckout={onCheckout} />
          )}
        </div>
      </div>
    </section>
  );
}

export default MainSection;
