const techs = ["React", "Next.js", "Tailwind", "Firebase", "Vercel", "GitHub"];

export function TechChips() {
  return (
    <section className="border-y border-neutral-200 bg-white">
      <div className="mx-auto max-w-[1120px] px-6 py-6">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          {techs.map((name) => (
            <span
              key={name}
              className="text-sm font-medium text-neutral-500"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
