import rocket from "../assets/rocket.png";

function Footer() {
  const columns = [
    {
      title: "Product",
      links: ["Features", "Marketplace", "Pricing", "Changelog"],
    },
    {
      title: "Company",
      links: ["About", "Careers", "Blog", "Contact"],
    },
    {
      title: "Resources",
      links: ["Documentation", "Help center", "Community", "API"],
    },
  ];

  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:grid-cols-5">
          {/* brand + blurb */}
          <div className="col-span-2 lg:col-span-2">
            <a href="#home" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand">
                <img src={rocket} alt="" className="h-5 w-5 brightness-0 invert" />
              </span>
              <span className="font-display text-xl font-bold">
                Digi<span className="text-brand-light">Tools</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              The marketplace for premium digital tools. Buy once or subscribe —
              build faster, ship sooner.
            </p>
          </div>

          {/* link columns hjhsah */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-bold uppercase tracking-wide text-white/80">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#home"
                      className="text-sm text-white/50 transition-colors hover:text-brand-light"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} DigiTools. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-white/40">
            <a href="#home" className="transition-colors hover:text-brand-light">
              Privacy
            </a>
            <a href="#home" className="transition-colors hover:text-brand-light">
              Terms
            </a>
            <a href="#home" className="transition-colors hover:text-brand-light">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
