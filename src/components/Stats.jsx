function Stats() {
  const stats = [
    { value: "50K+", label: "Active creators" },
    { value: "120+", label: "Premium tools" },
    { value: "4.9/5", label: "Average rating" },
    { value: "99.9%", label: "Uptime guarantee" },
  ];

  return (
    <section className="border-y border-base-300 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="font-display text-4xl font-extrabold text-brand sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm font-medium text-ink/60">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
