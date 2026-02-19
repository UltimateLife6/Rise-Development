import Link from "next/link";

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-neutral-200/80 bg-[#fafaf9]">
      <div className="mx-auto max-w-[1120px] px-6 py-14">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-lg font-semibold tracking-tight text-neutral-900">
              Rise Development
            </p>
            <p className="mt-1 text-sm text-neutral-500">
              Web Design & Development
            </p>
          </div>
          <nav aria-label="Footer links">
            <ul className="flex flex-wrap gap-8 text-sm text-neutral-600">
              <li>
                <a
                  href="https://github.com/UltimateLife6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-neutral-900 transition-colors">
                  Email
                </Link>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/life-cunningham-2727b437b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-10 text-xs text-neutral-400">
          © {year} Rise Development
        </p>
      </div>
    </footer>
  );
}
