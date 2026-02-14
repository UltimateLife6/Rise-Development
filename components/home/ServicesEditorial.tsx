const services = [
  {
    number: "01",
    title: "Websites",
    description: "Clean, responsive sites designed to communicate clearly.",
  },
  {
    number: "02",
    title: "Web Applications",
    description: "Interactive apps built with modern frameworks and real data.",
  },
  {
    number: "03",
    title: "Design → Deployment",
    description: "From concept to launch, handled end-to-end.",
  },
];

export function ServicesEditorial() {
  return (
    <section className="mx-auto max-w-[1120px] px-6 py-20" aria-labelledby="services-heading">
      <h2 id="services-heading" className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
        What we do
      </h2>
      <ul className="mt-14 space-y-14 sm:mt-16 sm:space-y-16">
        {services.map((item) => (
          <li key={item.number} className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-10">
            <span className="text-sm font-medium text-neutral-400 sm:text-base">
              {item.number}
            </span>
            <div>
              <h3 className="text-xl font-semibold text-neutral-900">{item.title}</h3>
              <p className="mt-2 text-neutral-600">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
