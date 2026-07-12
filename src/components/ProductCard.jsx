import { useState } from "react";
import { getIcon } from "../data/icons.js";

// badge colour per tagType
const tagStyles = {
  popular: "bg-brand/10 text-brand",
  new: "bg-emerald-100 text-emerald-700",
  "best-seller": "bg-amber-100 text-amber-700",
};

function ProductCard({ product, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    onAddToCart(product);
    // Optional feature: show "Added to cart" on the button briefly
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const badgeClass = tagStyles[product.tagType] || "bg-base-300 text-ink";

  return (
    <article className="flex h-full flex-col rounded-2xl border border-base-300 bg-white p-6 shadow-card transition-transform duration-200 hover:-translate-y-1 hover:border-brand/40">
      {/* header */}
      <div className="flex items-start justify-between">
        <span className="grid h-14 w-14 place-items-center rounded-xl bg-base-200">
          <img src={getIcon(product.icon)} alt="" className="h-8 w-8" />
        </span>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeClass}`}
        >
          {product.tag}
        </span>
      </div>

      <h3 className="mt-5 font-display text-lg font-bold text-ink">
        {product.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/60">
        {product.description}
      </p>

      {/* features */}
      <ul className="mt-4 space-y-2">
        {product.features.map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-ink/70">
            <svg
              className="h-4 w-4 flex-shrink-0 text-brand"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.1 3.1 6.8-6.8a1 1 0 0 1 1.4 0Z"
                clipRule="evenodd"
              />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      {/* price + cta pinned to bottom */}
      <div className="mt-auto pt-6">
        <div className="mb-4 flex items-baseline gap-1">
          <span className="font-display text-3xl font-extrabold text-ink">
            ${product.price}
          </span>
          <span className="text-sm font-medium text-ink/50">
            /{product.period}
          </span>
        </div>

        <button
          type="button"
          onClick={handleClick}
          className={`w-full rounded-xl px-5 py-3 font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
            added
              ? "bg-emerald-600 text-white"
              : "bg-brand text-white hover:bg-brand-dark"
          }`}
        >
          {added ? "Added to cart ✓" : "Buy Now"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
