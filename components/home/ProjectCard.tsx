import Link from "next/link";

export type ProjectCardProps = {
  title: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  caseStudyUrl?: string;
  imagePlaceholder?: boolean;
  large?: boolean;
};

export function ProjectCard({
  title,
  description,
  stack,
  liveUrl,
  githubUrl,
  caseStudyUrl,
  imagePlaceholder = true,
  large = false,
}: ProjectCardProps) {
  const hasLinks = liveUrl || githubUrl || caseStudyUrl;

  return (
    <article
      className={`rounded-xl border border-neutral-200 bg-white overflow-hidden transition-[border-color,box-shadow] hover:border-neutral-300 hover:shadow-sm ${
        large ? "" : "flex flex-col"
      }`}
    >
      <div className={large ? "sm:flex" : "flex flex-col"}>
        {/* Image placeholder: 16:9 or 4:3 */}
        {imagePlaceholder && (
          <div
            className={`shrink-0 bg-neutral-100 ${
              large
                ? "aspect-video sm:w-[40%] sm:aspect-[4/3] sm:min-h-[200px]"
                : "aspect-video"
            }`}
            aria-hidden
          />
        )}
        <div className={large ? "flex-1 p-6 sm:p-8" : "flex-1 p-6"}>
          <h3 className="text-lg font-semibold text-neutral-900 sm:text-xl">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-600">
            {description}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-neutral-200 px-2 py-0.5 text-xs font-medium text-neutral-600"
              >
                {tech}
              </span>
            ))}
          </div>
          {hasLinks && (
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-medium">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-900 underline hover:no-underline"
                >
                  Live
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-900 underline hover:no-underline"
                >
                  GitHub
                </a>
              )}
              {caseStudyUrl && (
                <Link href={caseStudyUrl} className="text-neutral-900 underline hover:no-underline">
                  Case Study
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
