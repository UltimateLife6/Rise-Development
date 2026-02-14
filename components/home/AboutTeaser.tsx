import Link from "next/link";

const stats = [
  { value: "10+", label: "builds" },
  { value: "Shipping", label: "weekly" },
];

export function AboutTeaser() {
  return (
    <section className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-[1120px] px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-center">
          <div>
            <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
              I learn by building real projects—client sites, side products, and internal tools. Every build teaches something new, and this site evolves as I do.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-block text-sm font-medium text-neutral-900 underline hover:no-underline"
            >
              Read more →
            </Link>
          </div>
          <div className="flex flex-wrap gap-6">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="rounded-xl border border-neutral-200 bg-neutral-50/50 px-6 py-4 min-w-[140px]"
              >
                <p className="text-2xl font-semibold text-neutral-900">{value}</p>
                <p className="text-sm text-neutral-500">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
