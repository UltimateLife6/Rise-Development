const processSteps = [
  "Plan & structure — scope, content, and architecture first.",
  "Build & iterate — real code, real feedback, no black boxes.",
  "Launch & maintain — deploy, monitor, and improve over time.",
];

const stackItems = [
  "Next.js · React",
  "Tailwind CSS",
  "TypeScript",
  "Firebase (auth, data)",
  "Vercel (hosting)",
  "Git / GitHub",
];

export function HowIBuild() {
  return (
    <section className="border-t border-neutral-200 bg-neutral-50/30">
      <div className="mx-auto max-w-[1120px] px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
              How I build
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
              Clarity, speed, and maintainability. I keep the stack simple so your project stays easy to change later.
            </p>
            <ul className="mt-8 space-y-3">
              {processSteps.map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-neutral-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400" />
                  {step}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="rounded-xl border border-neutral-200 bg-white p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
                Stack
              </h3>
              <ul className="mt-4 space-y-2">
                {stackItems.map((item) => (
                  <li key={item} className="text-sm font-medium text-neutral-900">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
