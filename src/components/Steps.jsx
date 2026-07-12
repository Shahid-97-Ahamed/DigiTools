function Steps() {
  const steps = [
    {
      title: "Browse the catalogue",
      text: "Explore 120+ vetted tools across design, writing, automation and marketing.",
    },
    {
      title: "Add to your cart",
      text: "Pick a subscription or a one-time purchase — mix and match freely.",
    },
    {
      title: "Checkout securely",
      text: "Pay once and get instant access. No hidden fees, cancel anytime.",
    },
    {
      title: "Start building",
      text: "Log in and use your new tools straight away, from any device.",
    },
  ];

  return (
    <section id="steps" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            How it works
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Up and running in four steps
          </h2>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="relative">
              {/* connector line on large screens */}
              {index < steps.length - 1 && (
                <span className="absolute left-12 top-6 hidden h-px w-full bg-gradient-to-r from-brand/40 to-transparent lg:block" />
              )}
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-brand font-display text-lg font-bold text-white shadow-glow">
                {index + 1}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-ink">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Steps;
