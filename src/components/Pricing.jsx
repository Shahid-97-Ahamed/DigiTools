function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: 0,
      period: "forever",
      description: "For trying things out.",
      features: ["Access to 3 tools", "Community support", "1 project"],
      highlighted: false,
      cta: "Get started",
    },
    {
      name: "Pro",
      price: 29,
      period: "month",
      description: "For growing creators.",
      features: [
        "Access to all tools",
        "Priority support",
        "Unlimited projects",
        "Team collaboration",
      ],
      highlighted: true,
      cta: "Start Pro trial",
    },
    {
      name: "Enterprise",
      price: 99,
      period: "month",
      description: "For scaling teams.",
      features: [
        "Everything in Pro",
        "Dedicated manager",
        "Custom integrations",
        "SSO & advanced security",
      ],
      highlighted: false,
      cta: "Contact sales",
    },
  ];

  return (
    <section id="pricing" className="bg-base-200 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-brand">
            Pricing
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
            Simple, transparent plans
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-ink/60">
            Start free and upgrade when you are ready. No surprises.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-3xl p-8 ${
                plan.highlighted
                  ? "bg-ink text-white shadow-glow ring-2 ring-brand"
                  : "border border-base-300 bg-white text-ink shadow-card"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Most popular
                </span>
              )}

              <h3 className="font-display text-xl font-bold">{plan.name}</h3>
              <p
                className={`mt-1 text-sm ${
                  plan.highlighted ? "text-white/60" : "text-ink/50"
                }`}
              >
                {plan.description}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-5xl font-extrabold">
                  ${plan.price}
                </span>
                <span
                  className={`text-sm font-medium ${
                    plan.highlighted ? "text-white/50" : "text-ink/50"
                  }`}
                >
                  /{plan.period}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm">
                    <svg
                      className={`h-5 w-5 flex-shrink-0 ${
                        plan.highlighted ? "text-brand-light" : "text-brand"
                      }`}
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
                    <span
                      className={plan.highlighted ? "text-white/80" : "text-ink/70"}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`mt-8 w-full rounded-xl px-5 py-3 font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 ${
                  plan.highlighted
                    ? "bg-brand text-white hover:bg-brand-light"
                    : "border border-base-300 text-ink hover:border-brand hover:text-brand"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;
