export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
      <section className="rounded-3xl border border-emerald-900/20 bg-white p-6 shadow-[0_16px_28px_rgba(0,0,0,0.08)]">
        <h1 className="text-3xl font-bold text-slate-900">Contact and Onboarding</h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-700">
          Reach our support team, share your nutrition preferences, and get onboarded for your weekly timetable setup.
          Logged-out users are redirected here before timetable access.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <h2 className="text-lg font-bold text-emerald-800">Start your onboarding</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Full name
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="mt-1 w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm outline-none ring-emerald-500 focus:ring"
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Phone
                <input
                  type="tel"
                  placeholder="e.g. +2547..."
                  className="mt-1 w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm outline-none ring-emerald-500 focus:ring"
                />
              </label>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Weekly budget (KES)
                <input
                  type="text"
                  placeholder="e.g. 8,000"
                  className="mt-1 w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm outline-none ring-emerald-500 focus:ring"
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Preferred city
                <input
                  type="text"
                  placeholder="Nairobi, Mombasa..."
                  className="mt-1 w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm outline-none ring-emerald-500 focus:ring"
                />
              </label>
            </div>
            <label className="mt-3 block text-sm font-medium text-slate-700">
              Food preferences and allergies
              <textarea
                rows="4"
                placeholder="Tell us your food likes, dislikes, and allergies"
                className="mt-1 w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm outline-none ring-emerald-500 focus:ring"
              />
            </label>
            <button
              type="button"
              className="mt-4 rounded-full bg-emerald-700 px-5 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800"
            >
              Submit onboarding details
            </button>
          </article>

          <article className="rounded-2xl border border-blue-200 bg-blue-50 p-4">
            <h2 className="text-lg font-bold text-blue-700">Contact channels</h2>
            <div className="mt-3 space-y-3 text-sm text-slate-700">
              <a href="tel:+254700000000" className="block rounded-xl border border-blue-200 bg-white px-3 py-2 font-medium hover:bg-blue-100">
                Call: +254 700 000 000
              </a>
              <a href="mailto:support@arieriworld.com" className="block rounded-xl border border-blue-200 bg-white px-3 py-2 font-medium hover:bg-blue-100">
                Email: support@arieriworld.com
              </a>
              <a
                href="https://wa.me/254700000000"
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl border border-blue-200 bg-white px-3 py-2 font-medium hover:bg-blue-100"
              >
                WhatsApp chat
              </a>
            </div>

            <h3 className="mt-5 text-sm font-bold uppercase tracking-wide text-blue-700">Support hours</h3>
            <p className="mt-2 text-sm text-slate-700">Mon-Sat: 8:00 AM - 8:00 PM (EAT)</p>
            <p className="mt-1 text-sm text-slate-700">Sunday: 10:00 AM - 4:00 PM (EAT)</p>
          </article>
        </div>
      </section>
    </main>
  )
}
