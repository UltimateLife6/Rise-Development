import Link from "next/link";

export function CTAPanel() {
  return (
    <section className="mx-auto max-w-[1120px] px-6 py-16" aria-labelledby="cta-heading">
      <div className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-8 text-center sm:p-12">
        <h2 id="cta-heading" className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          Have an idea or need a site built?
        </h2>
        <p className="mt-4 text-neutral-600">
          Let’s talk about what you’re building.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="rounded bg-neutral-900 px-6 py-3 text-sm font-medium text-white hover:bg-neutral-700"
          >
            Contact Me
          </Link>
          <Link
            href="/projects"
            className="rounded border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-900 hover:border-neutral-400 hover:bg-white"
          >
            See Projects
          </Link>
        </div>
      </div>
    </section>
  );
}
