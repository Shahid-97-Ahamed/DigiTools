import banner from "../assets/banner.png";
import play from "../assets/play.png";

function Banner() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-base-200"
    >
      {/* soft brand glow behind the content */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-brand/20 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
        {/* Copy */}
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand">
            <span className="h-2 w-2 rounded-full bg-brand" />
            50,000+ creators build faster with DigiTools
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Every digital tool
            <br />
            you need,{" "}
            <span className="text-brand">in one place.</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/60">
            Design, write, automate and grow your business with premium tools
            trusted by makers worldwide. Buy once, or subscribe — no bloated
            bundles, just what you actually use.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="rounded-xl bg-brand px-7 py-3.5 font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              Explore tools
            </a>
            <a
              href="#steps"
              className="inline-flex items-center gap-2 rounded-xl border border-base-300 bg-white px-6 py-3.5 font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              <img src={play} alt="" className="h-4 w-4" />
              How it works
            </a>
          </div>
        </div>

        {/* Image section start */}
        <div className="relative">
          <div className="absolute inset-0 -z-10 rounded-3xl bg-gradient-to-br from-brand/20 to-transparent blur-2xl" />
          <img
            src={banner}
            alt="A hand interacting with a network of digital tool icons"
            className="mx-auto w-full max-w-md animate-floaty rounded-3xl object-cover shadow-card"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}

export default Banner;
