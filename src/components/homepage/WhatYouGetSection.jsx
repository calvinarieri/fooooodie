export default function WhatYouGetSection() {
  return (
    <section className="w-full border-b border-emerald-200 py-10">
      <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">What You Get</h2>
      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <article className="flex items-start gap-3 border-b border-emerald-100 pb-3 md:border-b-0">
          <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-emerald-700">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M6 3h12v4H6V3Zm0 6h12v12H6V9Zm2 2v2h8v-2H8Zm0 4v2h5v-2H8Z" /></svg>
          </span>
          <div>
            <h3 className="text-base font-bold text-emerald-800">Simple Weekly Timetable</h3>
            <p className="mt-1 text-sm text-slate-700">Clear daily meals with familiar, affordable foods.</p>
          </div>
        </article>
        <article className="flex items-start gap-3 border-b border-emerald-100 pb-3 md:border-b-0">
          <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-full bg-orange-100 text-orange-700">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M7 4h10l1 3h2v2h-1l-1.5 8h-11L5 9H4V7h2l1-3Zm2 0-.7 2h7.4L15 4H9Zm.6 6v5h4.8v-5H9.6Z" /></svg>
          </span>
          <div>
            <h3 className="text-base font-bold text-orange-700">Auto Shopping List</h3>
            <p className="mt-1 text-sm text-slate-700">Instant ingredient list based on your timetable.</p>
          </div>
        </article>
        <article className="flex items-start gap-3">
          <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-emerald-700">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M12 2 2 7l10 5 8-4v6h2V7L12 2Zm-7 9v6l7 5 7-5v-6l-7 3.5L5 11Z" /></svg>
          </span>
          <div>
            <h3 className="text-base font-bold text-emerald-800">Follow-through Support</h3>
            <p className="mt-1 text-sm text-slate-700">We help you source ingredients and stay consistent.</p>
          </div>
        </article>
      </div>
    </section>
  )
}
