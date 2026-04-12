export default function HowItWorksPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
      <section className="rounded-3xl border border-emerald-900/20 bg-white p-6 shadow-[0_16px_28px_rgba(0,0,0,0.08)]">
        <h1 className="text-3xl font-bold text-slate-900">How It Works</h1>
        <p className="mt-3 max-w-3xl text-sm text-slate-700">
          Biteflux helps you move from location pinning to checkout with zero guesswork. Pin your location first, get recipes
          based on ingredient availability in that area for instant choice, then use Weekly Timetable for planning while delivery happens daily.
        </p>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1000&q=80"
              alt="Map and location planning"
              className="mb-3 h-36 w-full rounded-xl object-cover"
            />
            <h2 className="text-lg font-bold text-emerald-800">📍 Step 1: Pin Location</h2>
            <p className="mt-2 text-sm text-slate-700">Pin your location on the map to start with what is actually available around you.</p>
          </article>
          <article className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
            <img
              src="https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=1000&q=80"
              alt="Healthy recipes and food planning"
              className="mb-3 h-36 w-full rounded-xl object-cover"
            />
            <h2 className="text-lg font-bold text-orange-700">🍲 Step 2: Get Recipes by Availability</h2>
            <p className="mt-2 text-sm text-slate-700">This is the instant feature for deciding what to take now. Biteflux returns recipes where ingredients are available in your pinned location.</p>
          </article>
          <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=80"
              alt="Fresh ingredients in bowl"
              className="mb-3 h-36 w-full rounded-xl object-cover"
            />
            <h2 className="text-lg font-bold text-emerald-800">🗓️ Step 3: Create Timetable</h2>
            <p className="mt-2 text-sm text-slate-700">This is a separate weekly planning feature. After login, organize your week in advance, and the service can deliver daily by each day plan.</p>
          </article>
          <article className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
            <img
              src="https://images.unsplash.com/photo-1517292987719-0369a794ec0f?auto=format&fit=crop&w=1000&q=80"
              alt="Package delivery in city"
              className="mb-3 h-36 w-full rounded-xl object-cover"
            />
            <h2 className="text-lg font-bold text-orange-700">✅ Step 4: Checkout with Wallet Options</h2>
            <p className="mt-2 text-sm text-slate-700">From cart, continue to checkout, pay via M-Pesa, Airtel Money, PayPal or Visa, and get payment success/failure confirmation.</p>
          </article>
        </div>
      </section>
    </main>
  )
}
