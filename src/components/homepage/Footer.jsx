export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden rounded-t-[78px] border-t border-emerald-700/60 bg-emerald-950 text-slate-100 shadow-[0_-16px_34px_rgba(0,0,0,0.35)]">
      <div className="absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full border border-emerald-400/30 bg-emerald-900/70 blur-[1px]" aria-hidden="true" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-5 px-6 py-7 md:flex-row md:items-center md:justify-between">
        <div className="text-left">
          <p className="text-sm font-semibold tracking-wide text-emerald-300">
            Powered by Arieri&apos;s World
          </p>
          <p className="mt-1 text-xs text-emerald-100/70">Copyright © 2026 Arieri&apos;s World</p>
        </div>

        <nav aria-label="Quick links" className="flex flex-wrap gap-3 text-sm">
          <a className="rounded-full bg-emerald-900 px-3 py-1.5 text-slate-100 transition hover:bg-orange-600 hover:text-white" href="#home">Home</a>
          <a className="rounded-full bg-emerald-900 px-3 py-1.5 text-slate-100 transition hover:bg-orange-600 hover:text-white" href="#get-started">Get Started</a>
          <a className="rounded-full bg-emerald-900 px-3 py-1.5 text-slate-100 transition hover:bg-orange-600 hover:text-white" href="#about">About</a>
          <a className="rounded-full bg-emerald-900 px-3 py-1.5 text-slate-100 transition hover:bg-orange-600 hover:text-white" href="#contact">Contact</a>
        </nav>

        <div className="flex items-center gap-2" aria-label="Social links">
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            aria-label="X"
            className="rounded-full border border-emerald-600 bg-emerald-900 p-2 text-slate-100 transition hover:border-orange-300 hover:text-orange-300"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.64 7.584H.474l8.6-9.831L0 1.153h7.594l5.243 6.932z" />
            </svg>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="rounded-full border border-emerald-600 bg-emerald-900 p-2 text-slate-100 transition hover:border-orange-300 hover:text-orange-300"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4.983 3.5a2.5 2.5 0 1 0 0 5.001a2.5 2.5 0 0 0 0-5zM3 9.5h4v11H3zM10 9.5h3.8v1.6h.054c.53-1.006 1.826-2.067 3.76-2.067c4.02 0 4.762 2.647 4.762 6.09V20.5h-4v-4.77c0-1.137-.02-2.6-1.583-2.6c-1.586 0-1.829 1.24-1.829 2.52V20.5h-4z" />
            </svg>
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="rounded-full border border-emerald-600 bg-emerald-900 p-2 text-slate-100 transition hover:border-orange-300 hover:text-orange-300"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5a12 12 0 0 0-3.793 23.386c.6.111.82-.261.82-.579v-2.04c-3.338.726-4.042-1.609-4.042-1.609c-.546-1.387-1.334-1.756-1.334-1.756c-1.09-.744.083-.729.083-.729c1.205.084 1.84 1.237 1.84 1.237c1.07 1.833 2.809 1.304 3.495.997c.108-.775.418-1.304.76-1.603c-2.665-.303-5.467-1.333-5.467-5.93c0-1.31.468-2.382 1.235-3.222c-.124-.303-.535-1.524.117-3.176c0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 6.006 0c2.291-1.552 3.298-1.23 3.298-1.23c.653 1.652.242 2.873.119 3.176c.77.84 1.234 1.912 1.234 3.222c0 4.609-2.807 5.624-5.479 5.921c.43.37.814 1.102.814 2.222v3.293c0 .321.218.694.825.577A12.002 12.002 0 0 0 12 .5z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
