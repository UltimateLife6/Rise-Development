import Link from "next/link";

export function AboutStudio() {
  return (
    <section className="border-t border-neutral-200/80 bg-neutral-50/50">
      <div className="mx-auto max-w-[1120px] px-6 py-20">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          About
        </h2>
        <p className="mt-6 max-w-[640px] text-base leading-relaxed text-neutral-600 sm:text-lg">
          Rise Development is a small studio documenting its growth by building real
          projects in public. Every site, system, and experiment improves the next.
        </p>
        <Link
          href="/about"
          className="mt-8 inline-block border-b border-neutral-900 pb-1 text-sm font-medium text-neutral-900 transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
        >
          Read more →
        </Link>
      </div>
    </section>
  );
}
