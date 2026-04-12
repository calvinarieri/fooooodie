const shoppingList = [
  'Oats (1 pack)',
  'Rice (2 kg)',
  'Beans (1.5 kg)',
  'Eggs (1 crate)',
  'Tomatoes, onions, peppers',
  'Leafy greens (spinach/ugu)',
  'Chicken (1 whole) or fish alternatives',
  'Plantain/yam (weekly portion)',
  'Fruit mix (banana, oranges, apples)',
]

export default function ShoppingSupportPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">
      <section className="rounded-3xl border border-emerald-900/20 bg-white p-6 shadow-[0_16px_28px_rgba(0,0,0,0.08)]">
        <h1 className="text-3xl font-bold text-slate-900">Ingredient & Shopping Support</h1>
        <p className="mt-3 text-sm text-slate-700">We turn your meal timetable into an exact shopping list and help source affordable ingredients.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
            <h2 className="text-lg font-bold text-emerald-800">Weekly Shopping List</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
              {shoppingList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
            <h2 className="text-lg font-bold text-orange-700">Follow-through Help</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>- Market guidance for affordable options</li>
              <li>- Alternative ingredients for budget flexibility</li>
              <li>- Optional ingredient sourcing support</li>
              <li>- Practical check-ins to stay consistent</li>
            </ul>
          </article>
        </div>
      </section>
    </main>
  )
}
