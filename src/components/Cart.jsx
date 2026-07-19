import { getIcon } from "../data/icons.js";

function Cart({ cart, onRemove, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // Empty state
  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-base-300 bg-base-200 p-12 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white shadow-card">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-ink/40"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.6"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.386c.51 0 .955.343 1.087.836l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
            />
          </svg>
        </span>
        <h3 className="mt-5 font-display text-xl font-bold text-ink">
          Your cart is empty
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-ink/60">
          Browse the products above and hit “Buy Now” to add a tool to your
          cart.
        </p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      {/* 1-column list of cart items  dkdjkwjd*/}
      <ul className="space-y-4">
        {cart.map((item) => (
          <li
            key={item.cartId}
            className="flex items-center gap-4 rounded-2xl border border-base-300 bg-white p-4 shadow-card"
          >
            <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-base-200">
              <img src={getIcon(item.icon)} alt="" className="h-7 w-7" />
            </span>

            <div className="min-w-0 flex-1">
              <h4 className="truncate font-display font-semibold text-ink">
                {item.name}
              </h4>
              <p className="text-sm text-ink/50">
                ${item.price} / {item.period}
              </p>
            </div>

            <span className="font-display font-bold text-ink">
              ${item.price}
            </span>

            <button
              type="button"
              onClick={() => onRemove(item.cartId)}
              aria-label={`Remove ${item.name}`}
              className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg border border-base-300 text-ink/50 transition-colors hover:border-error hover:bg-error/10 hover:text-error focus:outline-none focus-visible:ring-2 focus-visible:ring-error"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.8"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                />
              </svg>
            </button>
          </li>
        ))}
      </ul>

      {/* summary */}
      <div className="mt-6 rounded-2xl border border-base-300 bg-base-200 p-6">
        <div className="flex items-center justify-between">
          <span className="text-ink/60">
            Total ({cart.length} item{cart.length > 1 ? "s" : ""})
          </span>
          <span className="font-display text-2xl font-extrabold text-ink">
            ${total.toFixed(2)}
          </span>
        </div>

        <button
          type="button"
          onClick={onCheckout}
          className="mt-4 w-full rounded-xl bg-brand px-5 py-3.5 font-semibold text-white shadow-glow transition-colors hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
