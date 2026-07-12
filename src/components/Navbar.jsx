import rocket from "../assets/rocket.png";

function Navbar({ cartCount, onCartClick }) {
  const links = [
    { label: "Home", href: "#home" },
    { label: "Products", href: "#products" },
    { label: "How it works", href: "#steps" },
    { label: "Pricing", href: "#pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand shadow-glow">
            <img src={rocket} alt="" className="h-5 w-5 brightness-0 invert" />
          </span>
          <span className="font-display text-xl font-bold tracking-tight text-ink">
            Digi<span className="text-brand">Tools</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-ink/70 transition-colors hover:text-brand"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Cart */}
        <button
          type="button"
          onClick={onCartClick}
          aria-label={`Open cart, ${cartCount} items`}
          className="relative grid h-11 w-11 place-items-center rounded-xl border border-base-300 bg-white transition-colors hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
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
              d="M2.25 3h1.386c.51 0 .955.343 1.087.836l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
            />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-[1.25rem] place-items-center rounded-full bg-brand px-1 text-xs font-bold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;
