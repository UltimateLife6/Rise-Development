import type { Metadata } from "next";
import Link from "next/link";

// ——— Edit this in one place ———
const GITHUB_USERNAME = "YOUR_GITHUB_USERNAME";

type Visibility = "Public" | "Private";

type Project = {
  name: string;
  displayName?: string;
  visibility: Visibility;
  description: string;
  tech: string;
  updatedLabel: string;
  siteUrl?: string;
};

const projects: Project[] = [
  {
    name: "our-space",
    displayName: "Corner For Two",
    visibility: "Private",
    description: "cornerfortwo.com — design and build for a real client.",
    tech: "TypeScript",
    updatedLabel: "6 hours ago",
    siteUrl: "https://www.cornerfortwo.com",
  },
  {
    name: "World-Record-Camps",
    visibility: "Private",
    description: "Event and camp site with clear information and sign-up.",
    tech: "HTML",
    updatedLabel: "2 days ago",
    siteUrl: "https://www.worldrecordcamps.com",
  },
  {
    name: "sweet-bites-delights",
    visibility: "Private",
    description: "Cottage bakery site — custom cakes, party packages, and treats.",
    tech: "HTML",
    updatedLabel: "last week",
    siteUrl: "https://www.sweetbitesdelights.com/",
  },
  {
    name: "Life-Cunningham-Author",
    visibility: "Public",
    description: "Author site for Life Cunningham.",
    tech: "HTML",
    updatedLabel: "Sep 5, 2025",
    siteUrl: "https://lifecunningham.com",
  },
  {
    name: "houston-bakery-website",
    visibility: "Public",
    description:
      "Modern, responsive website for Houston Bakery Company featuring artisan breads, pastries, and custom cakes",
    tech: "JavaScript",
    updatedLabel: "Aug 21, 2025",
    siteUrl: "https://houston-bakery-website.vercel.app",
  },
];

function ProjectRow({ project }: { project: Project }) {
  const hasSiteLink = project.siteUrl != null;
  const hasNoLink = !hasSiteLink;

  return (
    <li className="group border-b border-neutral-200/80 py-8 first:pt-0 last:border-b-0">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold tracking-tight text-neutral-900 transition-colors group-hover:text-[var(--color-accent)] sm:text-2xl">
              {project.displayName ??
                project.name
                  .replace(/-/g, " ")
                  .toLowerCase()
                  .replace(/\b\w/g, (c) => c.toUpperCase())}
            </h2>
            {hasNoLink && (
              <span className="rounded bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-500">
                Coming soon
              </span>
            )}
          </div>
          <p className="mt-2 text-neutral-600">{project.description}</p>
          <p className="mt-1 text-sm text-neutral-500">
            {project.tech} · {project.updatedLabel}
          </p>
        </div>
        <div className="mt-2 flex shrink-0 flex-wrap items-center gap-3 sm:mt-0">
          {hasSiteLink && (
            <Link
              href={project.siteUrl!}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-[var(--color-accent)] hover:decoration-[var(--color-accent)]"
            >
              View site →
            </Link>
          )}
        </div>
      </div>
    </li>
  );
}

export const metadata: Metadata = {
  title: "Projects — Rise Development",
  description: "Real work, real stack. Progress over perfection.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1120px] px-6 py-20 sm:py-28">
      <header className="mb-14">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Projects
        </h1>
        <p className="mt-3 text-lg text-neutral-600">
          Real work, real stack. Progress over perfection.
        </p>
      </header>

      <ul className="divide-y-0">
        {projects.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </ul>
    </div>
  );
}
