import Link from "next/link";
import Image from "next/image";

const featured = {
  title: "World Record Camps",
  description:
    "Event and camp site with clear information and sign-up. Client-style project built for clarity and conversion.",
  href: "https://www.worldrecordcamps.com",
  chips: ["Website", "Next.js", "Conversion-first"],
  external: true,
};

const secondary = [
  {
    title: "Corner For Two",
    description: "cornerfortwo.com — design and build for a real client.",
    href: "https://www.cornerfortwo.com",
    chips: ["Website", "Design", "Launch"],
    external: true,
    image: "/images/CFT-home.png",
  },
  {
    title: "Sweet Bites Delights",
    description: "Cottage bakery site — custom cakes, party packages, and treats. sweetbitesdelights.com",
    href: "https://www.sweetbitesdelights.com/",
    chips: ["Website", "Bakery", "Launch"],
    external: true,
    image: "/images/SBD-index.png",
  },
];

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-600">
      {children}
    </span>
  );
}

export function SelectedWork() {
  return (
    <section className="border-t border-neutral-200/80 bg-white" aria-labelledby="work-heading">
      <div className="mx-auto max-w-[1120px] px-6 py-20">
        {/* Header row */}
        <div className="flex items-end justify-between gap-6">
          <h2 id="work-heading" className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
            Selected Work
          </h2>

          <Link
            href="/projects"
            className="hidden text-sm font-medium text-neutral-600 underline decoration-neutral-300 underline-offset-4 hover:text-neutral-900 hover:decoration-neutral-900 sm:inline"
          >
            View all →
          </Link>
        </div>

        {/* Featured project card */}
        <Link
          href={featured.href}
          target={featured.external ? "_blank" : undefined}
          rel={featured.external ? "noopener noreferrer" : undefined}
          className="group mt-14 block rounded-xl border border-neutral-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
        >
          <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-neutral-100">
            <Image
              src="/images/WRC-index.png"
              alt="World Record Camps — hero and navigation"
              fill
              className="object-cover object-top"
              sizes="(max-width: 640px) 100vw, (max-width: 1120px) 90vw, 720px"
            />
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-[70ch]">
              <h3 className="text-xl font-semibold text-neutral-900 transition-colors group-hover:text-[var(--color-accent)]">
                {featured.title}
              </h3>
              <p className="mt-1 text-neutral-600">{featured.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {featured.chips.map((c) => (
                  <Chip key={c}>{c}</Chip>
                ))}
              </div>
            </div>

            <span className="inline-block border-b border-neutral-900 pb-1 text-sm font-medium text-neutral-900 transition-colors group-hover:border-[var(--color-accent)] group-hover:text-[var(--color-accent)]">
              View project →
            </span>
          </div>
        </Link>

        {/* Secondary cards */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          {secondary.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              target={"external" in project && project.external ? "_blank" : undefined}
              rel={"external" in project && project.external ? "noopener noreferrer" : undefined}
              className="group block rounded-xl border border-neutral-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
            >
              {"image" in project && project.image ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-neutral-100">
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
              ) : (
                <div className="aspect-[4/3] w-full rounded-lg bg-neutral-100" aria-hidden />
              )}
              <h3 className="mt-5 text-lg font-semibold text-neutral-900 transition-colors group-hover:text-[var(--color-accent)]">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-neutral-600">{project.description}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.chips.map((c) => (
                  <Chip key={c}>{c}</Chip>
                ))}
              </div>

              <span className="mt-5 inline-block text-sm font-medium text-neutral-600 underline decoration-neutral-300 underline-offset-4 group-hover:text-neutral-900 group-hover:decoration-neutral-900">
                View →
              </span>
            </Link>
          ))}
        </div>

        {/* Mobile "View all" */}
        <div className="mt-12 sm:hidden">
          <Link
            href="/projects"
            className="text-sm font-medium text-neutral-600 underline decoration-neutral-300 underline-offset-4 hover:text-neutral-900 hover:decoration-neutral-900"
          >
            View all projects →
          </Link>
        </div>
      </div>
    </section>
  );
}
