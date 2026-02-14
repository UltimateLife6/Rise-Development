import Link from "next/link";

export function ContactClosing() {
  return (
    <section className="mx-auto max-w-[1120px] px-6 py-24 sm:py-32" aria-labelledby="contact-heading">
      <div className="text-center">
        <h2 id="contact-heading" className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Have a project in mind?
        </h2>
        <p className="mt-6 text-lg text-neutral-600">
          Let’s build something clear and effective.
        </p>
        <Link
          href="/contact"
          className="mt-12 inline-block rounded border-2 border-neutral-900 px-8 py-4 text-sm font-medium tracking-wide text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
        >
          Get in touch
        </Link>
      </div>
    </section>
  );
}
