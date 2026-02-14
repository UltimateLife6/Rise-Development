const items = [
  {
    title: "Websites",
    description: "Brand sites, marketing pages, and content-heavy sites. Clear structure, fast load, easy to update.",
  },
  {
    title: "Web Apps",
    description: "Dashboards, tools, and interactive experiences. Auth, data, and real-time when you need it.",
  },
  {
    title: "Design → Deployment",
    description: "From wireframes to production. One person, one stack—no handoff gaps or scope creep.",
  },
];

export function WhatIBuild() {
  return (
    <section className="mx-auto max-w-[1120px] px-6 py-16" aria-labelledby="what-heading">
      <h2 id="what-heading" className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
        What I build
      </h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-neutral-200 bg-white p-6 transition-[border-color,box-shadow] hover:border-neutral-300 hover:shadow-sm"
          >
            <h3 className="text-lg font-semibold text-neutral-900">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
