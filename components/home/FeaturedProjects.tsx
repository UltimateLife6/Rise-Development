import Link from "next/link";
import { ProjectCard } from "./ProjectCard";

const featured = [
  {
    title: "World Record Camps",
    description: "Event/camp site: clear info and sign-up in one place. Client-style project.",
    stack: ["HTML", "CSS", "JS"],
    large: true,
  },
  {
    title: "Rise Development",
    description: "This site. Next.js, Tailwind, built in public.",
    stack: ["Next.js", "Tailwind", "TypeScript"],
    large: false,
  },
  {
    title: "Client-style project",
    description: "Full-site build: design, content, structure. (Formerly baking site.)",
    stack: ["Next.js", "Tailwind"],
    large: false,
  },
];

export function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-[1120px] px-6 py-16" aria-labelledby="featured-heading">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="featured-heading" className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
          Featured projects
        </h2>
        <Link
          href="/projects"
          className="text-sm font-medium text-neutral-900 underline hover:no-underline"
        >
          View all projects →
        </Link>
      </div>
      <div className="mt-10 space-y-8">
        <ProjectCard
          title={featured[0].title}
          description={featured[0].description}
          stack={featured[0].stack}
          large
        />
        <div className="grid gap-8 sm:grid-cols-2">
          <ProjectCard
            title={featured[1].title}
            description={featured[1].description}
            stack={featured[1].stack}
          />
          <ProjectCard
            title={featured[2].title}
            description={featured[2].description}
            stack={featured[2].stack}
          />
        </div>
      </div>
    </section>
  );
}
