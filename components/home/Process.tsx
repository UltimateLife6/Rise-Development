const steps = [
  "Understand the problem",
  "Design with intention",
  "Build, test, refine",
  "Ship and improve",
];

export function Process() {
  return (
    <section className="mx-auto max-w-[1120px] px-6 py-20" aria-labelledby="process-heading">
      <h2 id="process-heading" className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
        How we work
      </h2>
      <p className="mt-6 max-w-[560px] text-base leading-relaxed text-neutral-600 sm:text-lg">
        We believe good work comes from clear thinking and iteration.
      </p>
      <ul className="mt-10 space-y-4">
        {steps.map((step) => (
          <li key={step} className="flex gap-3 text-neutral-700">
            <span className="text-[var(--color-accent)]">•</span>
            {step}
          </li>
        ))}
      </ul>
      <p className="mt-12 text-sm text-neutral-500">
        Tools include React, Next.js, Tailwind, Firebase, and Vercel.
      </p>
    </section>
  );
}
