import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="mx-auto max-w-[1120px] px-6 py-20 sm:py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_minmax(280px,0.4fr)] lg:items-center lg:gap-16">
        {/* Left ~70% */}
        <div data-animate data-delay="1" className="lg:max-w-[85%]">
          {/* Kicker */}
          <p className="text-xs font-medium tracking-[0.18em] text-neutral-500 uppercase">
            Rise Development • Studio
          </p>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.12] tracking-tight text-neutral-900 sm:text-5xl lg:text-[3.25rem]">
            Designing and building
            <br />
            modern web experiences
          </h1>

          <p className="mt-7 text-lg leading-relaxed text-neutral-600">
            We create clear, effective websites and applications—from concept to launch.
          </p>

          <div className="mt-10 flex items-center gap-6">
            <Link
              href="/projects"
              className="inline-block border-b-2 border-neutral-900 pb-1 text-sm font-medium tracking-wide text-neutral-900 transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
            >
              View Work
            </Link>

            <Link
              href="/contact"
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900"
            >
              Contact
            </Link>
          </div>

          <p className="mt-12 text-sm text-neutral-400">Web design & development</p>
        </div>

        {/* Right ~30% — aspect-ratio ensures container has size at all viewports */}
        <div className="relative order-first w-full lg:order-none lg:min-w-0" data-animate data-delay="2">
          <div className="flex w-full flex-col gap-4 sm:flex-row lg:flex-col">
            <div className="relative w-full min-w-0 flex-1 overflow-hidden rounded-xl border border-neutral-200 shadow-sm [aspect-ratio:4/3] sm:[aspect-ratio:5/4] lg:[aspect-ratio:4/3]">
              <Image
                src="/images/WRC-index.png"
                alt="World Record Camps — young athletes at camp"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 448px"
                priority
              />
            </div>
            <div className="relative w-full min-w-0 flex-1 overflow-hidden rounded-xl border border-neutral-200 shadow-sm sm:ml-4 sm:mt-8 lg:ml-8 lg:mt-12 [aspect-ratio:16/10] sm:[aspect-ratio:5/4] lg:[aspect-ratio:16/10]">
              <Image
                src="/images/SBD-index.png"
                alt="Sweet Bites Delights — bakery and custom treats"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 448px"
              />
            </div>
          </div>

          {/* Subtle accent detail (optional) */}
          <div
            className="pointer-events-none absolute -right-2 -top-2 h-10 w-10 rounded-full border border-neutral-200 bg-[color:var(--color-accent)]/10"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
